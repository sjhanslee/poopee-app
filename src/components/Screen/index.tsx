import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { colors } from '@constants';

const Screen = ({ children, style }) => {
  return <SafeAreaView style={[styles.screen_wrapper, style]}>{children}</SafeAreaView>;
};

const styles = StyleSheet.create({
  screen_wrapper: {
    flex: 1,
    // justifyContent: 'flex-end',
    // alignItems: 'center',
    backgroundColor: colors.BACKGROUND,
  },
});

export default Screen;
