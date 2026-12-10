import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';

import { Layout } from '@components/layout/layout.tsx';
import { useAppDispatch, useAppSelector } from '@hooks/useStore.ts';
import { checkAuth } from '@services/user/actions.ts';
import { getIsAuthChecked } from '@services/user/slice.ts';

import type * as React from 'react';

import styles from './app.module.css';

export const App = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const isAuthChecked = useAppSelector(getIsAuthChecked);

  useEffect(() => {
    void dispatch(checkAuth());
  }, [dispatch]);

  if (!isAuthChecked) {
    return (
      <div className={styles.app}>
        <Preloader />
      </div>
    );
  }

  return (
    <div className={styles.app}>
      <Layout>
        <Outlet />
      </Layout>
    </div>
  );
};

export default App;
