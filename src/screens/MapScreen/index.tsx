import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Screen } from '@components';
import { STATUS_BAR_HEIGHT } from '@constants';

const MapScreen = () => {
  return (
    <Screen style={styles.screen_wrapper}>
      <Text style={{ borderColor: 'red', borderWidth: 1 }}>MapScreen</Text>
    </Screen>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    paddingTop: STATUS_BAR_HEIGHT,
  },
});

export default MapScreen;
