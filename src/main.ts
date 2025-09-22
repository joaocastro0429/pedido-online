import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Configure Swagger documentation
  const config = new DocumentBuilder()
    .setTitle('API de Empacotamento')
    .setDescription(`
    API para automatizar o processo de empacotamento de pedidos da loja do Seu Manoel.
    
    Caixas disponíveis:
    - Caixa 1: 30 x 40 x 80 cm
    - Caixa 2: 50 x 50 x 40 cm
    - Caixa 3: 50 x 80 x 60 cm
    
    A API recebe pedidos com produtos e suas dimensões, e retorna a melhor forma de
    empacotar os produtos nas caixas disponíveis.`)
    .setVersion('1.0')
    .build();
    
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  // Enable validation if class-validator is available
  try {
    require('class-validator');
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }));
  } catch (e) {
    console.warn('class-validator not available, validation disabled');
  }

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
