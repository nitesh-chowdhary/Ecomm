import { useEffect, useState } from 'react';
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

  const { product, isLoading, error } = useAppSelector(s => s.product.details);
  const cartItems = useAppSelector(s => s.cart.items);
  const favouriteItems = useAppSelector(s => s.favourite.items);

  const [isReadMore, setIsReadMore] = useState(false);

  const isFavourite = favouriteItems.some(i => i.id === id);
  const isInCart = cartItems.some(i => i.product.id === id);

  useEffect(() => {
    dispatch(fetchProductDetailsRequest(id));
    return () => {
      dispatch(clearProductDetails());
    };
  }, [id]);

  const goBack = () => navigation.goBack();

  const toggleReadMore = () => setIsReadMore(prev => !prev);

  const handleAddToCart = () => {
    if (!product || isInCart) return;
    dispatch(addToCart(product));
  };

  const handleToggleFavourite = () => {
    if (!product) return;
    isFavourite
      ? dispatch(removeFromFavourites(product.id))
      : dispatch(addToFavourites(product));
  };

  return {
    product,
    isLoading,
    error,
    isReadMore,
    isFavourite,
    isInCart,
    goBack,
    toggleReadMore,
    handleAddToCart,
    handleToggleFavourite,
  };
};
