import {
  Button,
  EmailInput,
  Input,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useSelector } from 'react-redux';

import { FormError } from '@components/form-error/form-error.tsx';
import { useFormWithValidation } from '@hooks/useFormWithValidation.ts';
import { useAppDispatch, useAppSelector } from '@hooks/useStore.ts';
import { updateUser } from '@services/user/actions.ts';
import { getUser, getUserError, getUserLoading } from '@services/user/slice.ts';
import { validators } from '@utils/validators.ts';

import type { TRegisterRequest } from '@utils/types.ts';
import type * as React from 'react';

import styles from './profil-main-page.module.css';

const initialValues: TRegisterRequest = {
  name: '',
  email: '',
  password: '',
};

export const ProfileMainPage = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(getUser);
  const isLoading = useSelector(getUserLoading);
  const error = useSelector(getUserError);

  const { values, handleChange, errors, resetValues } = useFormWithValidation({
    ...initialValues,
    ...user,
  });

  const isProfileValid =
    errors.name && errors.email && (values.password === '' || errors.password);

  const isDataChanged =
    values.name !== user?.name || values.email !== user?.email || values.password !== '';

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();

    if (!isProfileValid) {
      return;
    }

    const result = await dispatch(updateUser(values));

    if (updateUser.fulfilled.match(result)) {
      console.log(result);
      resetValues({
        ...result.payload,
        password: '',
      });
    }
  };

  const handleReset = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    resetValues({
      ...initialValues,
      ...user,
    });
  };

  return (
    <form
      noValidate
      className={styles.form}
      onReset={handleReset}
      onSubmit={(event) => {
        void handleSubmit(event);
      }}
    >
      <div>
        <Input
          icon="EditIcon"
          name="name"
          value={values.name}
          onChange={handleChange}
          placeholder="Имя"
          size="default"
          type="text"
          error={Boolean(values.name) && !errors.name && isDataChanged}
          errorText={
            !errors.name && values.name && isDataChanged ? validators.name.message : ''
          }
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

        {isDataChanged && (
          <footer className={`${styles.footer} mt-6`}>
            <Button htmlType="reset" type="secondary" disabled={isLoading}>
              Отменить
            </Button>

            <Button htmlType="submit" disabled={!isProfileValid || isLoading}>
              Сохранить
            </Button>
          </footer>
        )}
      </div>
    </form>
  );
};
