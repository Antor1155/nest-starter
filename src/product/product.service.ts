import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateProductDto } from './dto/create-prodile-dto';
import { updateProductDto } from './dto/update-product-dto';

@Injectable()
export class ProductService {
    private products = [
        {
            id: randomUUID(),
            name: 'Apple iPhone 15',
            price: 1200,
            description: 'Latest Apple smartphone with improved camera',
        },
        {
            id: randomUUID(),
            name: 'Samsung Galaxy S23',
            price: 999,
            description: 'Flagship Samsung phone with AMOLED display',
        },
        {
            id: randomUUID(),
            name: 'Sony WH-1000XM5',
            price: 350,
            description: 'Noise-cancelling over-ear headphones',
        },
        {
            id: randomUUID(),
            name: 'Dell XPS 13',
            price: 1500,
            description: 'Compact and powerful laptop',
        },
        {
            id: randomUUID(),
            name: 'Logitech MX Master 3',
            price: 100,
            description: 'High-precision wireless mouse',
        },
    ];

    getAllProducts() {
        return this.products;
    }

    getProductsByCategory(category: string) {
        // Dummy implementation for category filtering
        return this.products.filter((product) =>
            product.description.toLowerCase().includes(category.toLowerCase()),
        );
    }

    getProductById(id: string) {
        // Dummy implementation for getting product by ID
        return this.products.find((product) => product.id === id);
    }

    createProduct(createProductDto: CreateProductDto) {
        const newProduct = {
            id: randomUUID(),
            ...createProductDto,
        };
        this.products.push(newProduct);
        return newProduct;
    }

    updateProduct(id: string, updateProductDto: updateProductDto) {
        const matchingProfile = this.products.find(
            (product) => product.id === id,
        );

        if (!matchingProfile) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }

        matchingProfile.name = updateProductDto.name ?? matchingProfile.name;
        matchingProfile.price = updateProductDto.price ?? matchingProfile.price;
        matchingProfile.description =
            updateProductDto.description ?? matchingProfile.description;

        return matchingProfile;
    }

    deleteProduct(id: string) {
        const existingProductIndex = this.products.findIndex(
            (product) => product.id === id,
        );
        if (existingProductIndex === -1) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }
        const deletedProduct = this.products.splice(existingProductIndex, 1)[0];
        return deletedProduct;
    }
}
