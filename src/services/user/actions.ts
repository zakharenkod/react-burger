import { createAsyncThunk } from '@reduxjs/toolkit';

import { userSlice } from '@services/user/slice.ts';
import { api } from '@utils/api.ts';
import { getServerErrorMessage } from '@utils/httpClient.ts';
import { isTokenExists } from '@utils/token.ts';

import type { TLoginRequest, TRegisterRequest } from '@utils/types.ts';

const createUserAsyncThunk = createAsyncThunk.withTypes<{
  rejectValue: string;
}>();

export const login = createUserAsyncThunk(
  'user/login',
  async (formData: TLoginRequest, thunkApi) => {
    try {
      const response = await api.login(formData);
      return response.user;
    } catch (error) {
      return thunkApi.rejectWithValue(
        getServerErrorMessage(error, 'Не удалось выполнить вход.')
      );
    }
  }
);

export const register = createUserAsyncThunk(
  'user/register',
  async (formData: TRegisterRequest, thunkApi) => {
    try {
      const response = await api.register(formData);
      return response.user;
    } catch (error) {
      return thunkApi.rejectWithValue(
        getServerErrorMessage(error, 'Не удалось выполнить регистрацию.')
      );
    }
  }
);

export const getUser = createUserAsyncThunk('user/getUser', async (_, thunkApi) => {
  try {
    const response = await api.getUser();
    return response.user;
  } catch (error) {
    return thunkApi.rejectWithValue(
      getServerErrorMessage(error, 'Не удалось получить пользователя.')
    );
  }
});

export const updateUser = createUserAsyncThunk(
  'user/updateUser',
  async (formData: TRegisterRequest, thunkApi) => {
    try {
      const response = await api.updateUser(formData);
      return response.user;
    } catch (error) {
      return thunkApi.rejectWithValue(
        getServerErrorMessage(error, 'Не удалось обновить данные пользователя.')
      );
    }
  }
);

export const logout = createUserAsyncThunk('user/logout', async (_, thunkApi) => {
  try {
    await api.logout();
  } catch (error) {
    return thunkApi.rejectWithValue(
      getServerErrorMessage(error, 'Не удалось выйти из системы.')
    );
  }
});

export const checkAuth = createAsyncThunk('user/checkAuth', async (_, thunkApi) => {
  try {
    if (isTokenExists()) {
      const response = await api.getUser();
      thunkApi.dispatch(userSlice.actions.setUser(response.user));
    }
  } finally {
    thunkApi.dispatch(userSlice.actions.setIsAuthChecked(true));
  }
});
