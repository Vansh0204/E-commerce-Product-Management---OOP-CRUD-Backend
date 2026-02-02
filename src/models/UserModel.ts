import { IUser } from '../core/types';

export class User {
    constructor(
        public name: string,
        public email: string,
        public password?: string
    ) { }

    static validate(data: Partial<IUser>): string[] {
        const errors: string[] = [];
        if (!data.name) errors.push('Name is required');
        if (!data.email) errors.push('Email is required');
        if (!data.password) errors.push('Password is required');
        return errors;
    }
}
