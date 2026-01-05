import {
    Body,
    Controller,
    Delete,
    Get,
    HttpCode,
    HttpException,
    HttpStatus,
    Param,
    Post,
    Put,
    Query,
    ParseUUIDPipe,
    ValidationPipe,
} from '@nestjs/common';
import { CreateProductDto } from './dto/create-prodile-dto';
import { updateProductDto } from './dto/update-product-dto';
import { ProductService } from './product.service';
import type { UUID } from 'crypto';

@Controller('product')
export class ProductController {
    constructor(private readonly productService: ProductService) {}

    @Get()
    getAllProducts(@Query('category') category: string) {
        if (category) {
            return this.productService.getProductsByCategory(category);
        }
        return this.productService.getAllProducts();
    }

    @Get(':id')
    getProductById(@Param('id', ParseUUIDPipe) id: UUID) {
        const result: CreateProductDto | undefined =
            this.productService.getProductById(id);
        if (!result) {
            throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
        }
        return result;
    }

    @Post()
    createProduct(
        @Body(new ValidationPipe()) createProductDto: CreateProductDto,
    ) {
        return this.productService.createProduct(createProductDto);
    }

    @Put(':id')
    updateProduct(
        @Param('id', ParseUUIDPipe) id: UUID,
        @Body() updateProductDto: updateProductDto,
    ) {
        return this.productService.updateProduct(id, updateProductDto);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    deleteProduct(@Param('id', ParseUUIDPipe) id: UUID) {
        return this.productService.deleteProduct(id);
    }
}
