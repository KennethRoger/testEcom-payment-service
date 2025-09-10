function throwError(message, status, data = null) {
  return Object.assign(new Error(message), { statusCode: status, data });
}

module.exports = throwError;