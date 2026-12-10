import {
  BurgerIcon,
  ListIcon,
  Logo,
  ProfileIcon,
} from '@krgaa/react-developer-burger-ui-components';
import { Link, NavLink } from 'react-router-dom';

import styles from './app-header.module.css';

export const AppHeader = (): React.JSX.Element => {
  const getLinkClasses = (baseClasses: string, isActive: boolean): string => {
    const colorClass = isActive ? `${styles.link_active}` : '';
    const classes = [baseClasses, colorClass];

    return classes.filter((value) => Boolean(value)).join(' ');
  };
  const getLinkIconTye = (isActive: boolean): 'primary' | 'secondary' => {
    return isActive ? 'primary' : 'secondary';
  };

  return (
    <header className={styles.header}>
      <nav className={`${styles.menu} p-4`}>
        <div className={styles.menu_part_left}>
          <NavLink
            to="/"
            className={({ isActive }) => {
              return getLinkClasses(`${styles.link}`, isActive);
            }}
          >
            {({ isActive }) => (
              <>
                <BurgerIcon type={getLinkIconTye(isActive)} />
                <p className="text text_type_main-default ml-2">Конструктор</p>
              </>
            )}
          </NavLink>

          <NavLink
            to="/feed"
            className={({ isActive }) => {
              return getLinkClasses(`${styles.link} ml-10`, isActive);
            }}
          >
            {({ isActive }) => (
              <>
                <ListIcon type={getLinkIconTye(isActive)} />
                <p className="text text_type_main-default ml-2">Лента заказов</p>
              </>
            )}
          </NavLink>
        </div>

        <Link to="/" className={styles.logo}>
          <Logo />
        </Link>

        <NavLink
          to="/profile"
          className={({ isActive }) => {
            return getLinkClasses(
              `${styles.link} ${styles.link_position_last}`,
              isActive
            );
          }}
        >
          {({ isActive }) => (
            <>
              <ProfileIcon type={getLinkIconTye(isActive)} />
              <p className="text text_type_main-default ml-2">Личный кабинет</p>
            </>
          )}
        </NavLink>
      </nav>
    </header>
  );
};
