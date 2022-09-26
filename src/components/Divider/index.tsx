import React from 'react';
import { StyleSheet, View } from 'react-native';

interface DividerProps {
  style?: any;
}

const Divider = ({ style }: DividerProps) => {
  return <View style={[styles.divider, style]} />;
};

const styles = StyleSheet.create({
  divider: {
    height: 20,
  },
});

export default Divider;
