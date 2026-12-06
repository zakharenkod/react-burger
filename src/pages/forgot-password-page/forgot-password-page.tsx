import { Button, EmailInput } from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { FormError } from '@components/form-error/form-error.tsx';
import { FormWrapper } from '@components/form-wrapper/form-wrapper.tsx';
import { useFormWithValidation } from '@hooks/useFormWithValidation.ts';
import { api } from '@utils/api.ts';
import { PASSWORD_RESET_ALLOWED_KEY } from '@utils/constants.ts';
import { getServerErrorMessage } from '@utils/httpClient.ts';
import { validators } from '@utils/validators.ts';

import type { TForgotPasswordRequest } from '@utils/types.ts';
import type * as React from 'react';

import styles from './forgot-password.module.css';

const initialValues: TForgotPasswordRequest = {
  email: '',
};

export const ForgotPasswordPage = (): React.JSX.Element => {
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

      await api.forgotPassword(values);
      localStorage.setItem(PASSWORD_RESET_ALLOWED_KEY, 'true');
      await navigate('/reset-password', { replace: true });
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

  return (
    <FormWrapper title="Восстановление пароля" footer={footer}>
      <form
        className={styles.form}
        noValidate
        onSubmit={(event) => {
          void handleSubmit(event);
        }}
      >
        <EmailInput
          name="email"
          value={values.email}
          onChange={handleChange}
          placeholder="E-mail"
          errorText={!errors.email && values.email ? validators.email.message : ''}
        />

        {error && <FormError>{error}</FormError>}

        <Button htmlType="submit" extraClass="mt-6" disabled={!isValid || isLoading}>
          Восстановить
        </Button>
      </form>
    </FormWrapper>
  );
};
