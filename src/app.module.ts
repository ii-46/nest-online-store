import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { ProductsController } from './products.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
@Module({
  imports: [
    TypeOrmModule.forRoot({
      database: "mysql",
      host:"localhost",
      port: 3306,
      username: "root",
      password:"",
      type: "mysql",
      entities: ["dist/**/*.entity{.ts,.js}"],
      synchronize: true
    })
  ],
  controllers: [AppController, ProductsController],
  providers: [],
})
export class AppModule {}
