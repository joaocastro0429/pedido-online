import { Type } from 'class-transformer';
import { IsArray, ValidateNested, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ProductDto } from './product.dto';

export class OrderDto {
  @IsString()
  @ApiProperty({ description: 'ID único do pedido', example: 'order-123' })
  id: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductDto)
  @ApiProperty({ 
    description: 'Lista de produtos no pedido',
    type: [ProductDto]
  })
  products: ProductDto[];
}
