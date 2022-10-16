import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '@constants';

// todo: may have to add memo here

interface DividerProps {
  isTransparent?: boolean;
  thicknessLevel?: 'thin' | 'medium' | 'thick';
  style?: any;
}

const Divider = ({ isTransparent = false, thicknessLevel = 'medium', style }: DividerProps) => {
  return <View style={[styles[`divider_${thicknessLevel}`], !isTransparent && styles.gray_divider, style]} />;
};

const styles = StyleSheet.create({
  divider_thin: {
    height: 4,
  },
  divider_medium: {
    height: 12,
  },
  divider_thick: {
    height: 20,
  },
  gray_divider: {
    backgroundColor: colors.GRAY_LINE_1,
  },
});

export default Divider;
