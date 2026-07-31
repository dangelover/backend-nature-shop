import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { HttpExceptionFilter } from './common/filters/http-exception.filters';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  //configuracion globar para usar los pipes
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      //rechazamos el body si llega campos extras desde el body, campos que no estan definidos en el DTO
      forbidNonWhitelisted: true,
    }),
  );
  app.useGlobalFilters(new HttpExceptionFilter());

  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');
}
bootstrap();
