import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '@constants';

// todo: may have to add memo here

interface DividerProps {
  isTransparent?: boolean;
  isVertical?: boolean;
  thicknessLevel?: 'line' | 'thin' | 'medium' | 'thick';
  style?: any;
}

const Divider = ({ isTransparent = false, isVertical = false, thicknessLevel = 'medium', style }: DividerProps) => {
  return (
    <View
      style={[
        styles[`${isVertical ? 'vertical' : 'horizontal'}_divider_${thicknessLevel}`],
        !isTransparent && styles.gray_divider,
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  horizontal_divider_line: {
    height: 1,
  },
  horizontal_divider_thin: {
    height: 4,
  },
  horizontal_divider_medium: {
    height: 12,
  },
  horizontal_divider_thick: {
    height: 24,
  },
  vertical_divider_line: {
    width: 1,
  },
  vertical_divider_thin: {
    width: 4,
  },
  vertical_divider_medium: {
    width: 12,
  },
  vertical_divider_thick: {
    width: 24,
  },
  gray_divider: {
    // backgroundColor: colors.GRAY_LINE_1,
    backgroundColor: colors.LIGHTEST_GRAY,
  },
});

export default Divider;
