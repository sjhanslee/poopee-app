import React from 'react';
import { StyleSheet } from 'react-native';
import Text from '../Text';
import { fontColors } from '@constants';

interface HeadingProps {
  title: string;
}

const Heading = ({ title }: HeadingProps) => {
  return (
    <Text type={'heading'} style={styles.wrapper}>
      {title}
    </Text>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    paddingVertical: 24,
    paddingHorizontal: 16,
    color: fontColors.MEDIUM_GRAY,
  },
});

export default Heading;
