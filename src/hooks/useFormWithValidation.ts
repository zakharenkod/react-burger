import { useState } from 'react';

import { validators } from '@utils/validators.ts';

type TFormWithValidation<Values extends Record<string, string>> = {
  values: Values;
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  errors: Record<keyof Values, boolean>;
  isValid: boolean;
  resetValues: (nextValues: Values) => void;
};

const initErrors = <Values extends Record<string, string>>(
  formValues: Values
): Record<keyof Values, boolean> => {
  const errors = {} as Record<keyof Values, boolean>;

  for (const fieldName in formValues) {
    errors[fieldName] = false;
  }

  return errors;
};

const validateForm = <Values extends Record<string, string>>(
  formValues: Values
): Record<keyof Values, boolean> => {
  const nextErrors = {} as Record<keyof Values, boolean>;

  for (const fieldName in formValues) {
    const fieldValue = formValues[fieldName];
    const normalizedValue =
      typeof fieldValue === 'string' ? fieldValue.trim() : fieldValue;
    const isEmptyValue = normalizedValue === '' || normalizedValue === undefined;
    const isFieldValid = isEmptyValue
      ? false
      : (validators[fieldName]?.validator(normalizedValue) ?? true);

    nextErrors[fieldName] = isFieldValid;
  }

  return nextErrors;
};

export const useFormWithValidation = <Values extends Record<string, string>>(
  initialValues: Values
): TFormWithValidation<Values> => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState(initErrors(initialValues));
  const [isValid, setIsValid] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const input = event.target;
    const value = input.value;
    const name = input.name;

    const newValues = {
      ...values,
      [name]: value,
    };

    setValues(newValues);

    const newErrors = validateForm(newValues);

    setErrors(newErrors);

    const allFieldsValid = Object.values(newErrors).every(Boolean);
    setIsValid(allFieldsValid);
  };

  const resetValues = (nextValues: Values): void => {
    const nextErrors = validateForm(nextValues);

    setValues(nextValues);
    setErrors(nextErrors);
    setIsValid(Object.values(nextErrors).every(Boolean));
  };

  return { values, handleChange, errors, isValid, resetValues };
};
