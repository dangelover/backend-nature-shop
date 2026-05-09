import { AuthService } from './services/auth.service';
import { Module } from '@nestjs/common';
import { AuthRepository } from './repositories/auth.repository';
import { PostgresService } from 'src/database/postgres.service';
import { PostgresModule } from 'src/database/postgres.module';
import { LoginRepository } from './repositories/login.repository';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './strategies/jwt.strategy';
import { AuthController } from './controllers/auth.controller';
@Module({
  //vamos a importar el modulo de la conexion a postgress
  imports: [
    ConfigModule,
    PostgresModule,
    PassportModule.register({
      defaultStrategy: 'jwt',
    }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        //console.log('JWT Secret', configService.get('JWT_SECRET'));
        return {
          secret: configService.get('JWT_SECRET'),
          signOptions: {
            expiresIn: '1h',
          },
        };
      },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthRepository, LoginRepository, JwtStrategy],
  exports: [JwtStrategy, PassportModule, JwtModule],
})
export class AuthModule {}
