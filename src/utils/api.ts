import { httpClient, ServerError } from '@utils/httpClient.ts';

import type {
  TApiResponseSuccess,
  TApiResponseWithData,
  TAuthResponse,
  TForgotPasswordRequest,
  TIngredient,
  TLoginRequest,
  TLogoutResponse,
  TOrderRequest,
  TOrderResponse,
  TRefreshTokenResponse,
  TRegisterRequest,
  TResetPasswordRequest,
  TResetPasswordResponse,
  TUserResponse,
} from '@utils/types.ts';

const refreshToken = async (): Promise<TRefreshTokenResponse> => {
  const refreshData = await httpClient<TRefreshTokenResponse>('auth/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token: localStorage.getItem('refreshToken') }),
  });

  localStorage.setItem('accessToken', refreshData.accessToken);
  localStorage.setItem('refreshToken', refreshData.refreshToken);

  return refreshData;
};

const fetchWithRefresh = async <Response extends TApiResponseSuccess>(
  endpoint: string,
  options: RequestInit
): Promise<Response> => {
  try {
    return await httpClient<Response>(endpoint, options);
  } catch (error) {
    if (error instanceof ServerError && error.statusCode === 403) {
      const refreshData = await api.refreshToken();

      return httpClient<Response>(endpoint, {
        ...options,
        headers: {
          ...options.headers,
          Authorization: refreshData.accessToken,
        },
      });
    } else {
      throw error;
    }
  }
};

const login = async (data: TLoginRequest): Promise<TAuthResponse> => {
  const result = await httpClient<TAuthResponse>('auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (result.accessToken) {
    localStorage.setItem('accessToken', result.accessToken);
  }

  if (result.refreshToken) {
    localStorage.setItem('refreshToken', result.refreshToken);
  }

  return result;
};

const register = async (data: TRegisterRequest): Promise<TAuthResponse> => {
  const result = await httpClient<TAuthResponse>('auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (result.accessToken) {
    localStorage.setItem('accessToken', result.accessToken);
  }

  if (result.refreshToken) {
    localStorage.setItem('refreshToken', result.refreshToken);
  }

  return result;
};

const logout = async (): Promise<TLogoutResponse> => {
  const result = await httpClient<TLogoutResponse>('auth/logout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token: localStorage.getItem('refreshToken') }),
  });

  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');

  return result;
};

const forgotPassword = async (
  data: TForgotPasswordRequest
): Promise<TResetPasswordResponse> => {
  return await httpClient<TResetPasswordResponse>('password-reset', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
};

const resetPassword = async (
  data: TResetPasswordRequest
): Promise<TResetPasswordResponse> => {
  return await httpClient<TResetPasswordResponse>('password-reset/reset', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
};

const getUser = async (): Promise<TUserResponse> => {
  const token = localStorage.getItem('accessToken') ?? '';

  return await fetchWithRefresh<TUserResponse>('auth/user', {
    method: 'GET',
    headers: {
      Authorization: token,
    },
  });
};

const updateUser = async (data: TRegisterRequest): Promise<TUserResponse> => {
  const token = localStorage.getItem('accessToken') ?? '';

  return await fetchWithRefresh<TUserResponse>('auth/user', {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: token,
    },
    body: JSON.stringify(data),
  });
};

const getIngredients = async (): Promise<TIngredient[]> => {
  const result = await httpClient<TApiResponseWithData<TIngredient[]>>('ingredients');

  return result.data;
};

const createOrder = async (data: TOrderRequest): Promise<TOrderResponse> => {
  const token = localStorage.getItem('accessToken') ?? '';

  return await fetchWithRefresh<TOrderResponse>('orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: token,
    },
    body: JSON.stringify(data),
  });
};

export const api = {
  refreshToken,
  login,
  register,
  logout,
  forgotPassword,
  resetPassword,
  getUser,
  updateUser,
  getIngredients,
  createOrder,
};
