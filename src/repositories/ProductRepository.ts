import { BaseRepository } from './BaseRepository';
import { IProduct } from '../core/types';

class ProductRepository extends BaseRepository<IProduct> {
    constructor() {
        super();
        this.collection = [
            { id: '1', name: 'iPhone 15 Pro', description: 'Apple flagship smartphone', price: 999, category: 'Electronics', stockQuantity: 50, brand: 'Apple', createdAt: new Date(), updatedAt: new Date() },
            { id: '2', name: 'Samsung Galaxy S24', description: 'Android flagship smartphone', price: 899, category: 'Electronics', stockQuantity: 30, brand: 'Samsung', createdAt: new Date(), updatedAt: new Date() },
            { id: '3', name: 'MacBook Air M2', description: 'Thin and light laptop', price: 1199, category: 'Computing', stockQuantity: 20, brand: 'Apple', createdAt: new Date(), updatedAt: new Date() }
        ];
    }
}

export const productRepository = new ProductRepository();
