import { CustomError } from "./custom-errors";

export class DatabaseConnectionError extends CustomError {
  statusCode = 500;
  reason = "Error connecting to database";
  constructor() {
    super("error connection to DB"); //  调用 CustomError 的 constructor, 传递 error message
    Object.setPrototypeOf(this, DatabaseConnectionError.prototype);
  }
  //return commen error structure
  serializeErrors() {
    return [{ message: this.reason }];
  }
}
