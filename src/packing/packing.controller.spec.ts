import { Test, TestingModule } from '@nestjs/testing';
import { PackingController } from './packing.controller';
import { PackingService } from './packing.service';
import { PackRequestDto } from './dto/pack.dto';

describe('PackingController', () => {
  let controller: PackingController;
  let service: PackingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PackingController],
      providers: [PackingService],
    }).compile();

    controller = module.get<PackingController>(PackingController);
    service = module.get<PackingService>(PackingService);
  });

  it('should process single order request', () => {
    const request: PackRequestDto = {
      orders: [
        {
          id: 'test-order-1',
          products: [
            {
              id: 'product-1',
              height: 20,
              width: 30,
              length: 40,
            },
          ],
        },
      ],
    };

    const result = controller.pack(request);
    
    expect(result.results).toHaveLength(1);
    expect(result.results[0].orderId).toBe('test-order-1');
    expect(result.results[0].boxes).toBeDefined();
    expect(result.results[0].boxes.length).toBeGreaterThan(0);
  });

  it('should process multiple orders request', () => {
    const request: PackRequestDto = {
      orders: [
        {
          id: 'test-order-1',
          products: [
            {
              id: 'product-1',
              height: 20,
              width: 30,
              length: 40,
            },
          ],
        },
        {
          id: 'test-order-2',
          products: [
            {
              id: 'product-2',
              height: 45,
              width: 70,
              length: 55,
            },
          ],
        },
      ],
    };

    const result = controller.pack(request);
    
    expect(result.results).toHaveLength(2);
    expect(result.results[0].orderId).toBe('test-order-1');
    expect(result.results[1].orderId).toBe('test-order-2');
  });

  it('should handle empty orders array', () => {
    const request: PackRequestDto = {
      orders: [],
    };

    const result = controller.pack(request);
    
    expect(result.results).toHaveLength(0);
  });

  it('should handle order without products', () => {
    const request: PackRequestDto = {
      orders: [
        {
          id: 'empty-order',
          products: [],
        },
      ],
    };

    const result = controller.pack(request);
    
    expect(result.results).toHaveLength(1);
    expect(result.results[0].boxes).toHaveLength(0);
  });
});
