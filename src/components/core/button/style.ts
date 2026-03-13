import { StyleSheet } from 'react-native';

export type ButtonVariant = keyof typeof buttonVariant;
export type EdgeVariant = keyof typeof edgeVariant;

export const buttonVariant = StyleSheet.create({
  outlined: {
    width: '100%',
    height: 40,
    justifyContent: 'center',
    backgroundColor: 'transparent',
    borderWidth: 2,
  },
  contained: {
    width: '100%',
    height: 40,
    justifyContent: 'center',
  },
  elevated: {
    width: '100%',
    height: 40,
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  ghost: {
    width: '100%',
    height: 40,
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
});

export const edgeVariant = StyleSheet.create({
  sharp: {
    borderRadius: 0,
  },
  rounded: {
    borderRadius: 6,
  },
  capsule: {
    borderRadius: 50,
  },
});
