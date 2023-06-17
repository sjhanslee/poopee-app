import React from 'react';
import { StyleSheet } from 'react-native';
import Text from '../Text';
import { HeadingType } from '@types';

interface HeadingProps {
  text: string;
  textType?: HeadingType; // ! change to textSizeType
  numberOfLines?: number;
  style?: any;
}

const Heading = ({ text, textType = 'heading_medium', numberOfLines = 2, style }: HeadingProps) => {
  return (
    <Text type={textType} numberOfLines={numberOfLines} style={[styles.heading, style]}>
      {text}
    </Text>
  );
};

const styles = StyleSheet.create({
  heading: {
    flex: 1,
    // paddingVertical: 24,
    // paddingHorizontal: 16,
  },
});

// export default memo(Heading); // works but commenting out
export default Heading;
