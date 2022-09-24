import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { colors } from '@constants';

interface ScreenProps {
  children: any;
  isContentCentered?: boolean;
  style?: any;
}

const Screen = ({ children, isContentCentered, style }: ScreenProps) => {
  return (
    <SafeAreaView style={[styles.screen_wrapper, isContentCentered && styles.centered_content, style]}>
      {children}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    flex: 1,
    backgroundColor: colors.BACKGROUND,
  },
  centered_content: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Screen;
