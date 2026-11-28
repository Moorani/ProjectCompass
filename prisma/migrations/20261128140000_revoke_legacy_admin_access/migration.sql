BEGIN;

ALTER TABLE "User" ALTER COLUMN "role" SET DEFAULT 'user';

-- Legacy public registration granted admin access. Reprovision trusted admins explicitly.
UPDATE "User" SET "role" = 'user', "updatedAt" = CURRENT_TIMESTAMP WHERE "role" = 'admin';

COMMIT;
