import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Screen } from '@components';

const MenuScreen = () => {
  return (
    <Screen style={styles.screen_wrapper}>
      <Text>MenuScreen</Text>
    </Screen>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {},
});

export default MenuScreen;
