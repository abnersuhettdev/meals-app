import { Ionicons } from '@expo/vector-icons';
import { createDrawerNavigator } from '@react-navigation/drawer';
import {
  NavigationContainer,
  NavigationIndependentTree,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { StatusBar } from 'react-native';

import CategoriesScreen from '@/screens/CategoriesScreen';
import FavoritesScreen from '@/screens/FavoritesScreen';
import MealDetailsScreen from '@/screens/MealDetailsScreen';
import MealsOverviewScreen from '@/screens/MealsOverviewScreen';
import { store } from '@/store/redux/store';
import { Provider } from 'react-redux';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#4b0808' },
        headerTitleStyle: { color: 'white' },
        headerTintColor: 'white',
        headerStatusBarHeight: 0,
        sceneStyle: { backgroundColor: '#ff9900cf' },
        drawerContentStyle: { backgroundColor: '#4b0808' },
        drawerInactiveTintColor: 'white',
        drawerActiveTintColor: '#4b0808',
        drawerActiveBackgroundColor: '#ff9900cf',
      }}
    >
      <Drawer.Screen
        name="Categories"
        component={CategoriesScreen}
        options={{
          title: 'All Categories',
          drawerIcon: ({ color, size }) => (
            <Ionicons color={color} size={size} name="list" />
          ),
        }}
      />
      <Drawer.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{
          title: 'Favorites',
          drawerIcon: ({ color, size }) => (
            <Ionicons color={color} size={size} name="star" />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

function App() {
  return (
    <>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#4b0808"
        translucent={true}
      />
      <Provider store={store}>
        <NavigationIndependentTree>
          <NavigationContainer>
            <Stack.Navigator
              screenOptions={{
                headerStyle: { backgroundColor: '#4b0808' },
                headerTitleStyle: { color: 'white' },
                headerTintColor: 'white',
                contentStyle: { backgroundColor: '#ff9900cf' },
              }}
            >
              <Stack.Screen
                name="Drawer"
                component={DrawerNavigator}
                options={{ headerShown: false }}
              />
              <Stack.Screen
                name="MealsOverview"
                component={MealsOverviewScreen}
              />
              <Stack.Screen
                name="MealDetails"
                component={MealDetailsScreen}
                options={{ title: 'About the meal' }}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </NavigationIndependentTree>
      </Provider>
    </>
  );
}

export default App;
