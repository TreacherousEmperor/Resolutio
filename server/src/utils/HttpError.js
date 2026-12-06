// Chyba se stavovým kódem a strojově čitelným kódem pro frontend.
class HttpError extends Error {
  constructor(status, code, message, extra = {}) {
    super(message);
    this.status = status;
    this.code = code;
    Object.assign(this, extra);
  }
}

module.exports = HttpError;
