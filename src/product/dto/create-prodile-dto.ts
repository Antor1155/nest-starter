import { IsString, Length, IsNumber } from 'class-validator';

export class CreateProductDto {
    @IsString()
    @Length(2, 50)
    name: string;

    @IsNumber()
    price: number;
    description: string;
}
