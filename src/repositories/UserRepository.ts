import { BaseRepository } from './BaseRepository';
import { IUser } from '../core/types';

class UserRepository extends BaseRepository<IUser> {
    constructor() {
        super();
        this.collection = [];
    }

    async findByEmail(email: string): Promise<IUser | undefined> {
        return this.collection.find(user => user.email === email);
    }
}

export const userRepository = new UserRepository();
