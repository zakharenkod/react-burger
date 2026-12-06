import { API_URL } from '@utils/constants.ts';

import type { TApiResponseError, TApiResponseSuccess } from '@utils/types.ts';

export class ServerError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);

    this.name = 'ServerError';
    this.statusCode = statusCode;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export const getServerErrorMessage = (
  error: unknown,
  fallbackMessage: string
): string =>
  error instanceof ServerError && error.message ? error.message : fallbackMessage;

export const httpClient = async <Response extends TApiResponseSuccess>(
  url: string,
  options?: RequestInit
): Promise<Response> => {
  const response = await fetch(`${API_URL}${url}`, options);

  let result: Response | TApiResponseError;

  try {
    result = (await response.json()) as Response | TApiResponseError;
  } catch (error) {
    if (!response.ok) {
      throw new ServerError('', response.status);
    }

    throw error;
  }

  if (!response.ok || !result.success) {
    const message = !result.success ? result.message || '' : '';

    throw new ServerError(message, response.status);
  }

  return result;
};
