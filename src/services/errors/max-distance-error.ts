export class MaxDistanceError extends Error {
  statusCode: number;
  constructor() {
    super("Max distance reached");
    this.statusCode = 400;
  }
}
