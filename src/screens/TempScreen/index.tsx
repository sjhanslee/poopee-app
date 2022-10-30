import React from 'react';
import { StyleSheet } from 'react-native';
import { Screen, Text } from '@components';

const TempScreen = () => {
  return (
    <Screen isContentCentered style={styles.wrapper}>
      <Text type={'heading'}>TempScreen</Text>
    </Screen>
  );
};

const styles = StyleSheet.create({
  wrapper: {},
});

export default TempScreen;
