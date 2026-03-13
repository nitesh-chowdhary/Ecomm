import type { NavigatorScreenParams } from '@react-navigation/native';

export type TabParamList = {
  Product: undefined;
  Favourite: undefined;
  Cart: undefined;
};

export type RootStackParamList = {
  Home: NavigatorScreenParams<TabParamList>;
  ProductDetails: { id: number };
};
