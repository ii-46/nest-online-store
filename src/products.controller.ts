import { Get, Render, Controller, Param } from "@nestjs/common";

@Controller('/products')
export class ProductsController {
  static products = [
    {
      id: '1',
      name: 'TV',
      description: 'Best tv',
      image: 'game.png',
      price: '1000',
    },
    {
      id: '2',
      name: 'iPhone',
      description: 'Best iPhone',
      image: 'safe.png',
      price: '999',
    },
    {
      id: '3',
      name: 'Chromecast',
      description: 'Best Chromecast',
      image: 'submarine.png',
      price: '30',
    },
    {
      id: '4',
      name: 'Glasses',
      description: 'Best Glasses',
      image: 'game.png',
      price: '100',
    },
  ];

  @Get("/")
  @Render("products/index")
  index() {
    const viewData = {}
    viewData["title"] = "Product - Online Store"
    viewData["subtitle"] = "List of product"
    viewData["products"] = ProductsController.products
    return {
        viewData: viewData
    }
  }

  @Get("/:id")
  @Render("products/show")
  show(@Param() params) {
    const product = ProductsController.products[params.id - 1]
    const viewData = {
      title: product.name + " - Online Store",
      subtitle: product.name + " - Product Information",
      product: product
    }
    return {
      viewData
    }
  }
}
