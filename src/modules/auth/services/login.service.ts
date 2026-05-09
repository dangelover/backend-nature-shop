import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { LoginDto } from '../dto/login.dto';
import { LoginRepository } from '../repositories/login.repository';
@Injectable()
export class LoginService {
  constructor(
    private readonly loginRepository: LoginRepository,
    private readonly config: ConfigService,
  ) {}
  async login(dto: LoginDto) {
    const user = await this.loginRepository.getUserByEmail(dto.email);
    if (!user) {
      throw new UnauthorizedException('Email o contraseña incorrectos');
    }
    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Email o contraseña incorrectos');
    }
  }
}
