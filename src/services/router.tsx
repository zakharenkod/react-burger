import { createBrowserRouter } from 'react-router-dom';

import { App } from '@components/app/app';
import { HomePage } from '@pages/home-page/home-page';
import { NotFoundPage } from '@pages/not-found-page/not-found-page.tsx';
import { ProtectedRoute } from '@pages/protected-route/protected-route.tsx';

import type { ComponentType } from 'react';

export const router = createBrowserRouter([
  {
    Component: App,
    children: [
      {
        path: '/',
        Component: HomePage,
      },
      {
        path: '/ingredients/:id',
        Component: HomePage,
      },
      {
        path: '/feed',
        lazy: {
          Component: async (): Promise<ComponentType> =>
            (await import('@pages/feed-page/feed-page')).FeedPage,
        },
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: '/profile',
            lazy: {
              Component: async (): Promise<ComponentType> =>
                (await import('@pages/profile-page/profile-page')).ProfilePage,
            },
            children: [
              {
                path: '',
                lazy: {
                  Component: async (): Promise<ComponentType> =>
                    (await import('@pages/profile-main-page/profile-main-page'))
                      .ProfileMainPage,
                },
              },
              {
                path: 'orders',
                lazy: {
                  Component: async (): Promise<ComponentType> =>
                    (await import('@pages/profile-orders-page/profile-orders-page'))
                      .ProfileOrdersPage,
                },
              },
            ],
          },
        ],
      },
      {
        element: <ProtectedRoute onlyUnAuth />,
        children: [
          {
            path: '/register',
            lazy: {
              Component: async (): Promise<ComponentType> =>
                (await import('@pages/register-page/register-page')).RegisterPage,
            },
          },
          {
            path: '/login',
            lazy: {
              Component: async (): Promise<ComponentType> =>
                (await import('@pages/login-page/login-page')).LoginPage,
            },
          },
          {
            path: '/forgot-password',
            lazy: {
              Component: async (): Promise<ComponentType> =>
                (await import('@pages/forgot-password-page/forgot-password-page'))
                  .ForgotPasswordPage,
            },
          },
          {
            path: '/reset-password',
            lazy: {
              Component: async (): Promise<ComponentType> =>
                (await import('@pages/reset-password-page/reset-password-page'))
                  .ResetPasswordPage,
            },
          },
        ],
      },
      {
        path: '/404',
        Component: NotFoundPage,
      },
      {
        path: '*',
        Component: NotFoundPage,
      },
    ],
  },
]);
