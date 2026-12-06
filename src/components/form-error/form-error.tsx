import type { ReactNode } from 'react';

import styles from './form-error.module.css';

type FormErrorProps = {
  children: ReactNode;
};

export const FormError = ({ children }: FormErrorProps): React.JSX.Element => (
  <p className={`${styles.error} text_type_main-default mt-4 mb-4`}>{children}</p>
);
