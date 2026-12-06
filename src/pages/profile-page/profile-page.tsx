import { Outlet } from 'react-router-dom';

import { ProfileMenu } from '@components/profile-menu/profile-menu.tsx';

import type * as React from 'react';

import styles from './profile-page.module.css';

export const ProfilePage = (): React.JSX.Element => {
  return (
    <section className={styles.wrapper}>
      <ProfileMenu className={`${styles.nav} mr-15`} />

      <div className={styles.main}>
        <Outlet />
      </div>
    </section>
  );
};
