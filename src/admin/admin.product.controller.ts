import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Redirect,
  Render,
  Req,
  Res,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Product } from 'src/models/product.entity';
import { ProductsService } from 'src/models/product.service';
import { ProductValidator } from 'src/validators/product.validator';
import fs from 'fs';

@Controller('/admin/products')
export class AdminProductController {
  constructor(private readonly productsService: ProductsService) {}

  @Get('/')
  @Render('admin/products/index')
  async index() {
    const viewData = {};
    viewData['title'] = 'Admin Page - Admin - Online Store';
    viewData['products'] = await this.productsService.findAll();
    return {
      viewData: viewData,
    };
  }

  @Post('/store')
  @UseInterceptors(FileInterceptor('image', { dest: './public/uploads' }))
  @Redirect('/admin/products') // This doesn't looks readable
  async store(
    @Body() body,
    @UploadedFile() file: Express.Multer.File,
    @Req() request,
  ) {
    const toValidate: string[] = [
      'name',
      'description',
      'price',
      'imageCreate',
    ];
    const errors: string[] = ProductValidator.validate(body, file, toValidate);
    if (errors.length > 0) {
      if (file) {
        fs.unlinkSync(file.path);
      }
      request.session.flashErrors = errors;
      return;
    }
    const newProduct = new Product();
    newProduct.setName(body.name);
    newProduct.setDescription(body.description);
    newProduct.setPrice(body.price);
    newProduct.setImage(file.filename);
    await this.productsService.createOrUpdate(newProduct);
  }

  @Post('/:id') // use post for now, apparently i always use post method when delete somthing in php but never really question why not use delete method. I just find out that form tag in html support only get, and post method
  @Redirect('/admin/products')
  async remove(@Param('id') id: number): Promise<void> {
    return await this.productsService.remove(id);
  }
  @Get('/:id')
  @Render('admin/products/edit')
  async edit(@Param('id') id) {
    const viewData = {
      title: 'Admin Page - Edit Product - Online Store',
      product: await this.productsService.findOne(id),
    };
    return {
      viewData: viewData,
    };
  }
  @Post('/:id/update')
  @UseInterceptors(FileInterceptor('image', { dest: './public/uploads' })) // Auto save file
  // @Redirect('/admin/products')
  async update(
    @Body() body,
    @UploadedFile() file: Express.Multer.File,
    @Param('id') id: number,
    @Req() request,
    @Res() response,
  ) {
    const toValidate: string[] = [
      'name',
      'description',
      'price',
      'imageUpdate',
    ];
    const errors: string[] = ProductValidator.validate(body, file, toValidate);
    if (errors.length > 0) {
      if (file) {
        fs.unlinkSync(file.path);
      }
      request.session.flashErrors = errors;
      return response.redirect('/admin/products/' + id);
    }

    const product = await this.productsService.findOne(id);
    if (!product) {
      return response.redirect('/admin/products/');
    }
    product.setName(body.name);
    product.setDescription(body.description);
    product.setPrice(body.price);
    if (file) {
      product.setImage(file.filename);
    }
    await this.productsService.createOrUpdate(product);
    return response.redirect('/admin/products/');
  }
}
