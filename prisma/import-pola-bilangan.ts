import { PrismaClient, QuestionType } from "@prisma/client";
import questions from "./data/pola-bilangan.json";

const prisma = new PrismaClient();
const categoryName = "Pola Bilangan";
const packageName = "Latihan Pola Bilangan";

async function main() {
  const result = await prisma.$transaction(async (tx) => {
    const category = await tx.category.upsert({
      where: { name: categoryName },
      update: {
        description: "Latihan pola bilangan berbentuk tabel, dilengkapi kunci dan pembahasan.",
      },
      create: {
        name: categoryName,
        description: "Latihan pola bilangan berbentuk tabel, dilengkapi kunci dan pembahasan.",
      },
    });

    const existingQuestionCount = await tx.question.count({
      where: { categoryId: category.id },
    });
    if (existingQuestionCount !== 0 && existingQuestionCount !== questions.length) {
      throw new Error(
        `Kategori sudah berisi ${existingQuestionCount} soal; import dibatalkan agar data tidak tercampur.`,
      );
    }

    if (existingQuestionCount === 0) {
      for (const question of questions) {
        await tx.question.create({
          data: {
            categoryId: category.id,
            text: question.text,
            type: QuestionType.MULTIPLE_CHOICE,
            explanation: question.explanation,
            options: {
              create: question.options.map((text, order) => ({
                text,
                score: order === question.correctIndex ? 5 : 0,
                isCorrect: order === question.correctIndex,
                order,
              })),
            },
          },
        });
      }
    }

    const existingPackage = await tx.package.findFirst({
      where: { name: packageName },
      include: { packageCategories: true },
    });
    if (existingPackage) {
      const matchingComposition = existingPackage.packageCategories.some(
        (item) => item.categoryId === category.id && item.questionCount === questions.length,
      );
      if (!matchingComposition) {
        throw new Error(`Paket "${packageName}" sudah ada dengan komposisi berbeda.`);
      }
      return { categoryId: category.id, packageId: existingPackage.id, alreadyImported: true };
    }

    const pkg = await tx.package.create({
      data: {
        name: packageName,
        description: "60 soal pilihan ganda pola bilangan. Hasil ujian menampilkan kunci dan pembahasan.",
        durationMinutes: 60,
        isActive: true,
        packageCategories: {
          create: [{ categoryId: category.id, questionCount: questions.length }],
        },
      },
    });

    return { categoryId: category.id, packageId: pkg.id, alreadyImported: false };
  }, { timeout: 120_000 });

  console.log(
    `${result.alreadyImported ? "Paket sudah terpasang" : "Paket berhasil dibuat"}: ${packageName} (${questions.length} soal, 60 menit).`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
