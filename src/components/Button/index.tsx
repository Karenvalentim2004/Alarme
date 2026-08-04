import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';

import { colors } from '@/theme/colors';

type Props = TouchableOpacityProps & {
  title: string;
  color?: string;
};

export default function Button({
  title,
  color = colors.purple[500],
  ...rest
}: Props) {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: color },
      ]}
      activeOpacity={0.8}
      {...rest}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 48,
    width: '100%',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: colors.white,
    fontSize: 22,
    fontWeight: '600',
  },
});