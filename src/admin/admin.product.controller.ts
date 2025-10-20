import { Body, Controller, Delete, Get, Param, Post, Redirect, Render, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Product } from 'src/models/product.entity';
import { ProductsService } from 'src/models/product.service';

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
  @UseInterceptors(FileInterceptor('image', {dest: "./public/uploads"}))
  @Redirect('/admin/products') // This doesn't looks readable
  async store(@Body() body, @UploadedFile() file: Express.Multer.File) {
    const newProduct = new Product();
    newProduct.setName(body.name);
    newProduct.setDescription(body.description);
    newProduct.setPrice(body.price);
    newProduct.setImage(file.filename);
    await this.productsService.createOrUpdate(newProduct);
  }

  @Post("/:id") // use post for now, apparently i always use post method when delete somthing in php but never really question why not use delete method. I just find out that form tag in html support only get, and post method
  @Redirect('/admin/products')
  async remove(@Param('id') id: number): Promise<void> {
    return await this.productsService.remove(id)
  }
}
