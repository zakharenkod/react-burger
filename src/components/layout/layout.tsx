import { AppHeader } from '@components/app-header/app-header.tsx';

import type { ReactNode } from 'react';

import styles from './layout.module.css';

type LayoutProps = {
  children: ReactNode;
};

export const Layout = ({ children }: LayoutProps): React.JSX.Element => (
  <>
    <AppHeader />

    <main className={`${styles.main} pl-5 pr-5`}>{children}</main>
  </>
);
