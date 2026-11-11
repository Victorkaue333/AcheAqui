CREATE TABLE "Profile" (
 "id" TEXT NOT NULL, "name" TEXT NOT NULL, "email" TEXT, "headline" TEXT,
 "location" TEXT, "bio" TEXT, "skills" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
 "experiences" JSONB, "education" JSONB, "resumeText" TEXT,
 "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
 "updatedAt" TIMESTAMP(3) NOT NULL, CONSTRAINT "Profile_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "Search" (
 "id" TEXT NOT NULL, "name" TEXT NOT NULL, "query" TEXT NOT NULL,
 "location" TEXT, "modality" TEXT NOT NULL DEFAULT 'REMOTE', "seniority" TEXT,
 "technologies" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
 "intervalHours" INTEGER NOT NULL DEFAULT 24, "enabled" BOOLEAN NOT NULL DEFAULT true,
 "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
 "updatedAt" TIMESTAMP(3) NOT NULL, CONSTRAINT "Search_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "Job" (
 "id" TEXT NOT NULL, "title" TEXT NOT NULL, "company" TEXT NOT NULL,
 "description" TEXT NOT NULL, "location" TEXT, "modality" TEXT,
 "source" TEXT NOT NULL DEFAULT 'MANUAL', "sourceId" TEXT, "url" TEXT NOT NULL,
 "salary" TEXT, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
 "updatedAt" TIMESTAMP(3) NOT NULL, CONSTRAINT "Job_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "Application" (
 "id" TEXT NOT NULL, "jobId" TEXT NOT NULL, "status" TEXT NOT NULL DEFAULT 'SAVED',
 "notes" TEXT, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
 "updatedAt" TIMESTAMP(3) NOT NULL, CONSTRAINT "Application_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "Job_url_key" ON "Job"("url");
CREATE INDEX "Job_title_company_idx" ON "Job"("title", "company");
CREATE INDEX "Application_status_idx" ON "Application"("status");
ALTER TABLE "Application" ADD CONSTRAINT "Application_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE CASCADE ON UPDATE CASCADE;
