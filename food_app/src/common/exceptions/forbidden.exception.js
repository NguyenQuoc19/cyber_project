import { statusCodes } from "../constants/status-code.contant.js";
import { BaseException } from "./base.exception.js";

// forbidden.exception.js
export class ForbiddenException extends BaseException {
    constructor(message = "Forbidden") {
        super(message, statusCodes.FORBIDDEN);
    }
}
