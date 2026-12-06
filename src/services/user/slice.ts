import {
  createSlice,
  isPending,
  isRejected,
  type PayloadAction,
} from '@reduxjs/toolkit';

import {
  getUser as getUserAction,
  login,
  logout,
  register,
  updateUser,
} from '@services/user/actions.ts';

import type { TUser } from '@utils/types.ts';

type TUserState = {
  user: TUser | null;
  isLoading: boolean;
  error: string | null;
  isAuthChecked: boolean;
};

const initialState: TUserState = {
  user: null,
  isLoading: false,
  error: null,
  isAuthChecked: false,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setIsAuthChecked: (state, action: PayloadAction<boolean>) => {
      state.isAuthChecked = action.payload;
    },
    setUser: (state, action: PayloadAction<TUser>) => {
      state.user = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(getUserAction.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(logout.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
        state.user = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addMatcher(
        isPending(login, logout, register, getUserAction, updateUser),
        (state) => {
          state.isLoading = true;
          state.error = null;
        }
      )
      .addMatcher(
        isRejected(login, logout, register, getUserAction, updateUser),
        (state, action) => {
          state.isLoading = false;
          state.error = action.payload ?? action.error.message ?? 'Произошла ошибка.';
        }
      );
  },
  selectors: {
    getUserLoading: (state) => state.isLoading,
    getUserError: (state) => state.error,
    getUser: (state) => state.user,
    getIsAuthChecked: (state) => state.isAuthChecked,
  },
});

export const { getUserLoading, getUserError, getUser, getIsAuthChecked } =
  userSlice.selectors;
