import { Screen, Text } from '@components';
import React from 'react';
import { StyleSheet } from 'react-native';

const AddMediaScreen = () => {
  return (
    <Screen isContentCentered style={styles.wrapper}>
      <Text>AddMediaScreen</Text>
    </Screen>
  );
};

const styles = StyleSheet.create({
  wrapper: {},
});

export default AddMediaScreen;
