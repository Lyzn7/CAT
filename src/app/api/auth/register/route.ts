import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { setParticipantSession } from "@/lib/session";

const schema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(160),
  phone: z.string().min(6).max(40),
});

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const normalizedBody = body && typeof body === "object"
    ? {
        ...body,
        name: typeof body.name === "string" ? body.name.trim() : body.name,
        email: typeof body.email === "string" ? body.email.trim().toLowerCase() : body.email,
        phone: typeof body.phone === "string" ? body.phone.trim() : body.phone,
      }
    : body;
  const parsed = schema.safeParse(normalizedBody);
  if (!parsed.success) {
    return Response.json(
      { error: "Periksa kembali nama, email, dan nomor telepon.", details: parsed.error.flatten() },
      { status: 400 },
    );
  }
  const { name, email, phone } = parsed.data;
  if (!/^\+?[\d\s().-]+$/.test(phone) || phone.replace(/\D/g, "").length < 6) {
    return Response.json(
      {
        error: "Nomor telepon tidak valid.",
        details: { fieldErrors: { phone: ["Masukkan minimal 6 angka."] } },
      },
      { status: 400 },
    );
  }

  const existing = await prisma.participant.findUnique({ where: { email } });
  if (existing) {
    return Response.json({ error: "Email sudah terdaftar" }, { status: 409 });
  }

  let participant: { id: string; name: string };
  try {
    participant = await prisma.participant.create({ data: { name, email, phone } });
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      (error as { code?: string }).code === "P2002"
    ) {
      return Response.json({ error: "Email sudah terdaftar. Silakan login." }, { status: 409 });
    }
    throw error;
  }
  await setParticipantSession(participant.id);
  return Response.json({ ok: true, participant: { id: participant.id, name: participant.name } });
}
