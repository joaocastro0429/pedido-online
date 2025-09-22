import { Controller, Post, Body } from '@nestjs/common';
import { PackingService } from './packing.service';
import { PackRequestDto, PackResponseDto } from './dto/pack.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('packing')
@Controller('api/pack')
export class PackingController {
  constructor(private readonly packingService: PackingService) {}

  @Post()
  @ApiOperation({ 
    summary: 'Empacotar pedidos',
    description: `Recebe uma lista de pedidos com produtos e suas dimensões, e retorna a melhor forma de
    empacotar os produtos nas caixas disponíveis:
    - Caixa 1: 30 x 40 x 80 cm
    - Caixa 2: 50 x 50 x 40 cm
    - Caixa 3: 50 x 80 x 60 cm`
  })
  @ApiResponse({ 
    status: 201,
    description: 'Pedidos empacotados com sucesso',
    type: PackResponseDto
  })
  @ApiResponse({ 
    status: 400,
    description: 'Requisição inválida - verifique as dimensões dos produtos e formato do JSON'
  })
  pack(@Body() body: PackRequestDto): PackResponseDto {
    const results = body.orders.map((o) => this.packingService.packOrder(o));
    return { results };
  }
}
