/// <reference types="node" />

import { existsSync } from "node:fs";
import { defineConfig } from "prisma/config";

if (existsSync(".env")) process.loadEnvFile(".env");

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  // Table changes use the direct connection
  datasource: { url: process.env.DIRECT_URL || process.env.DATABASE_URL || "" },
});
