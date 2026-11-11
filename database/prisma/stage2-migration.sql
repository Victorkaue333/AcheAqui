CREATE TABLE "SearchRun" (
 "id" TEXT NOT NULL, "searchId" TEXT NOT NULL, "status" TEXT NOT NULL DEFAULT 'RUNNING', "found" INTEGER NOT NULL DEFAULT 0, "error" TEXT, "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "finishedAt" TIMESTAMP(3), CONSTRAINT "SearchRun_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "SearchRun_searchId_startedAt_idx" ON "SearchRun"("searchId","startedAt");
ALTER TABLE "SearchRun" ADD CONSTRAINT "SearchRun_searchId_fkey" FOREIGN KEY ("searchId") REFERENCES "Search"("id") ON DELETE CASCADE ON UPDATE CASCADE;
CREATE TABLE "JobMatch" (
 "id" TEXT NOT NULL, "jobId" TEXT NOT NULL, "profileId" TEXT NOT NULL, "score" INTEGER NOT NULL, "explanation" JSONB NOT NULL, "algorithm" TEXT NOT NULL DEFAULT 'keywords-v1', "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL, CONSTRAINT "JobMatch_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "JobMatch_jobId_profileId_key" ON "JobMatch"("jobId","profileId");
ALTER TABLE "JobMatch" ADD CONSTRAINT "JobMatch_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE CASCADE ON UPDATE CASCADE;
CREATE TABLE "ResumeVariant" (
 "id" TEXT NOT NULL, "jobId" TEXT NOT NULL, "profileId" TEXT NOT NULL, "content" TEXT NOT NULL, "status" TEXT NOT NULL DEFAULT 'DRAFT', "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL, CONSTRAINT "ResumeVariant_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "ResumeVariant_profileId_jobId_idx" ON "ResumeVariant"("profileId","jobId");
ALTER TABLE "ResumeVariant" ADD CONSTRAINT "ResumeVariant_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE CASCADE ON UPDATE CASCADE;
