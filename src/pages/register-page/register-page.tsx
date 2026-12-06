import {
  Button,
  EmailInput,
  Input,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import { FormError } from '@components/form-error/form-error.tsx';
import { FormWrapper } from '@components/form-wrapper/form-wrapper.tsx';
import { useFormWithValidation } from '@hooks/useFormWithValidation.ts';
import { useAppDispatch } from '@hooks/useStore.ts';
import { register } from '@services/user/actions.ts';
import { getUserError, getUserLoading } from '@services/user/slice.ts';
import { validators } from '@utils/validators.ts';

import type { TRegisterRequest } from '@utils/types.ts';
import type * as React from 'react';

import styles from './register-page.module.css';

const initialValues: TRegisterRequest = {
  name: '',
  email: '',
  password: '',
};

export const RegisterPage = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const isLoading = useSelector(getUserLoading);
  const error = useSelector(getUserError);

  const { values, handleChange, errors, isValid } = useFormWithValidation(initialValues);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    if (!isValid) {
      return;
    }

    void dispatch(register(values));
  };

  return (
    <FormWrapper
      title="Регистрация"
      footer={
        <>
          <div className="text text_type_main-default text_color_inactive">
            Уже зарегистрированы? <Link to="/login">Войти</Link>
          </div>
        </>
      }
    >
      <form noValidate className={styles.form} onSubmit={handleSubmit}>
        <Input
          name="name"
          value={values.name}
          onChange={handleChange}
          placeholder="Имя"
          size="default"
          type="text"
          error={Boolean(values.name) && !errors.name}
          errorText={!errors.name && values.name ? validators.name.message : ''}
        />

        <EmailInput
          name="email"
          value={values.email}
          onChange={handleChange}
          placeholder="E-mail"
          extraClass="mt-6"
          errorText={!errors.email && values.email ? validators.email.message : ''}
        />

        <PasswordInput
          icon="ShowIcon"
          name="password"
          value={values.password}
          onChange={handleChange}
          extraClass="mt-6"
          errorText={
            !errors.password && values.password ? validators.password.message : ''
          }
        />

        {error && <FormError>{error}</FormError>}

        <Button htmlType="submit" extraClass="mt-6" disabled={!isValid || isLoading}>
          Зарегистрироваться
        </Button>
      </form>
    </FormWrapper>
  );
};
