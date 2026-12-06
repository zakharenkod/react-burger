import {
  Button,
  Input,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';

import { FormError } from '@components/form-error/form-error.tsx';
import { FormWrapper } from '@components/form-wrapper/form-wrapper.tsx';
import { useFormWithValidation } from '@hooks/useFormWithValidation.ts';
import { api } from '@utils/api.ts';
import { PASSWORD_RESET_ALLOWED_KEY } from '@utils/constants.ts';
import { getServerErrorMessage } from '@utils/httpClient.ts';
import { validators } from '@utils/validators.ts';

import type { TResetPasswordRequest } from '@utils/types.ts';
import type * as React from 'react';

import styles from './reset-password.module.css';

const initialValues: TResetPasswordRequest = {
  password: '',
  token: '',
};

export const ResetPasswordPage = (): React.JSX.Element => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { values, handleChange, errors, isValid } = useFormWithValidation(initialValues);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();

    if (!isValid) {
      return;
    }

    try {
      setError(null);
      setIsLoading(true);

      await api.resetPassword(values);
      localStorage.removeItem(PASSWORD_RESET_ALLOWED_KEY);
      await navigate('/login', { replace: true });
    } catch (error) {
      setError(getServerErrorMessage(error, 'Не удалось выполнить запрос.'));
    } finally {
      setIsLoading(false);
    }
  };

  const footer = (
    <div className="text text_type_main-default text_color_inactive">
      Вспомнили пароль? <Link to="/login">Войти</Link>
    </div>
  );

  if (localStorage.getItem(PASSWORD_RESET_ALLOWED_KEY) !== 'true') {
    return <Navigate to="/forgot-password" replace />;
  }

  return (
    <FormWrapper title="Восстановление пароля" footer={footer}>
      <form
        noValidate
        className={styles.form}
        onSubmit={(event) => {
          void handleSubmit(event);
        }}
      >
        <PasswordInput
          icon="ShowIcon"
          name="password"
          onChange={handleChange}
          value={values.password}
          placeholder="Введите новый пароль"
          errorText={
            !errors.password && values.password ? validators.password.message : ''
          }
        />

        <Input
          name="token"
          value={values.token}
          onChange={handleChange}
          placeholder="Введите код из письма"
          size="default"
          type="text"
          extraClass="mt-6"
          error={Boolean(values.token) && !errors.token}
          errorText={!errors.token && values.token ? validators.token.message : ''}
        />

        {error && <FormError>{error}</FormError>}

        <Button htmlType="submit" extraClass="mt-6" disabled={!isValid || isLoading}>
          Сохранить
        </Button>
      </form>
    </FormWrapper>
  );
};
