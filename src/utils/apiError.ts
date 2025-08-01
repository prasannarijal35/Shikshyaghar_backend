interface ApiErrorOptions {
  status?: number;
  message?: string;
  data?: any;
  errors?: any;
}

class ApiError extends Error {
  public status: number;
  public message: string;
  public data?: any;
  public errors?: any;

  constructor(options: ApiErrorOptions) {
    super(options.message);
    this.status = options.status || 500;
    this.message = options.message || "Something went wrong";
    this.data = options.data;
    this.errors = options.errors;

    Error.captureStackTrace(this, this.constructor);
  }
}

export default ApiError;
