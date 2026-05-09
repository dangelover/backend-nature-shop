import { Module } from '@nestjs/common';
import { PostgresService } from './postgres.service';
@Module({
  providers: [PostgresService],
  //exportamos nuestro servicio de postgree
  exports: [PostgresService],
})
export class PostgresModule {}
