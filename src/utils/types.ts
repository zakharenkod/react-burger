export type TIngredient = {
  _id: string;
  name: string;
  type: TIngredientType;
  proteins: number;
  fat: number;
  carbohydrates: number;
  calories: number;
  price: number;
  image: string;
  image_large: string;
  image_mobile: string;
  __v: number;
};

export type TIngredientWithCustomId = TIngredient & {
  _customId: string;
};

export type TIngredientType = 'bun' | 'main' | 'sauce';

export type TApiResponseSuccess = {
  success: true;
};

export type TApiResponseError = {
  success: false;
  message: string;
};

export type TApiResponse = TApiResponseSuccess | TApiResponseError;

export type TApiResponseWithData<Data> = TApiResponseSuccess & {
  data: Data;
};

export type TOrderRequest = {
  ingredients: string[];
};

export type TOrderResponse = TApiResponseSuccess & {
  name: string;
  order: {
    number: number;
  };
};

export type TConstructorDragItem = {
  customId: string;
  originalIndex: number;
};

export type TConstructorDropResult = {
  movedWithinList: boolean;
};

export type TLoginRequest = {
  email: string;
  password: string;
};

export type TRegisterRequest = {
  email: string;
  password: string;
  name: string;
};

export type TUser = {
  email: string;
  name: string;
};

export type TAuthResponse = TApiResponseSuccess & {
  user: TUser;
  accessToken: string;
  refreshToken: string;
};

export type TRefreshTokenResponse = TApiResponseSuccess & {
  accessToken: string;
  refreshToken: string;
};

export type TLogoutResponse = TApiResponseSuccess & {
  message: string;
};

export type TUserResponse = TApiResponseSuccess & {
  user: TUser;
};

export type TForgotPasswordRequest = {
  email: string;
};

export type TResetPasswordRequest = {
  password: string;
  token: string;
};

export type TResetPasswordResponse = TApiResponseSuccess & {
  message: string;
};
