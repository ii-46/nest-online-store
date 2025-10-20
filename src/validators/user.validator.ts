import validator from 'validator';
export class UserValidator {
  static validate(body, fieldList: string[]) {
    const errors: string[] = [];
    if (fieldList.includes('name') && validator.isEmpty(body.name)) {
      errors.push('Name cannot be empty');
    }
    if (fieldList.includes('email') && !validator.isEmail(body.email)) {
      errors.push('Invalid Email format');
    }
    if (fieldList.includes('password') && validator.isEmpty(body.password)) {
      errors.push('Password cannot be empty');
    }
    return errors;
  }
}
