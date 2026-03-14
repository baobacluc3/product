import { ProductsService } from './products.service';
import { Product } from './product.entity';
export declare class ProductsController {
    private productService;
    constructor(productService: ProductsService);
    findAll(): Promise<Product[]>;
    findOne(id: number): Promise<Product | null>;
    create(product: Partial<Product>): Promise<Product>;
    remove(id: number): Promise<void>;
}
