import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductModule } from './product/product.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './product/entities/product.entity';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: 5432,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [
        Product
      ],
      synchronize: true,
      //   extra: {
      //     // This will install extension on connection
      //     options: "-c search_path=public"
      // }
    }),
    TypeOrmModule.forFeature([
      Product
    ]),
    ProductModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
