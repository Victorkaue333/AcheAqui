-- AlterTable
ALTER TABLE "Job" ADD COLUMN     "duplicateOfId" TEXT,
ADD COLUMN     "fingerprint" TEXT,
ADD COLUMN     "ignored" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "publishedAt" TIMESTAMP(3),
ADD COLUMN     "seniority" TEXT;

-- AlterTable
ALTER TABLE "Search" ADD COLUMN     "runRequestedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "SearchRun" ADD COLUMN     "source" TEXT;

-- CreateIndex
CREATE INDEX "Job_fingerprint_idx" ON "Job"("fingerprint");
