import { Tab } from '@krgaa/react-developer-burger-ui-components';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { BurgerIngredientsSection } from '@components/burger-ingredients-section/burger-ingredients-section.tsx';
import { IngredientDetails } from '@components/ingredient-details/ingredient-details.tsx';
import { Modal } from '@components/modal/modal.tsx';
import { useAppDispatch, useAppSelector } from '@hooks/useStore.ts';
import {
  clearIngredientInfo,
  getSelectedIngredient,
  setIngredientInfo,
} from '@services/ingredient-info/slice.ts';
import { getIngredients } from '@services/ingredients/slice.ts';

import type { TIngredient, TIngredientType } from '@utils/types';

import styles from './burger-ingredients.module.css';

const ingredientTypes: Record<TIngredientType, string> = {
  bun: 'Булки',
  main: 'Начинки',
  sauce: 'Соусы',
} as const;

const sectionOrder: TIngredientType[] = ['bun', 'main', 'sauce'];

export const BurgerIngredients = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const ingredients = useAppSelector(getIngredients);
  const ingredientInfo = useAppSelector(getSelectedIngredient);

  const scrollContainerRef = useRef<HTMLUListElement>(null);
  const headingRefs = useRef(new Map<TIngredientType, HTMLHeadingElement>());
  const [activeType, setActiveType] = useState<TIngredientType>('bun');

  const sectionsMap = ingredients.reduce<Map<TIngredientType, TIngredient[]>>(
    (acc, ingredient) => {
      const { type } = ingredient;

      if (!acc.has(type)) {
        acc.set(type, [ingredient]);

        return acc;
      }

      const sectionIngredients = acc.get(type);

      if (sectionIngredients) {
        acc.set(type, [...sectionIngredients, ingredient]);
      }

      return acc;
    },
    new Map()
  );

  const handleScroll = useCallback(() => {
    const scrollContainer = scrollContainerRef.current;

    if (!scrollContainer) return;

    const containerTop = scrollContainer.getBoundingClientRect().top;
    let closestType: TIngredientType | null = null;
    let closestDistance = Infinity;

    sectionOrder.forEach((type) => {
      const heading = headingRefs.current.get(type);

      if (!heading) return;

      const distance = Math.abs(heading.getBoundingClientRect().top - containerTop);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestType = type;
      }
    });

    if (closestType !== null) setActiveType(closestType);
  }, []);

  useEffect(() => {
    handleScroll();
  }, [handleScroll, ingredients]);

  const handleTabClick = (type: TIngredientType): void => {
    const scrollContainer = scrollContainerRef.current;
    const heading = headingRefs.current.get(type);

    if (!scrollContainer || !heading) return;

    const top =
      scrollContainer.scrollTop +
      heading.getBoundingClientRect().top -
      scrollContainer.getBoundingClientRect().top;

    scrollContainer.scrollTo({
      top,
      behavior: 'smooth',
    });
  };

  const { id } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    const hasIngredients = ingredients.length > 0;
    const currentIngredient = ingredients.find((ingredient) => ingredient._id === id);

    if (id && hasIngredients && !currentIngredient) {
      void navigate('/404', { replace: true });
    } else if (id && currentIngredient) {
      dispatch(setIngredientInfo(currentIngredient));
    } else if (!id) {
      dispatch(clearIngredientInfo());
    }
  }, [id, ingredients, dispatch]);

  return (
    <section className={styles.burger_ingredients}>
      <nav>
        <ul className={styles.menu}>
          {sectionOrder.map((type) => (
            <Tab
              key={type}
              value={type}
              active={activeType === type}
              onClick={() => {
                handleTabClick(type);
              }}
            >
              {ingredientTypes[type]}
            </Tab>
          ))}
        </ul>
      </nav>

      <ul
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className={`${styles.list} mt-10 custom-scroll`}
      >
        {[...sectionsMap].map(([type, sectionIngredients]) => {
          return (
            <li key={type}>
              <BurgerIngredientsSection
                name={ingredientTypes[type]}
                ingredients={sectionIngredients}
                headingRef={(element) => {
                  if (element) {
                    headingRefs.current.set(type, element);
                  }

                  return () => {
                    headingRefs.current.delete(type);
                  };
                }}
              />
            </li>
          );
        })}
      </ul>

      {ingredientInfo && ingredientInfo._id === id && (
        <Modal title="Детали ингредиента" onClose={() => void navigate('/')}>
          <IngredientDetails data={ingredientInfo} />
        </Modal>
      )}
    </section>
  );
};
