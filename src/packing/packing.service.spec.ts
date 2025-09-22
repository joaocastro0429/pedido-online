import { Test, TestingModule } from '@nestjs/testing';
import { PackingService } from './packing.service';
import { OrderDto } from './dto/order.dto';
import { ProductDto } from './dto/product.dto';

describe('PackingService', () => {
  let service: PackingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PackingService],
    }).compile();

    service = module.get<PackingService>(PackingService);
  });

  it('should pack small products into smallest suitable box', () => {
    const order: OrderDto = {
      id: 'order-1',
      products: [
        {
          id: 'small-1',
          height: 10,
          width: 20,
          length: 30,
        } as ProductDto,
      ],
    };

    const result = service.packOrder(order);
    
    expect(result.orderId).toBe('order-1');
    expect(result.boxes).toHaveLength(1);
    expect(result.boxes[0].size).toBe('Caixa 1'); // Caixa 1 (30x40x80) é adequada
    expect(result.boxes[0].products).toContain('small-1');
  });

  it('should pack multiple small products into single box when possible', () => {
    const order: OrderDto = {
      id: 'order-2',
      products: [
        {
          id: 'small-1',
          height: 10,
          width: 20,
          length: 15,
        } as ProductDto,
        {
          id: 'small-2',
          height: 5,
          width: 10,
          length: 20,
        } as ProductDto,
      ],
    };

    const result = service.packOrder(order);
    
    expect(result.orderId).toBe('order-2');
    expect(result.boxes).toHaveLength(1); // Deveria usar apenas uma caixa
    expect(result.boxes[0].products).toHaveLength(2); // Com dois produtos
  });

  it('should use larger box for bigger products', () => {
    const order: OrderDto = {
      id: 'order-3',
      products: [
        {
          id: 'large-1',
          height: 45,
          width: 70,
          length: 55,
        } as ProductDto,
      ],
    };

    const result = service.packOrder(order);
    
    expect(result.boxes[0].size).toBe('Caixa 3'); // Caixa 3 (50x80x60) é necessária
  });

  it('should mark products as oversize when too large for any box', () => {
    const order: OrderDto = {
      id: 'order-4',
      products: [
        {
          id: 'huge-1',
          height: 90,
          width: 90,
          length: 90,
        } as ProductDto,
      ],
    };

    const result = service.packOrder(order);
    
    expect(result.boxes[0].size).toBe('Oversize');
    expect(result.boxes[0].products).toContain('huge-1');
  });

  it('should consider product rotation when packing', () => {
    const order: OrderDto = {
      id: 'order-5',
      products: [
        {
          id: 'rotatable-1',
          height: 70, // Maior que altura da Caixa 1
          width: 20,
          length: 25,
        } as ProductDto,
      ],
    };

    const result = service.packOrder(order);
    
    // Deve caber na Caixa 1 (30x40x80) se rotacionado corretamente
    expect(result.boxes[0].size).toBe('Caixa 1');
  });

  it('should distribute products across multiple boxes when needed', () => {
    const order: OrderDto = {
      id: 'order-6',
      products: [
        {
          id: 'medium-1',
          height: 45,
          width: 70,
          length: 55,
        } as ProductDto,
        {
          id: 'medium-2',
          height: 45,
          width: 70,
          length: 55,
        } as ProductDto,
      ],
    };

    const result = service.packOrder(order);
    
    expect(result.boxes).toHaveLength(2); // Deve usar duas caixas
    expect(result.boxes[0].products).toHaveLength(1);
    expect(result.boxes[1].products).toHaveLength(1);
  });
});
