import { Injectable } from '@nestjs/common';
import { CategoriesRepository } from '../repositories/categories.repository';

@Injectable()
export class CategoriesService {
  constructor(private readonly categoriesRepository: CategoriesRepository) {}
  async mostrarCategorias() {
    const data = await this.categoriesRepository.mostrarCategorias();
    return {
      mensaje: 'Success',
      condicion: true,
      data,
    };
  }
}
