import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'node:path';

import { AppModule } from './app/app.module';
import { PRODUCT_PACKAGE_NAME } from '@nest-microservice-series-nx-grpc/types';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.GRPC,
      options: {
        package: PRODUCT_PACKAGE_NAME,
        protoPath: join(__dirname, 'proto/products.proto'),
      },
    }
  );

  await app.listen();
  Logger.log(`🚀 Application is running on gRPC channel`);
}

bootstrap();
