import { IQuery, IPaginatedResult } from '../core/types';

export abstract class BaseRepository<T extends { id?: string; name?: string; description?: string; createdAt?: Date; updatedAt?: Date }> {
    protected collection: T[] = [];

    async create(data: T): Promise<T> {
        const newItem = {
            ...data,
            id: Math.random().toString(36).substr(2, 9),
            createdAt: new Date(),
            updatedAt: new Date()
        } as T;
        this.collection.push(newItem);
        return newItem;
    }

    async find(query: IQuery = {}): Promise<IPaginatedResult<T>> {
        let results = [...this.collection];

        // Simple filtering
        Object.keys(query).forEach(key => {
            if (!['sort', 'page', 'limit', 'search'].includes(key)) {
                results = results.filter((item: any) => {
                    if (typeof item[key] === 'string' && typeof query[key] === 'string') {
                        return item[key].toLowerCase() === query[key].toLowerCase();
                    }
                    return item[key] == query[key];
                });
            }
        });

        // Search
        if (query.search) {
            const searchTerm = query.search.toLowerCase();
            results = results.filter(item => {
                const name = (item as any).name?.toLowerCase() || '';
                const description = (item as any).description?.toLowerCase() || '';
                return name.includes(searchTerm) || description.includes(searchTerm);
            });
        }

        // Sorting
        if (query.sort) {
            const [field, order] = query.sort.split(':');
            results.sort((a: any, b: any) => {
                if (order === 'desc') return (b[field] > a[field] ? 1 : -1);
                return (a[field] > b[field] ? 1 : -1);
            });
        }

        // Pagination
        const page = parseInt(query.page || '1');
        const limit = parseInt(query.limit || '10');
        const startIndex = (page - 1) * limit;
        const endIndex = page * limit;

        const paginatedResults = results.slice(startIndex, endIndex);

        return {
            total: results.length,
            page,
            limit,
            data: paginatedResults
        };
    }

    async findById(id: string): Promise<T | undefined> {
        return this.collection.find(item => item.id === id);
    }

    async update(id: string, data: Partial<T>): Promise<T | null> {
        const index = this.collection.findIndex(item => item.id === id);
        if (index === -1) return null;
        this.collection[index] = { ...this.collection[index], ...data, updatedAt: new Date() };
        return this.collection[index];
    }

    async delete(id: string): Promise<boolean> {
        const index = this.collection.findIndex(item => item.id === id);
        if (index === -1) return false;
        this.collection.splice(index, 1);
        return true;
    }
}
