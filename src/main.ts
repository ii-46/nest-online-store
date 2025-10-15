import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

import hbs from 'hbs';
import hbsUtils from 'hbs-utils';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useStaticAssets(join(__dirname, "..", "public"))
  app.setBaseViewsDir(join(__dirname, "..", "views"))
  app.setViewEngine('hbs')
  hbs.registerPartials(join(__dirname, "..", "views/layouts"))
  hbsUtils(hbs).registerWatchedPartials(join(__dirname, "..", "views/layouts"))
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
