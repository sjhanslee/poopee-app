import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Screen } from '@components';

const FavoritesScreen = () => {
  return (
    <Screen style={styles.screen_wrapper}>
      <Text>FavoritesScreen</Text>
    </Screen>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {},
});

export default FavoritesScreen;
