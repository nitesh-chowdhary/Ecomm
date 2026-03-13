import { StyleSheet } from 'react-native';

export const layout = StyleSheet.create({
  flex1: { flex: 1 },

  row: { flexDirection: 'row' },
  col: { flexDirection: 'column' },

  center: { justifyContent: 'center', alignItems: 'center' },
  rowCenter: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  colCenter: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
