import { ColorValue } from 'react-native';
import { FC, useEffect } from 'react';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '@providers';

interface SpinnerProps {
  size?: number;
  color?: ColorValue;
}

export const Spinner: FC<SpinnerProps> = props => {
  const { theme } = useTheme();

  const { size = 40, color = theme.primary } = props;

  const rotation = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, {
        duration: 1000,
        easing: Easing.linear,
      }),
      -1,
      false,
    );
  }, []);

  return (
    <Animated.View
      style={[
        {
          height: size,
          width: size,
          borderWidth: size / 10,
          borderColor: '#ddd',
          borderTopColor: color,
          borderRadius: size / 2,
        },
        animatedStyle,
      ]}
    />
  );
};
