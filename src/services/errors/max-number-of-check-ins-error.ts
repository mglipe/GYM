export class MaxNumberCheckInsError extends Error {
  statusCode: number;
  constructor() {
    super("Max number of check-ins reached");
    this.statusCode = 400;
  }
}
