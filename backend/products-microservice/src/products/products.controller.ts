import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly service: ProductsService) {}

  @MessagePattern({ cmd: 'get_products' })
  findAll() {
    return this.service.findAll();
  }

  @MessagePattern({ cmd: 'create_product' })
  create(dto: CreateProductDto) {
    return this.service.create(dto);
  }

  @MessagePattern({ cmd: 'delete_product' })
  remove(id: number) {
    return this.service.remove(id);
  }
}

