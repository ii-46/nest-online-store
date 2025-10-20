import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { AdminProductController } from './admin.product.controller';

@Module({
    controllers: [AdminController, AdminProductController],
    providers: [],
})
export class AdminModule {};