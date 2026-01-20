import { ApiProperty } from '@nestjs/swagger';

export class ProductDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Lipstick' })
  name: string;

  @ApiProperty({ example: 45000 })
  price: number;

  @ApiProperty({ example: 10 })
  stock: number;
}
21