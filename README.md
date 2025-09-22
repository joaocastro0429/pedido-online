<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Microserviço de Embalagem - Loja do Seu Manoel

Este é um microserviço desenvolvido para otimizar o processo de embalagem de produtos da Loja do Seu Manoel. O serviço é responsável por calcular a melhor combinação de caixas para embalar os produtos de cada pedido, garantindo eficiência no uso dos recursos e segurança no transporte dos itens.

## Funcionalidades

- Processamento de pedidos múltiplos
- Cálculo automático da melhor caixa para cada produto
- Validação de dimensões dos produtos
- Otimização do uso de caixas
- API RESTful com documentação Swagger
- Testes automatizados (unitários e E2E)

## Tecnologias Utilizadas

- **Node.js** - Ambiente de execução
- **NestJS** - Framework para construção de aplicações Node.js escaláveis
- **TypeScript** - Linguagem de programação
- **Jest** - Framework de testes
- **Swagger/OpenAPI** - Documentação da API
- **Docker** - Containerização
- **Docker Compose** - Orquestração de containers

## Estrutura do Projeto

```
pedido-online/
├── src/
│   ├── packing/              # Módulo principal de empacotamento
│   │   ├── dto/             # Data Transfer Objects
│   │   ├── entities/        # Entidades do domínio
│   │   ├── packing.controller.ts
│   │   ├── packing.service.ts
│   │   └── packing.module.ts
│   ├── app.module.ts
│   └── main.ts
├── test/                    # Testes E2E
├── docker-compose.yml
├── Dockerfile
└── package.json
```

## Instalação

```bash
$ npm install
```

## Running with Docker

Build and run with docker compose (there is a sample `docker-compose.yml`):

```bash
$ docker compose build --no-cache
$ docker compose up -d
```

The API will be available at http://localhost:3000. Swagger docs: http://localhost:3000/api/docs

Example: POST the contents of `entrada.json` to `/api/pack` to see a suggested packing in `saida.json` style.


## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## API Endpoints

### POST /api/pack

Processa pedidos e retorna as configurações de embalagem otimizadas.

**Exemplo de Requisição:**
```json
{
  "orders": [
    {
      "id": "order-1",
      "products": [
        {
          "id": "prod-1",
          "height": 20,
          "width": 30,
          "length": 40
        }
      ]
    }
  ]
}
```

**Exemplo de Resposta:**
```json
{
  "results": [
    {
      "orderId": "order-1",
      "boxes": [
        {
          "type": "Caixa Media",
          "products": ["prod-1"]
        }
      ]
    }
  ]
}
```

## Testes

O projeto inclui testes unitários e de integração (E2E) que cobrem:

- Lógica de empacotamento
- Validação de entrada
- Endpoints da API
- Casos de erro e exceção

```bash
# Executar todos os testes
$ npm test

# Executar testes E2E
$ npm run test:e2e

# Executar testes com cobertura
$ npm run test:cov
```

## Arquitetura

O serviço foi desenvolvido seguindo os princípios SOLID e Clean Architecture:

1. **Controller Layer**: Manipula as requisições HTTP e validação de entrada
2. **Service Layer**: Contém a lógica de negócio para empacotamento
3. **Domain Layer**: Define as entidades e regras de negócio
4. **DTO Layer**: Objetos de transferência de dados para validação e serialização

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## Autor

- João Castro

## Licença

Este projeto está licenciado sob a licença MIT - veja o arquivo [LICENSE](LICENSE) para mais detalhes.
