const PWD_REGEX = /^[a-zA-Z0-9!@#$%^&*()_+{}[\]:;<>,.?~\\/-]{6,}$/;
const EMAIL_REGEX = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
const NAME_REGEX = /^[A-Za-zА-Яа-яЁё0-9\s-]{2,}$/;

type TValidator = { validator: (value: string) => boolean; message: string };

export const validators: Record<string, TValidator> = {
  name: {
    validator: (value): boolean => Boolean(value && NAME_REGEX.test(value.trim())),
    message: 'Укажите корректное имя.',
  },
  email: {
    validator: (value): boolean => EMAIL_REGEX.test(value.trim()),
    message: 'Укажите корректный email.',
  },
  password: {
    validator: (value): boolean => PWD_REGEX.test(value.trim()),
    message: 'Укажите пароль посложнее.',
  },
  token: {
    validator: (value): boolean => Boolean(value && value.trim().length > 0),
    message: 'Введите код из письма.',
  },
};
