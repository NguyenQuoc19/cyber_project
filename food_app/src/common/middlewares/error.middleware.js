import { ErrorResponse } from "../utils/response.util.js";
import { BaseException } from "../exceptions/base.exception.js";

const errorMiddleware = (err, req, res, next) => {
    let error = err;

    if (!(error instanceof BaseException)) error = new BaseException("Internal server error", 500);

    // console.log({
    //     ip: req.ip,
    //     path: req.originalUrl,
    //     stack: err.stack,
    //     method: req.method,
    //     message: error.message,
    // });

    res.status(error.statusCode).json(
        ErrorResponse(error.message, error.statusCode)
    );
};


export default errorMiddleware;