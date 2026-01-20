import {
  Controller,
  Get,
  Post,
  Body,
  Delete,
  Param,
  Inject,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductDto } from './dto/product.dto';
import { ApiOkResponse, ApiCreatedResponse } from '@nestjs/swagger';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(
    @Inject('PRODUCT_SERVICE') private readonly productsClient: ClientProxy,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Obtener todos los productos' })
  @ApiOkResponse({
    description: 'Lista de productos',
    type: ProductDto,
    isArray: true,
  })
  findAll() {
    return this.productsClient.send({ cmd: 'get_products' }, {});
  }

  @Post()
  @ApiOperation({ summary: 'Crear un producto' })
  @ApiBody({ type: CreateProductDto })
  create(@Body() dto: CreateProductDto) {
    return this.productsClient.send({ cmd: 'create_product' }, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un producto' })
  @ApiOkResponse({ description: 'Producto eliminado' })
  remove(@Param('id') id: string) {
    return this.productsClient.send({ cmd: 'delete_product' }, Number(id));
  }
}
