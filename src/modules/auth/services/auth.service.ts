import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { AuthRepository } from '../repositories/auth.repository';
import { CreateUserDto } from '../dto/createUser';
import { LoginDto } from '../dto/login.dto';
import { LoginRepository } from '../repositories/login.repository';
import { JwtPayload } from '../interfaces/jwt-payload.interface';
import { JwtService } from '@nestjs/jwt';
import { CreateUserParams } from '../interfaces/createUserParams.interface';
@Injectable()
export class AuthService {
  constructor(
    private readonly authRepo: AuthRepository,
    private readonly loginRepository: LoginRepository,
    private readonly jwtService: JwtService,
  ) {}
  async crearUsuario(dto: CreateUserDto) {
    const {
      email,
      id_rol,
      password,
      nombre,
      apellido,
      dni,
      telefono,
      direccion,
    } = dto;
    const hash = await bcrypt.hash(password, 10);
    const user: CreateUserParams = {
      email,
      password: hash,
      id_rol,
      nombre,
      apellido,
      dni,
      telefono,
      direccion,
    };
    const data = await this.authRepo.crearUsuario(user);
    return {
      mensaje: 'Success',
      condicion: true,
      data,
    };
  }
  async login(loginUserDto: LoginDto) {
    const { password, email } = loginUserDto;
    const user = await this.loginRepository.getUserByEmail(email);
    console.log({ user });
    if (!user) {
      throw new UnauthorizedException('Email o contraseña incorrectos');
    }
    if (!bcrypt.compareSync(password, user.password)) {
      throw new UnauthorizedException('Email o contraseña incorrectos');
    }
    const { password: pass, ...rest } = user;
    const data = {
      ...rest,
      token: this.getJwtToken({ email: user.email }),
    };
    console.log({ data });

    return {
      mensaje: 'Success',
      condicion: true,
      data,
    };
  }

  private getJwtToken(payload: JwtPayload) {
    const token = this.jwtService.sign(payload);
    return token;
  }
}
