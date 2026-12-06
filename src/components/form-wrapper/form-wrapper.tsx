import type { ReactNode } from 'react';

import styles from './form-wrapper.module.css';

type FormWrapperProps = {
  title: string;
  children: ReactNode;
  footer?: React.ReactNode;
};

export const FormWrapper = ({
  title,
  children,
  footer,
}: FormWrapperProps): React.JSX.Element => (
  <section className={`${styles.wrapper} pb-10`}>
    <header>
      <h1 className="text text_type_main-medium mb-6">{title}</h1>
    </header>

    {children}

    {footer && <footer className={`${styles.footer} mt-20`}>{footer}</footer>}
  </section>
);
