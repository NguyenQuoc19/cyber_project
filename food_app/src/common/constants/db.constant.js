import "dotenv/config";

const DATABASE_URL = process.env.DATABASE_URL;
const DATABASE_HOST = process.env.DATABASE_HOST;
const DATABASE_USER = process.env.DATABASE_USER;
const DATABASE_NAME = process.env.DATABASE_NAME;
const DATABASE_PORT = process.env.DATABASE_PORT;
const DATABASE_PASSWORD = process.env.DATABASE_PASSWORD;

export {
    DATABASE_URL,
    DATABASE_HOST,
    DATABASE_USER,
    DATABASE_NAME,
    DATABASE_PORT,
    DATABASE_PASSWORD
}
