/*
  Warnings:

  - You are about to drop the column `status` on the `GameSession` table. All the data in the column will be lost.
  - Changed the type of `difficulty` on the `GameSession` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "GameDifficulty" AS ENUM ('easy', 'medium', 'hard');

-- CreateEnum
CREATE TYPE "GameSessionResult" AS ENUM ('victory', 'defeat', 'abandoned');

-- AlterTable
ALTER TABLE "GameSession" DROP COLUMN "status",
ADD COLUMN     "result" "GameSessionResult",
DROP COLUMN "difficulty",
ADD COLUMN     "difficulty" "GameDifficulty" NOT NULL;

-- DropEnum
DROP TYPE "GameResultStatus";
