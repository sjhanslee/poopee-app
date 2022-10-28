import React, { memo } from 'react';
import { StyleSheet } from 'react-native';
import Text from '../Text';

interface HeadingProps {
  title: string;
  textType?: 'heading_small' | 'heading';
  numberOfLines?: number;
  style?: any;
}

const Heading = ({ title, textType = 'heading', numberOfLines = 2, style }: HeadingProps) => {
  return (
    <Text type={textType} numberOfLines={numberOfLines} style={[styles.wrapper, style]}>
      {title}
    </Text>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
});

// export default memo(Heading); // works but commenting out
export default Heading;
