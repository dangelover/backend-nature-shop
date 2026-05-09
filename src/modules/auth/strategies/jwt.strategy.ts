import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload } from '../interfaces/jwt-payload.interface';
import { UserLogin } from '../interfaces/user.interface';
import { LoginRepository } from 'src/modules/auth/repositories/login.repository';
import { ConfigService } from '@nestjs/config';
import { Injectable, UnauthorizedException } from '@nestjs/common';
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly loginRepository: LoginRepository,
    configService: ConfigService,
  ) {
    super({
      secretOrKey: configService.get('JWT_SECRET'),
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    });
  }
  async validate(payload: JwtPayload): Promise<UserLogin> {
    const { email } = payload;
    const user = await this.loginRepository.getUserByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Token no valido');
    }
    return user;
  }
}
