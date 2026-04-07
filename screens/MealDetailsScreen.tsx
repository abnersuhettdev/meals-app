import IconButton from '@/components/IconButton';
import List from '@/components/MealDetail/List';
import Subtitle from '@/components/MealDetail/Subtitle';
import MealDetails from '@/components/MealDetails';
import { MEALS } from '@/data/dummy-data';
import { addFavorite, removeFavorite } from '@/store/redux/favorites';
import React, { useCallback, useLayoutEffect } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

interface RootState {
  favoriteMeals: {
    ids: string[];
  };
}

function MealDetailsScreen({ route, navigation }: any) {
  const favoriteMealIds = useSelector(
    (state: RootState) => state.favoriteMeals.ids
  );

  const dispatch = useDispatch();
  const mealId: string = route.params.mealId;

  const selectedMeal = MEALS.find((meal) => meal.id === mealId);
  const mealIsFavorite = favoriteMealIds.includes(mealId);

  const changeFavoriteStatusHandler = useCallback(() => {
    if (mealIsFavorite) {
      dispatch(removeFavorite({ id: mealId }));
    } else {
      dispatch(addFavorite({ id: mealId }));
    }
  }, [dispatch, mealIsFavorite, mealId]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <IconButton
          onPress={changeFavoriteStatusHandler}
          icon={mealIsFavorite ? 'star' : 'star-outline'}
          color="white"
        />
      ),
    });
  }, [navigation, changeFavoriteStatusHandler, mealIsFavorite]);

  return (
    <ScrollView style={styles.rootContainer}>
      <Image source={{ uri: selectedMeal?.imageUrl }} style={styles.image} />
      <Text style={styles.title}>{selectedMeal?.title}</Text>
      <MealDetails
        affordability={selectedMeal?.affordability}
        complexity={selectedMeal?.complexity}
        duration={selectedMeal?.duration}
        style={{ color: 'white' }}
        textStyle={{ color: 'white' }}
      />
      <View style={styles.listOuterContainer}>
        <View style={styles.listContainer}>
          <Subtitle subtitle="Ingredients" />
          <List data={selectedMeal?.ingredients} />
          <Subtitle subtitle="Steps" />
          <List data={selectedMeal?.steps} />
        </View>
      </View>
    </ScrollView>
  );
}

export default MealDetailsScreen;

const styles = StyleSheet.create({
  rootContainer: { marginBottom: 30 },
  image: { width: '100%', height: 350 },
  title: {
    fontWeight: 'bold',
    fontSize: 24,
    margin: 8,
    textAlign: 'center',
    color: 'white',
  },
  listOuterContainer: { alignItems: 'center' },
  listContainer: { width: '80%' },
});
