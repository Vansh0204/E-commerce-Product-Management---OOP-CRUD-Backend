import { BaseController } from './BaseController';
import { productService } from '../services/ProductService';
import { IProduct } from '../core/types';

class ProductController extends BaseController<IProduct> {
    constructor() {
        super(productService);
    }
}

export const productController = new ProductController();
