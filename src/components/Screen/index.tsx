import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  // View
} from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
import {
  // BOTTOM_INSET,
  colors,
  // STATUS_BAR_HEIGHT
} from '@constants';

interface ScreenProps {
  children: any;
  isContentCentered?: boolean;
  style?: any;
}

const Screen = ({ children, isContentCentered, style }: ScreenProps) => {
  return (
    // <View style={[styles.screen_wrapper, isContentCentered && styles.centered_content, style]}>{children}</View>
    <SafeAreaView style={[styles.screen_wrapper, isContentCentered && styles.centered_content, style]}>
      {children}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    flex: 1,
    // paddingTop: STATUS_BAR_HEIGHT,
    // paddingBottom: BOTTOM_INSET,
    backgroundColor: colors.BACKGROUND,
  },
  centered_content: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Screen;
