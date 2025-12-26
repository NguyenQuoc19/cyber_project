import { PrismaClient } from './generate/prisma/client.js';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { DATABASE_HOST, DATABASE_NAME, DATABASE_PASSWORD, DATABASE_PORT, DATABASE_USER } from "#src/common/constants/db.constant";

const adapter = new PrismaMariaDb({
    host: DATABASE_HOST,
    user: DATABASE_USER,
    port: DATABASE_PORT,
    database: DATABASE_NAME,
    password: DATABASE_PASSWORD,
    connectionLimit: 5
});

const prisma = new PrismaClient({ adapter });

export { prisma }