import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PostgresModule } from 'src/database/postgres.module';
import { ProductController } from './controllers/products.controller';
import { ProductService } from './services/products.service';
import { ProductRepository } from './repositories/products.repository';

@Module({
  imports: [ConfigModule, PostgresModule],
  controllers: [ProductController],
  providers: [ProductService, ProductRepository],
})
export class ProductsModule {}
