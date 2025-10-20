import validator from 'validator';
export class ProductValidator {
  static imageWhiteList: string[] = [
    'image/png',
    'image/jpeg',
    'image/jpg',
    'image/webp',
  ];
  static validate(body, file: Express.Multer.File, fieldList: string[]) {
    const errors: string[] = [];
    if (fieldList.includes('name') && validator.isEmpty(body.name)) {
      errors.push('Product name cannot be empty');
    }
    if (
      fieldList.includes('description') &&
      validator.isEmpty(body.description)
    ) {
      errors.push('Product description cannot be empty');
    }
    if (
      fieldList.includes('price') &&
      !validator.isInt(body.price, { min: 0 })
    ) {
      errors.push('Product price must be not negative');
    }
    if (fieldList.includes('imageCreate')) {
      if (file === undefined) {
        errors.push('You must upload a product image');
      } else if (!ProductValidator.imageWhiteList.includes(file.mimetype)) {
        errors.push('Invalid image format');
      }
    }
    if (fieldList.includes('imageUpdate')) {
      if (
        file !== undefined &&
        !ProductValidator.imageWhiteList.includes(file.mimetype)
      ) {
        errors.push('Invalid image format');
      }
    }
    return errors;
  }
}
