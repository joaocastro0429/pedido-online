import { IsNumber, IsString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ProductDto {
  @IsString()
  @ApiProperty({ description: 'ID único do produto', example: 'prod-123' })
  id: string;

  @IsNumber()
  @Min(0)
  @ApiProperty({ description: 'Altura do produto em centímetros', minimum: 0, example: 30 })
  height: number; // cm

  @IsNumber()
  @Min(0)
  @ApiProperty({ description: 'Largura do produto em centímetros', minimum: 0, example: 40 })
  width: number; // cm

  @IsNumber()
  @Min(0)
  @ApiProperty({ description: 'Comprimento do produto em centímetros', minimum: 0, example: 50 })
  length: number; // cm
}
