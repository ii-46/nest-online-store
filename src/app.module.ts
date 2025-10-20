import { Global, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { ProductsController } from './products.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './models/product.entity';
import { ProductsService } from './models/product.service';
import { AdminModule } from './admin/admin.module';
import { UsersService } from './models/users.service';
import { AuthController } from './auth/auth.controller';
import { User } from './models/user.entity';
import { CartModule } from './cart/cart.module';

@Global()
@Module({
  imports: [
    TypeOrmModule.forRoot({
      database: "online_store",
      host:"localhost",
      port: 3306,
      username: "root",
      password:"",
      type: "mysql",
      entities: ["dist/**/*.entity{.ts,.js}"],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([Product, User]),
    AdminModule,

    CartModule
  ],
  controllers: [AppController, ProductsController, AuthController],
  providers: [ProductsService, UsersService],
  exports: [ProductsService, UsersService]
})
export class AppModule {}
