/*
  Warnings:

  - You are about to drop the column `refreshtoken` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `Answers` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `FeedbackFrom` table. If the table is not empty, all the data it contains will be lost.
  - Changed the type of `role` on the `User` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropForeignKey
ALTER TABLE "Answers" DROP CONSTRAINT "Answers_fromid_fkey";

-- DropForeignKey
ALTER TABLE "Answers" DROP CONSTRAINT "Answers_studentid_fkey";

-- AlterTable
ALTER TABLE "User" DROP COLUMN "refreshtoken",
DROP COLUMN "updatedAt",
DROP COLUMN "role",
ADD COLUMN     "role" TEXT NOT NULL,
ALTER COLUMN "sem" DROP DEFAULT,
ALTER COLUMN "sem" SET DATA TYPE TEXT;

-- DropTable
DROP TABLE "Answers";

-- DropTable
DROP TABLE "FeedbackFrom";
