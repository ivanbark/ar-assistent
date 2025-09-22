export default class FLV_Error extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'FLV_Error';
  }
}
