import { Request, Response, NextFunction } from 'express';
import { SuccessResponse, CreatedResponse } from '../core/ApiResponse';
import { BaseService } from '../services/BaseService';
import jwt from 'jsonwebtoken';
import { UnauthorizedError } from '../core/ApiError';

export abstract class BaseController<T extends { id?: string; name?: string; description?: string; createdAt?: Date; updatedAt?: Date }> {
    constructor(protected service: BaseService<T>) { }

    // Simplified auth check since middleware folder is removed
    protected authenticate(req: Request) {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new UnauthorizedError('Authentication token required');
        }
        const token = authHeader.split(' ')[1];
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecret');
            (req as any).user = decoded;
        } catch (error) {
            throw new UnauthorizedError('Invalid or expired token');
        }
    }

    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            // Example: protect create by default
            if (req.method === 'POST') this.authenticate(req);
            const data = await this.service.create(req.body);
            new CreatedResponse(data, 'Resource created successfully').send(res);
        } catch (error) {
            next(error);
        }
    };

    getAll = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await this.service.getAll(req.query);
            new SuccessResponse(data, 'Resources fetched successfully').send(res);
        } catch (error) {
            next(error);
        }
    };

    getById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await this.service.getById(req.params.id as string);
            new SuccessResponse(data, 'Resource fetched successfully').send(res);
        } catch (error) {
            next(error);
        }
    };

    update = async (req: Request, res: Response, next: NextFunction) => {
        try {
            this.authenticate(req);
            const data = await this.service.update(req.params.id as string, req.body);
            new SuccessResponse(data, 'Resource updated successfully').send(res);
        } catch (error) {
            next(error);
        }
    };

    delete = async (req: Request, res: Response, next: NextFunction) => {
        try {
            this.authenticate(req);
            await this.service.delete(req.params.id as string);
            new SuccessResponse(null, 'Resource deleted successfully').send(res);
        } catch (error) {
            next(error);
        }
    };
}
