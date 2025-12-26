import { NotFoundException } from "../exceptions/not-found.exception.js";

export const notFoundMiddleware = (req, res, next) => { next(new NotFoundException()); };
