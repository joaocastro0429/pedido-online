import { IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { OrderDto } from './order.dto';

export class PackRequestDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderDto)
  @ApiProperty({
    description: 'Lista de pedidos para empacotar',
    type: [OrderDto]
  })
  orders: OrderDto[];
}

export class PackedBox {
  @ApiProperty({
    description: 'Tamanho da caixa utilizada (Caixa 1: 30x40x80, Caixa 2: 50x50x40, Caixa 3: 50x80x60)',
    enum: ['Caixa 1', 'Caixa 2', 'Caixa 3', 'Oversize'],
    example: 'Caixa 1'
  })
  size: string;

  @ApiProperty({
    description: 'Lista de IDs dos produtos empacotados nesta caixa',
    type: [String],
    example: ['prod-1', 'prod-2']
  })
  products: string[];
}

export class PackedOrder {
  @ApiProperty({
    description: 'ID do pedido empacotado',
    example: 'order-123'
  })
  orderId: string;

  @ApiProperty({
    description: 'Lista de caixas utilizadas para este pedido',
    type: [PackedBox]
  })
  boxes: PackedBox[];
}

export class PackResponseDto {
  @ApiProperty({
    description: 'Resultado do empacotamento para cada pedido',
    type: [PackedOrder]
  })
  results: PackedOrder[];
}
