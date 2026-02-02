import { IProduct } from '../core/types';

export class Product {
    constructor(
        public name: string,
        public description: string,
        public price: number,
        public category: string,
        public stockQuantity: number,
        public brand: string
    ) { }

    static validate(data: Partial<IProduct>): string[] {
        const errors: string[] = [];
        if (!data.name) errors.push('Product name is required');
        if (data.price === undefined || data.price <= 0) errors.push('Valid price is required');
        if (!data.category) errors.push('Category is required');
        if (data.stockQuantity !== undefined && data.stockQuantity < 0) errors.push('Stock quantity cannot be negative');
        return errors;
    }
}
