import { statusCodes } from "../constants/status-code.contant.js";
import { BaseException } from "./base.exception.js";

// conflict.exception.js
export class ConflictException extends BaseException {
    constructor(message = "Conflict") {
        super(message, statusCodes.CONFLICT);
    }
}
