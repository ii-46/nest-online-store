import { Get, Render, Controller, Param,  Res } from "@nestjs/common";
import { ProductsService } from "./models/product.service";
import type { Response } from "express";

@Controller('/products')
export class ProductsController {
  constructor(private readonly productService: ProductsService) {}

  @Get("/")
  @Render("products/index")
  async index() {
    const viewData = {}
    viewData["title"] = "Product - Online Store"
    viewData["subtitle"] = "List of product"
    viewData["products"] =await this.productService.findAll()
    return {
        viewData: viewData
    }
  }

  @Get("/:id")
  async show(@Param() params, @Res() response: Response) {
    const product = await this.productService.findOne(params.id)
    if(product == null) {
      return response.redirect("/products")
    }
    const viewData = {
      title: product.getName() + " - Online Store",
      subtitle: product.getName() + " - Product Information",
      product: product
    }
    return response.render("products/show", {viewData})
  }
}
