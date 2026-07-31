import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductRepository } from '../repositories/products.repository';

@Injectable()
export class ProductService {
  constructor(private readonly productRepository: ProductRepository) {}
  async mostrarProductos(idCategory: number) {
    const data = await this.productRepository.obtenerProductos(idCategory);
    return {
      mensaje: 'Success',
      condicion: true,
      data,
    };
  }

  async mostrarDetalleProducto(idProducto: number) {
    const data =
      await this.productRepository.obtenerDetalleProducto(idProducto);

    if (!data) {
      throw new NotFoundException('Producto no encontrado');
    }

    return {
      mensaje: 'Success',
      condicion: true,
      data,
    };
  }
}
