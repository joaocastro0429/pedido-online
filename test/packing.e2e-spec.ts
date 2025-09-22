import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('PackingController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,
      transform: true,
    }));
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('/api/pack (POST) - should process valid request', () => {
    return request(app.getHttpServer())
      .post('/api/pack')
      .send({
        orders: [
          {
            id: 'e2e-order-1',
            products: [
              {
                id: 'prod-1',
                height: 20,
                width: 30,
                length: 40,
              },
            ],
          },
        ],
      })
      .expect(201)
      .expect((res) => {
        expect(res.body.results).toBeDefined();
        expect(res.body.results).toHaveLength(1);
        expect(res.body.results[0].orderId).toBe('e2e-order-1');
        expect(res.body.results[0].boxes).toBeDefined();
      });
  });

  it('/api/pack (POST) - should validate request body', () => {
    return request(app.getHttpServer())
      .post('/api/pack')
      .send({
        orders: [
          {
            id: 'invalid-order',
            products: [
              {
                id: 'prod-1',
                height: -10, // altura negativa inválida
                width: 30,
                length: 40,
              },
            ],
          },
        ],
      })
      .expect(400);
  });

  it('/api/pack (POST) - should handle missing required fields', () => {
    return request(app.getHttpServer())
      .post('/api/pack')
      .send({
        orders: [
          {
            id: 'missing-fields',
            products: [
              {
                id: 'prod-1',
                // faltando dimensões
              },
            ],
          },
        ],
      })
      .expect(400);
  });

  it('/api/pack (POST) - should process multiple orders', () => {
    return request(app.getHttpServer())
      .post('/api/pack')
      .send({
        orders: [
          {
            id: 'e2e-order-1',
            products: [
              {
                id: 'small-prod',
                height: 20,
                width: 30,
                length: 40,
              },
            ],
          },
          {
            id: 'e2e-order-2',
            products: [
              {
                id: 'large-prod',
                height: 45,
                width: 70,
                length: 55,
              },
            ],
          },
        ],
      })
      .expect(201)
      .expect((res) => {
        expect(res.body.results).toHaveLength(2);
        expect(res.body.results[0].boxes).toBeDefined();
        expect(res.body.results[1].boxes).toBeDefined();
      });
  });
});
