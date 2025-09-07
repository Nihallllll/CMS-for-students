/*
  Warnings:

  - A unique constraint covering the columns `[userId,courseId]` on the table `Purchases` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `calenderNotionId` to the `Course` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Course" ADD COLUMN     "calenderNotionId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Purchases_userId_courseId_key" ON "public"."Purchases"("userId", "courseId");
