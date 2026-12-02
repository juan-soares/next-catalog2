export type ServiceResponse<T> =
  | { ok: true; data: T }
  | { ok: false; message: string };
