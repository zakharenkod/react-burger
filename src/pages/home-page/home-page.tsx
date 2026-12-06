import { Button, Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useEffect } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

import { BurgerConstructor } from '@components/burger-constructor/burger-constructor.tsx';
import { BurgerIngredients } from '@components/burger-ingredients/burger-ingredients.tsx';
import { useAppDispatch, useAppSelector } from '@hooks/useStore.ts';
import { loadIngredients } from '@services/ingredients/actions.ts';
import {
  getIngredients,
  getIngredientsError,
  getIngredientsLoading,
} from '@services/ingredients/slice.ts';

import type * as React from 'react';

import styles from './home-page.module.css';

export const HomePage = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(getIngredientsLoading);
  const error = useAppSelector(getIngredientsError);
  const ingredients = useAppSelector(getIngredients);

  useEffect(() => {
    void dispatch(loadIngredients());
  }, []);

  return (
    <>
      <h1 className="text text_type_main-large mt-10 mb-5">Соберите бургер</h1>

      <section className={`${styles.wrapper}`}>
        {error ? (
          <div className={styles.error}>
            <h2 className="text text_type_main-medium mb-10">Что-то пошло не так</h2>

            <Button
              htmlType="button"
              size="large"
              type="primary"
              onClick={() => {
                void dispatch(loadIngredients());
              }}
            >
              Повторить
            </Button>
          </div>
        ) : (
          <DndProvider backend={HTML5Backend}>
            <>
              {isLoading ? (
                <Preloader />
              ) : (
                ingredients !== null && (
                  <>
                    <BurgerIngredients />
                    <BurgerConstructor />
                  </>
                )
              )}
            </>
          </DndProvider>
        )}
      </section>
    </>
  );
};
