import { COLOR } from '@constants';

const app = {
  primary: COLOR.primary40,
  onPrimary: COLOR.primary100,
  primaryContainer: COLOR.primary90,
  onPrimaryContainer: COLOR.primary10,
};

export const dark = {
  ...app,

  background: COLOR.neutral10,
  surface: COLOR.neutral10,
  surfaceVariant: COLOR.neutralVariant30,

  content: {
    primary: COLOR.neutral20,
    secondary: COLOR.neutral30,
  },

  text: {
    primary: COLOR.neutral95,
    secondary: COLOR.neutral70,
    tertiary: COLOR.neutral60,
    disabled: COLOR.neutral50,
    white: COLOR.white,
  },

  icon: {
    active: COLOR.neutral95,
    inactive: COLOR.neutral60,
  },

  border: COLOR.neutralVariant30,
  divider: COLOR.neutralVariant20,

  overlay: COLOR.neutral0,

  error: {
    main: COLOR.error80,
    container: COLOR.error30,
    text: COLOR.error90,
  },

  progress: {
    track: COLOR.neutralVariant30,
    fill: COLOR.primary80,
  },

  toast: {
    info: COLOR.info40,
    success: COLOR.success40,
    error: COLOR.error40,
    warn: COLOR.warning40,
    text: COLOR.white,
  },

  button: {
    contained: {
      background: COLOR.primary80,
      text: COLOR.primary20,
    },
    outlined: {
      background: 'transparent',
      border: COLOR.primary80,
      text: COLOR.primary80,
    },
    text: {
      background: 'transparent',
      text: COLOR.primary80,
    },
    elevated: {
      background: COLOR.neutral20,
      text: COLOR.primary80,
    },
    containedTonal: {
      background: COLOR.secondary30,
      text: COLOR.secondary90,
    },
  },
};

export const light = {
  ...app,

  background: COLOR.neutral99,
  surface: COLOR.neutral99,
  surfaceVariant: COLOR.neutralVariant90,

  content: {
    primary: COLOR.neutral100,
    secondary: COLOR.neutral95,
  },

  text: {
    primary: COLOR.neutral10,
    secondary: COLOR.neutral30,
    tertiary: COLOR.neutral40,
    disabled: COLOR.neutral60,
    white: COLOR.white,
  },

  icon: {
    active: COLOR.neutral10,
    inactive: COLOR.neutral50,
  },

  border: COLOR.neutralVariant80,
  divider: COLOR.neutralVariant90,

  overlay: COLOR.neutral0,

  error: {
    main: COLOR.error40,
    container: COLOR.error90,
    text: COLOR.error10,
  },

  progress: {
    track: COLOR.neutralVariant90,
    fill: COLOR.primary40,
  },

  toast: {
    info: COLOR.info40,
    success: COLOR.success40,
    error: COLOR.error40,
    warn: COLOR.warning40,
    text: COLOR.white,
  },

  button: {
    contained: {
      background: COLOR.primary40,
      text: COLOR.primary100,
    },
    outlined: {
      background: 'transparent',
      border: COLOR.primary40,
      text: COLOR.primary40,
    },
    text: {
      background: 'transparent',
      text: COLOR.primary40,
    },
    elevated: {
      background: COLOR.neutral95,
      text: COLOR.primary40,
    },
    containedTonal: {
      background: COLOR.secondary90,
      text: COLOR.secondary10,
    },
  },
};

export const color = {
  light,
  dark,
};

export type Color = typeof dark | typeof light;
