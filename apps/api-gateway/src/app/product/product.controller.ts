import { Controller, Get, Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';

import {
  PRODUCT_PACKAGE_NAME,
  ProductServiceClient,
} from '@nest-microservice-series-nx-grpc/types';

@Controller('product')
export class ProductController implements OnModuleInit {
  private productService: ProductServiceClient;

  constructor(
    @Inject(PRODUCT_PACKAGE_NAME) private readonly client: ClientGrpc
  ) {}

  onModuleInit() {
    this.productService =
      this.client.getService<ProductServiceClient>(PRODUCT_PACKAGE_NAME);
  }

  @Get()
  findOne() {
    return this.productService.getProduct({ id: 1 });
  }
}
