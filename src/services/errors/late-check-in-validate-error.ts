export class LateCheckInValidateError extends Error {
  statusCode: number;
  constructor() {
    super("Time out for check-in");
    this.statusCode = 400;
  }
}
