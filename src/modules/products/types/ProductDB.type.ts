export interface ProductDB {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  id_categoria: number;
  url: string;
}

export interface ProductDetailDB {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number | string;
  stock: number;
  disponible: boolean;
  id_categoria: number;
  categoria_nombre: string;
  categoria_url_image: string;
  id_vendedor: number;
  vendedor_nombre: string;
  vendedor_email: string;
  imagen_principal_url: string | null;
  imagenes: {
    id: number;
    url: string;
    orden: number;
  }[];
  createdat: Date;
}
