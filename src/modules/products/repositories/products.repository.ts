import { Injectable } from '@nestjs/common';
import { PostgresService } from '../../../database/postgres.service';
import { Product, ProductDetail } from '../interfaces/Products.interface';
import { ProductMapper } from '../mappers/ProductMapper.mapper';
import { ProductDB, ProductDetailDB } from '../types/ProductDB.type';

@Injectable()
export class ProductRepository {
  constructor(private readonly db: PostgresService) {}
  async obtenerProductos(idCategoria: number): Promise<Product[]> {
    const result: ProductDB[] = await this.db.executeFunction<ProductDB>(
      'erp_get_obtener_productos',
      [idCategoria],
    );
    return ProductMapper.fromDBArray(result);
  }

  async obtenerDetalleProducto(idProducto: number): Promise<ProductDetail | null> {
    const result = await this.db.executeFunction<ProductDetailDB>(
      'erp_get_detalle_producto',
      [idProducto],
    );

    return result[0] ? ProductMapper.detailFromDB(result[0]) : null;
  }
}
