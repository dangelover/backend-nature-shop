import { Injectable } from '@nestjs/common';
import { PostgresService } from 'src/database/postgres.service';
import { Product } from '../interfaces/Products.interface';
import { ProductMapper } from '../mappers/ProductMapper.mapper';
import { ProductDB } from '../types/ProductDB.type';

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
}
