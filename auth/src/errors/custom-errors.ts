export abstract class CustomError extends Error {
  abstract statusCode: number;
  constructor(message: string) {
    super(message); // 调用 Error 的 constructor
    Object.setPrototypeOf(this, CustomError.prototype);
  }

  abstract serializeErrors(): { message: string; field?: string }[];
}
