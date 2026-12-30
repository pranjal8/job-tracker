-- CreateEnum
CREATE TYPE "Status" AS ENUM ('wishlist', 'applied', 'interview', 'offer', 'rejected');

-- CreateTable
CREATE TABLE "Application" (
    "id" UUID NOT NULL,
    "userId" TEXT NOT NULL,
    "company" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'wishlist',
    "link" TEXT NOT NULL DEFAULT '',
    "notes" TEXT,
    "interviewDate" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Application_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Application_userId_createdAt_idx" ON "Application"("userId", "createdAt");
