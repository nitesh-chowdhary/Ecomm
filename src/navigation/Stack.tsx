import React from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductDetails from '@screens/product-details';

import type { RootStackParamList } from './types';
import TabNavigator from './Tab';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={TabNavigator} />
      <Stack.Screen name="ProductDetails" component={ProductDetails} />
    </Stack.Navigator>
  );
}
