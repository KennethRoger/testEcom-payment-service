function throwError(message: string, status: number, data: (string | null) = null) {
  return Object.assign(new Error(message), { statusCode: status, data });
}

export default throwError;