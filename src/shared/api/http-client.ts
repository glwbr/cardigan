import { env } from "@/shared/config/env";

export class ApiError extends Error {
  status: number;
  statusText: string;

  constructor(status: number, statusText: string, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.statusText = statusText;
  }
}

const NO_CONTENT_STATUSES = [204, 205, 304];

export const httpClient = async <T>(url: string, options: RequestInit): Promise<T> => {
  const response = await fetch(`${env.API_BASE_URL}${url}`, options);

  if (!response.ok) {
    let message = `${response.status} ${response.statusText}`;
    try {
      const body = await response.text();
      if (body) {
        const parsed = JSON.parse(body);
        message = parsed.message ?? parsed.error ?? message;
      }
    } catch {} // NOTE: body wasn't JSON or was empty — fall back to status text
    throw new ApiError(response.status, response.statusText, message);
  }

  const isNoContent = NO_CONTENT_STATUSES.includes(response.status) || !response.body;

  if (isNoContent) {
    return undefined as T;
  }

  return (await response.json()) as T;
};
