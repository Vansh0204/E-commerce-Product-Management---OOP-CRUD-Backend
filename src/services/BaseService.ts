import { BaseRepository } from '../repositories/BaseRepository';
import { NotFoundError } from '../core/ApiError';
import { IQuery, IPaginatedResult } from '../core/types';

export abstract class BaseService<T extends { id?: string; name?: string; description?: string; createdAt?: Date; updatedAt?: Date }> {
    constructor(protected repository: BaseRepository<T>) { }

    async create(data: T): Promise<T> {
        return this.repository.create(data);
    }

    async getAll(query: IQuery): Promise<IPaginatedResult<T>> {
        return this.repository.find(query);
    }

    async getById(id: string): Promise<T> {
        const item = await this.repository.findById(id);
        if (!item) throw new NotFoundError('Resource not found');
        return item;
    }

    async update(id: string, data: Partial<T>): Promise<T> {
        const updated = await this.repository.update(id, data);
        if (!updated) throw new NotFoundError('Resource not found to update');
        return updated;
    }

    async delete(id: string): Promise<boolean> {
        const deleted = await this.repository.delete(id);
        if (!deleted) throw new NotFoundError('Resource not found to delete');
        return deleted;
    }
}
