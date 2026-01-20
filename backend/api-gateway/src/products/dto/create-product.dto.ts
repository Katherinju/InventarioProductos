import { IsString, IsNumber, Min, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {

  @ApiProperty({ example: 'Primer' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 45000 })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ example: 15 })
  @IsNumber()
  @Min(0)
  stock: number;
}
