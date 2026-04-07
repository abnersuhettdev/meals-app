import MealList from '@/components/MealsList/MealList';
import { CATEGORIES, MEALS } from '@/data/dummy-data';
import React, { useLayoutEffect } from 'react';

function MealsOverviewScreen({
  route,
  navigation,
}: {
  route: any;
  navigation: any;
}) {
  const catId = route.params.categoryId;

  const displayedMeals = MEALS.filter((mealItem) => {
    return mealItem.categoryIds.indexOf(catId) >= 0;
  });

  useLayoutEffect(() => {
    const categoryTitle = CATEGORIES.find((cat) => cat.id === catId)?.title;

    navigation.setOptions({
      title: categoryTitle,
    });
  }, [catId, navigation]);

  return <MealList items={displayedMeals} />;
}

export default MealsOverviewScreen;
