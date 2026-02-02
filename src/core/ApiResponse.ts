import { Response } from 'express';

export class ApiResponse<T> {
    public success: boolean;
    public statusCode: number;
    public message: string;
    public data: T;

    constructor(statusCode: number, data: T, message: string) {
        this.success = statusCode < 400;
        this.statusCode = statusCode;
        this.message = message;
        this.data = data;
    }

    public send(res: Response): Response {
        return res.status(this.statusCode).json(this);
    }
}

export class SuccessResponse<T> extends ApiResponse<T> {
    constructor(data: T, message = 'Success') {
        super(200, data, message);
    }
}

export class CreatedResponse<T> extends ApiResponse<T> {
    constructor(data: T, message = 'Created Successfully') {
        super(201, data, message);
    }
}
