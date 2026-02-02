import { BaseService } from './BaseService';
import { productRepository } from '../repositories/ProductRepository';
import { BadRequestError } from '../core/ApiError';
import { Product } from '../models/ProductModel';
import { IProduct } from '../core/types';

class ProductService extends BaseService<IProduct> {
    constructor() {
        super(productRepository);
    }

    async create(data: IProduct): Promise<IProduct> {
        const errors = Product.validate(data);
        if (errors.length > 0) {
            throw new BadRequestError(errors.join(', '));
        }
        return super.create(data);
    }

    async update(id: string, data: Partial<IProduct>): Promise<IProduct> {
        if (data.price !== undefined && data.price <= 0) throw new BadRequestError('Price must be positive');
        if (data.stockQuantity !== undefined && data.stockQuantity < 0) throw new BadRequestError('Stock cannot be negative');
        return super.update(id, data);
    }
}

export const productService = new ProductService();
