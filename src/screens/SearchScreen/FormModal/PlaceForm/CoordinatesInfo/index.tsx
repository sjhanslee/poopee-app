import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@components';

// todo: work on component

type CoordinatesInfoProps = {};

const CoordinatesInfo = () => {
  return (
    <View style={styles.wrapper}>
      <Text>CoordinatesInfo</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'dodgerblue',
  },
});

export default CoordinatesInfo;
