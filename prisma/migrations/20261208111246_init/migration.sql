-- CreateEnum
CREATE TYPE "TicketPriority" AS ENUM ('low', 'medium', 'high');

-- CreateEnum
CREATE TYPE "TicketStatus" AS ENUM ('pending', 'in_progress', 'resolved');

-- CreateTable
CREATE TABLE "Ticket" (
    "id" UUID NOT NULL,
    "customerName" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "priority" "TicketPriority" NOT NULL,
    "status" "TicketStatus" NOT NULL DEFAULT 'pending',

    CONSTRAINT "Ticket_pkey" PRIMARY KEY ("id")
);
