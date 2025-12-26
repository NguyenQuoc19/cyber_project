import "dotenv/config";

const ALLOW_CORS = (process.env.ALLOW_CORS || "http://localhost:3000").split(",");

export {
    ALLOW_CORS
}
