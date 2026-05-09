import { Injectable } from '@nestjs/common';
import { PostgresService } from 'src/database/postgres.service';
import { CategoriesResponse } from '../interfaces/categories.interface';

@Injectable()
export class CategoriesRepository {
  constructor(private readonly db: PostgresService) {}
  async mostrarCategorias(): Promise<CategoriesResponse[]> {
    const categorias: CategoriesResponse[] =
      await this.db.executeFunction<CategoriesResponse>(
        'erp_get_categorias_products',
        [],
      );
    return categorias;
  }
}
