import cors from "cors";
import express from "express";
import rootRouter from "#src/routers/index";
import errorMiddleware from "#src/common/middlewares/error.middleware";

import { ALLOW_CORS } from "#src/common/constants/app.constant";
import { NotFoundException } from "#src/common/exceptions/not-found.exception";
// import { initGoogleStrategy } from "./src/common/passport/google.js";

const app = express();

app.use(express.json());
app.use(cors({ origin: ALLOW_CORS }));

// initGoogleStrategy();

app.use("/api", rootRouter);

// middleware 404
app.use((req, res, next) => { throw new NotFoundException("Resource not found"); });

// Handling not found errors
app.use(errorMiddleware);

export default app;