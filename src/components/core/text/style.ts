import { StyleSheet } from 'react-native';
import { FONTS } from '@constants';

export type TextVarint = keyof typeof textVariant;

const lh = (size: number) => Math.round(size * 1.4);

const create = (fontFamily: string, size: number, letterSpacing = 0) => ({
  fontFamily,
  fontSize: size,
  lineHeight: lh(size),
  ...(letterSpacing !== 0 && { letterSpacing }),
});

export const textVariant = StyleSheet.create({
  base: {
    fontFamily: FONTS.primary.regular,
  },

  /* ---------- Light ---------- */
  light10: create(FONTS.primary.light, 10),
  light11: create(FONTS.primary.light, 11),
  light12: create(FONTS.primary.light, 12),
  light14: create(FONTS.primary.light, 14),
  light16: create(FONTS.primary.light, 16),
  light20: create(FONTS.primary.light, 20),
  light24: create(FONTS.primary.light, 24),

  /* ---------- Regular ---------- */
  regular10: create(FONTS.primary.regular, 10),
  regular11: create(FONTS.primary.regular, 11),
  regular12: create(FONTS.primary.regular, 12),
  regular13: create(FONTS.primary.regular, 13),
  regular14: create(FONTS.primary.regular, 14, 0.25),
  regular15: create(FONTS.primary.regular, 15),
  regular16: create(FONTS.primary.regular, 16),
  regular18: create(FONTS.primary.regular, 18),
  regular20: create(FONTS.primary.regular, 20),
  regular24: create(FONTS.primary.regular, 24),

  /* ---------- Medium ---------- */
  medium10: create(FONTS.primary.medium, 10),
  medium11: create(FONTS.primary.medium, 11, 0.5),
  medium12: create(FONTS.primary.medium, 12, 0.5),
  medium13: create(FONTS.primary.medium, 13),
  medium14: create(FONTS.primary.medium, 14, 0.1),
  medium16: create(FONTS.primary.medium, 16),
  medium18: create(FONTS.primary.medium, 18),
  medium20: create(FONTS.primary.medium, 20),
  medium22: create(FONTS.primary.medium, 22),
  medium24: create(FONTS.primary.medium, 24),

  /* ---------- SemiBold ---------- */
  semiBold12: create(FONTS.primary.semiBold, 12),
  semiBold14: create(FONTS.primary.semiBold, 14),
  semiBold16: create(FONTS.primary.semiBold, 16),
  semiBold18: create(FONTS.primary.semiBold, 18),
  semiBold20: create(FONTS.primary.semiBold, 20),
  semiBold22: create(FONTS.primary.semiBold, 22),
  semiBold24: create(FONTS.primary.semiBold, 24),
  semiBold28: create(FONTS.primary.semiBold, 28),
  semiBold32: create(FONTS.primary.semiBold, 32),
  semiBold36: create(FONTS.primary.semiBold, 36),

  /* ---------- Bold ---------- */
  bold12: create(FONTS.primary.bold, 12),
  bold14: create(FONTS.primary.bold, 14),
  bold16: create(FONTS.primary.bold, 16),
  bold18: create(FONTS.primary.bold, 18),
  bold20: create(FONTS.primary.bold, 20),
  bold24: create(FONTS.primary.bold, 24),
  bold28: create(FONTS.primary.bold, 28),
  bold32: create(FONTS.primary.bold, 32),
  bold40: create(FONTS.primary.bold, 40),
  bold45: create(FONTS.primary.bold, 45),
  bold57: create(FONTS.primary.bold, 57),
});
