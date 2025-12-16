import { Controller } from '@nestjs/common';
import { Observable } from 'rxjs';

import {
  ProductRequest,
  ProductResponse,
  ProductServiceController,
  ProductServiceControllerMethods,
} from '@nest-microservice-series-nx-grpc/types';

@Controller('product')
@ProductServiceControllerMethods()
export class ProductController implements ProductServiceController {
  getProduct(
    request: ProductRequest
  ): Promise<ProductResponse> | Observable<ProductResponse> | ProductResponse {
    return {
      id: 1,
      name: 'Laptop',
      price: 1000,
    };
  }
}
