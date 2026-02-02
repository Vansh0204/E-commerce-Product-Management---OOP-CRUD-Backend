import { Request, Response, NextFunction } from 'express';
import { userService } from '../services/UserService';
import { SuccessResponse, CreatedResponse } from '../core/ApiResponse';

class AuthController {
    register = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user = await userService.register(req.body);
            new CreatedResponse(user, 'User registered successfully').send(res);
        } catch (error) {
            next(error);
        }
    };

    login = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { email, password } = req.body;
            const data = await userService.login(email, password);
            new SuccessResponse(data, 'Login successful').send(res);
        } catch (error) {
            next(error);
        }
    };
}

export const authController = new AuthController();
