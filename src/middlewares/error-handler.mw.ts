import { NextFunction, Request, Response } from 'express';
import ErrorResponse from '../utils/error-response.util';

const errorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction /**Ensure this parameter is included, even if unused**/
) => {
    console.error('Error captured:', err);
    let errorResponse = new ErrorResponse();
    res.status(err.statusCode || 500).json({
        message: err.message || 'Internal Server Error',
        errors: err.errors || [],
    });
    next();
};
export default errorHandler;
