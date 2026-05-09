import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from '../services/auth.service';
import { CreateUserDto } from 'src/modules/auth/dto/createUser';
import { LoginDto } from 'src/modules/auth/dto/login.dto';
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('register')
  crearUsuario(@Body() dto: CreateUserDto) {
    console.log(dto);
    return this.authService.crearUsuario(dto);
  }
  @Post('login')
  loginUser(@Body() loginUserDto: LoginDto) {
    return this.authService.login(loginUserDto);
  }
}
