export class ApiResponse {
  static success(res, statusCode = 200, message = 'Request completed successfully', data = {}, meta = null) {
    return res.status(statusCode).json({
      success: true,
      message,
      data,
      meta,
    });
  }
}
