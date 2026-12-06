import { NavLink } from 'react-router-dom';

import { useAppDispatch } from '@hooks/useStore.ts';
import { logout } from '@services/user/actions.ts';

import type * as React from 'react';

import styles from './profile-menu.module.css';

type ProfileMenuProps = {
  className?: string;
};

export const ProfileMenu = ({ className }: ProfileMenuProps): React.JSX.Element => {
  const dispatch = useAppDispatch();

  const getLinkClasses = (baseClasses: string, isActive: boolean): string => {
    const colorClass = isActive ? `${styles.link_active}` : 'text_color_inactive';
    const classes = [baseClasses, colorClass];

    return classes.filter((value) => Boolean(value)).join(' ');
  };

  const logoutHandler = (event: React.MouseEvent): void => {
    event.preventDefault();

    void dispatch(logout());
  };

  return (
    <nav className={className}>
      <ul className={styles.list}>
        <li>
          <NavLink
            to="/profile"
            end
            className={({ isActive }) => {
              return getLinkClasses(
                `${styles.link} text text_type_main-medium pt-4 pb-4`,
                isActive
              );
            }}
          >
            Профиль
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/profile/orders"
            end
            className={({ isActive }) => {
              return getLinkClasses(
                `${styles.link} text text_type_main-medium pt-4 pb-4`,
                isActive
              );
            }}
          >
            История заказов
          </NavLink>
        </li>
        <li>
          <a
            className={`${styles.link} text text_type_main-medium text_color_inactive pt-4 pb-4`}
            onClick={logoutHandler}
          >
            Выход
          </a>
        </li>
      </ul>

      <p
        className={`${styles.text} text text_type_main-default text_color_inactive mt-20`}
      >
        В этом разделе вы можете изменить свои персональные данные
      </p>
    </nav>
  );
};
