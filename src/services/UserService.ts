import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { userRepository } from '../repositories/UserRepository';
import { BadRequestError, UnauthorizedError } from '../core/ApiError';
import { IUser } from '../core/types';

class UserService {
    async register(userData: IUser): Promise<Partial<IUser>> {
        const { name, email, password } = userData;
        if (!name || !email || !password) {
            throw new BadRequestError('Name, email and password are required');
        }

        const existingUser = await userRepository.findByEmail(email);
        if (existingUser) {
            throw new BadRequestError('User already exists');
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await userRepository.create({
            name,
            email,
            password: hashedPassword,
        });

        const { password: _, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }

    async login(email: string, password: string): Promise<{ user: Partial<IUser>; token: string }> {
        if (!email || !password) {
            throw new BadRequestError('Email and password are required');
        }

        const user = await userRepository.findByEmail(email);
        if (!user) {
            throw new UnauthorizedError('Invalid credentials');
        }

        const isMatch = await bcrypt.compare(password, user.password!);
        if (!isMatch) {
            throw new UnauthorizedError('Invalid credentials');
        }

        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET || 'supersecret',
            { expiresIn: '1d' }
        );

        const { password: _, ...userWithoutPassword } = user;
        return { user: userWithoutPassword, token };
    }
}

export const userService = new UserService();
