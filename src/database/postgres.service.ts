import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
//manejador de conexiones a postgresql
import { Pool } from 'pg';
//usamos el decorador Injectable => para indicar a nest que esta clase puede inyectarse como dependencia en otros servicios o controladores
//OnModuleInit interfaz que permite ejecutar codigo automaticamente cuando el modulo se inizializa
@Injectable()
export class PostgresService implements OnModuleInit {
  private pool: Pool;

  constructor(private readonly config: ConfigService) {}

  //nest llamara automaticamente al metodo
  async onModuleInit() {
    this.pool = new Pool({
      connectionString: this.config.get<string>('DATABASE_URL'),
      ssl: {
        rejectUnauthorized: false,
      },
      max: 10,
    });
    try {
      const result = await this.pool.query('SELECT now()');
      console.log('🟢 Conexión a PostgreSQL OK:', result.rows[0]);
    } catch (error) {
      console.error('🔴 Error conectando a PostgreSQL');
      console.error(error);
      process.exit(1); // detener app si no hay BD
    }
  }
  //metodo centrar que se usara en los servicios
  //sql => consulta sql
  //params: any[] = [] => valores para usar consultas parametrizadas
  //query<T = any> => tipo generico, esto permite decir que tipo de dato espero
  async query<T = any>(sql: string, params: any[] = []): Promise<T[]> {
    const result = await this.pool.query(sql, params);
    return result.rows;
  }
  //funcion asincrona generico y dinamico diseñado para ejecutar funcionesde base de datos
  //<T = any> => Permite que quien llame a la funcion defiuna que tipo de datos espera recibir
  //esta funcion va a devolver un arreglo de tipo T por ejemplo sino se indica entonces usa any
  async executeFunction<T>(
    //nombre de la funcion SQL que se quiere llamar
    functionName: string,
    //un arreglo con los argumentos que la funcion SQL necesita. Por defecto es un arreglo vacio
    params: any[] = [],
  ): Promise<T[]> {
    //va a retonar una promesa que sera un arreglo del mismo tipo de dato que le indicamos al inicio <T = any>
    //creacion de los placeholders: PostgreSQL utiliza $1, $2, $3 para prevenir la Inyección SQL.
    //Si envías 3 parámetros, esta línea genera el string: "$1, $2, $3". sino genera un string vacio
    const placeholders = params.map((_, i) => `$${i + 1}`).join(', ');
    //Aquí se ensambla la consulta final. Si llamas a executeFunction('get_sales', [2023, 'electronics']),
    // el string resultante será: SELECT * FROM get_sales($1, $2);
    const sql = `SELECT * FROM ${functionName}(${placeholders});`;

    const result = await this.pool.query(sql, params);
    return result.rows;
  }
}
