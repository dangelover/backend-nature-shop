import { CreateUserParams } from '../interfaces/createUserParams.interface';
import { Injectable } from '@nestjs/common';
import { PostgresService } from 'src/database/postgres.service';
import { User } from '../interfaces/UserCreated.interface';
import { CreateUserDto } from '../dto/createUser';
@Injectable()
export class AuthRepository {
  constructor(private readonly db: PostgresService) {}
  async crearUsuario(user: CreateUserParams): Promise<User> {
    const rows = await this.db.executeFunction<User>(
      'erp_crear_usuario',
      [
        user.email,
        user.password,
        user.id_rol,
        user.nombre,
        user.apellido,
        user.dni,
        user.telefono,
        user.direccion,
      ],
    );
    return rows[0];
  }
}
