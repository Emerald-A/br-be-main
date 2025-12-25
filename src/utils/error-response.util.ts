import { HttpStatus } from "../@types/shared.type";

class ErrorResponse extends Error {
    public message: string;
    public statusCode: number;
    public errors: Array<string>;
    public errorStack: any;

    constructor(
        details: Array<string> | string = [],
        statusCode = HttpStatus.BAD_REQUEST
    ) {
        const message = 'Error';
        super(message);
        this.statusCode = statusCode;
        this.message = message;
        this.errors =
            typeof details == 'string' ? [details] : (details as Array<string>);
        this.errorStack = this.stack;
    }
}

export default ErrorResponse;
