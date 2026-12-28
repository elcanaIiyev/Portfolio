export type ApiErrorCode =
  | "INVALID_JSON"
  | "PAYLOAD_TOO_LARGE"
  | "VALIDATION_ERROR"
  | "RATE_LIMITED"
  | "EMAIL_NOT_CONFIGURED"
  | "DELIVERY_FAILED"
  | "INTERNAL_ERROR";

export type ApiResponse<T = undefined> =
  | {
      ok: true;
      message: string;
      data?: T;
    }
  | {
      ok: false;
      error: {
        code: ApiErrorCode;
        message: string;
        fieldErrors?: Record<string, string[]>;
      };
    };
