import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Icon from '../Icon';
import { colors } from '@constants';

interface ActionBoxProps {
  icon?: string;
  backgroundColor?: string;
  onPress: any;
}

const ActionBox = ({ icon = 'clear', backgroundColor = colors.RED, onPress }: ActionBoxProps) => {
  return (
    <Pressable onPress={onPress} style={[styles.wrapper, { backgroundColor }]}>
      <Icon icon={icon} iconStyle={{ borderColor: 'blue', borderWidth: 5 }} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 70,
  },
});

export default ActionBox;
