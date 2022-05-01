import React from 'react';
import { StyleSheet, View } from 'react-native';

interface Props {
  style?: any;
}

const Divider = ({ style }: Props) => {
  return <View style={[styles.divider, style]} />;
};

const styles = StyleSheet.create({
  divider: {
    height: 20,
  },
});

export default Divider;
