-- CreateTable
CREATE TABLE "AnalysisUsage" (
    "userId" TEXT NOT NULL,
    "day" TEXT NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "AnalysisUsage_pkey" PRIMARY KEY ("userId","day")
);
