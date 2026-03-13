import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '@navigation';
import { useAppDispatch, useAppSelector } from '@store';
import {
  fetchProductDetailsRequest,
  clearProductDetails,
} from '../../store/slices/product';
import { addToCart } from '../../store/slices/cart';
import {
  addToFavourites,
  removeFromFavourites,
} from '../../store/slices/favourite';

type Route = RouteProp<RootStackParamList, 'ProductDetails'>;

export const useProductDetails = () => {
  const route = useRoute<Route>();
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const { id } = route.params;

  const {
    data: product,
    isLoading,
    error,
  } = useAppSelector(s => s.product.details);
  const cartItems = useAppSelector(s => s.cart.items);
  const favouriteItems = useAppSelector(s => s.favourite.items);

  const [descExpanded, setDescExpanded] = useState(false);

  const isFavourite = favouriteItems.some(i => i.id === id);
  const isInCart = cartItems.some(i => i.product.id === id);

  useEffect(() => {
    dispatch(fetchProductDetailsRequest(id));
    return () => {
      dispatch(clearProductDetails());
    };
  }, [id]);

  const goBack = () => {
    navigation.goBack();
  };

  const toggleDescription = () => {
    setDescExpanded(prev => !prev);
  };

  const handleAddToCart = () => {
    if (!product || isInCart) return;

    if (product.stock <= 0) {
      Alert.alert('Out of Stock', 'This product is currently unavailable.');
      return;
    }

    dispatch(addToCart(product));
    Alert.alert('Added to Cart', `${product.title} added to your cart.`);
  };

  const handleToggleFavourite = () => {
    if (!product) return;
    if (isFavourite) {
      dispatch(removeFromFavourites(product.id));
    } else {
      dispatch(addToFavourites(product));
    }
  };

  return {
    product,
    isLoading,
    error,
    descExpanded,
    isFavourite,
    isInCart,
    goBack,
    toggleDescription,
    handleAddToCart,
    handleToggleFavourite,
  };
};
