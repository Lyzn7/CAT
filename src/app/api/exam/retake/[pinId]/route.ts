import { prisma } from "@/lib/db";
import { requireParticipant } from "@/lib/auth";
import { generatePin4, shuffle } from "@/lib/exam";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ pinId: string }> },
) {
  const participant = await requireParticipant();
  const { pinId } = await params;
  const previousPin = await prisma.participantPin.findUnique({
    where: { id: pinId },
    include: {
      session: true,
      package: { include: { packageCategories: true } },
    },
  });

  if (!previousPin || previousPin.participantId !== participant.id) {
    return Response.json({ error: "Paket tidak ditemukan" }, { status: 404 });
  }
  if (!previousPin.package.isActive) {
    return Response.json({ error: "Paket sudah tidak aktif" }, { status: 400 });
  }

  const activeSession = await prisma.examSession.findFirst({
    where: {
      participantId: participant.id,
      packageId: previousPin.packageId,
      status: "IN_PROGRESS",
    },
    select: { id: true },
  });
  if (activeSession) {
    return Response.json({ sessionId: activeSession.id, resumed: true });
  }
  if (!previousPin.session || previousPin.session.status === "IN_PROGRESS") {
    return Response.json(
      { error: "Selesaikan ujian yang sedang berjalan sebelum memulai ulang." },
      { status: 409 },
    );
  }

  const allQuestionIds: string[] = [];
  for (const composition of previousPin.package.packageCategories) {
    const pool = await prisma.question.findMany({
      where: { categoryId: composition.categoryId },
      select: { id: true },
    });
    if (pool.length < composition.questionCount) {
      return Response.json(
        {
          error: `Soal kategori belum cukup (butuh ${composition.questionCount}, tersedia ${pool.length})`,
        },
        { status: 400 },
      );
    }
    allQuestionIds.push(
      ...shuffle(pool)
        .slice(0, composition.questionCount)
        .map((question) => question.id),
    );
  }
  const questionOrder = shuffle(allQuestionIds);

  let newPinId: string | null = null;
  for (let attempt = 0; attempt < 50; attempt++) {
    try {
      const newPin = await prisma.participantPin.create({
        data: {
          participantId: participant.id,
          packageId: previousPin.packageId,
          pin: generatePin4(),
        },
        select: { id: true },
      });
      newPinId = newPin.id;
      break;
    } catch (error) {
      if (
        error &&
        typeof error === "object" &&
        "code" in error &&
        (error as { code?: string }).code === "P2002"
      ) {
        continue;
      }
      throw error;
    }
  }
  if (!newPinId) {
    return Response.json({ error: "Tidak bisa memulai percobaan baru. Coba lagi." }, { status: 500 });
  }
  const createdPinId = newPinId;

  try {
    const session = await prisma.$transaction(async (tx) => {
      const created = await tx.examSession.create({
        data: {
          participantId: participant.id,
          packageId: previousPin.packageId,
          pinId: createdPinId,
          durationMinutes: previousPin.package.durationMinutes,
          questionOrder,
        },
      });
      await tx.participantPin.update({
        where: { id: createdPinId },
        data: { used: true },
      });
      return created;
    }, { timeout: 15_000 });
    return Response.json({ sessionId: session.id, resumed: false });
  } catch (error) {
    await prisma.participantPin.delete({ where: { id: createdPinId } }).catch(() => undefined);
    throw error;
  }
}
