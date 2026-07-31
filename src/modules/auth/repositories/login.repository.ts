import { Injectable } from '@nestjs/common';
import { PostgresService } from 'src/database/postgres.service';
import { UserLogin } from '../interfaces/user.interface';

@Injectable()
export class LoginRepository {
  constructor(private readonly db: PostgresService) {}
  async getUserByEmail(email: string) {
    console.log({ email });
    const rows = await this.db.executeFunction<UserLogin>(
      'erp_get_usuario_por_email',
      [email],
    );
    return rows[0] || null; // Devuelve el primer usuario encontrado o null si no existe
  }
}
