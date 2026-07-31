import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ProductService } from '../services/products.service';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}
  @Get(':id')
  obtenerProductos(@Param('id') id: number) {
    return this.productService.mostrarProductos(id);
  }

  @Get('detail/:id')
  obtenerDetalleProducto(@Param('id', ParseIntPipe) id: number) {
    return this.productService.mostrarDetalleProducto(id);
  }
}
