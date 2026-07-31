import { Product, ProductDetail } from '../interfaces/Products.interface';
import { ProductDB, ProductDetailDB } from '../types/ProductDB.type';

// ProductMapper.ts - Versión robusta para Expo
export class ProductMapper {
  static fromDBArray(rows: ProductDB[]): Product[] {
    const grouped = rows.reduce(
      (acc, row) => {
        if (!acc[row.id]) {
          const precioNumber =
            typeof row.precio === 'string'
              ? parseFloat(row.precio)
              : row.precio;

          acc[row.id] = {
            id: row.id,
            nombre: row.nombre,
            descripcion: row.descripcion,
            precio: Math.round(precioNumber * 100) / 100,
            stock: row.stock,
            idCategory: row.id_categoria,
            url: [],
          };
        }
        acc[row.id].url.push(row.url);
        return acc;
      },
      {} as Record<number, Product>,
    );

    return Object.values(grouped);
  }

  static detailFromDB(row: ProductDetailDB): ProductDetail {
    const precio =
      typeof row.precio === 'string' ? parseFloat(row.precio) : row.precio;

    return {
      id: row.id,
      nombre: row.nombre,
      descripcion: row.descripcion,
      precio: Math.round(precio * 100) / 100,
      stock: row.stock,
      disponible: row.disponible,
      idCategory: row.id_categoria,
      categoriaNombre: row.categoria_nombre,
      categoriaUrlImage: row.categoria_url_image,
      idVendedor: row.id_vendedor,
      vendedorNombre: row.vendedor_nombre,
      vendedorEmail: row.vendedor_email,
      imagenPrincipalUrl: row.imagen_principal_url,
      imagenes: row.imagenes,
      createdAt: row.createdat,
    };
  }
}
