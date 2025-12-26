import { statusCodes } from "../constants/status-code.contant.js";
import { BaseException } from "./base.exception.js";

// unauthorized.exception.js
export class BadRequestException extends BaseException {
    constructor(message = "Bad Request") {
        super(message, statusCodes.INTERNAL_SERVER_ERROR);
    }
}
