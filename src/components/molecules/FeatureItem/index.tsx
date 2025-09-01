import React from 'react';
import { ImageSourcePropType, StyleSheet, View } from 'react-native';
import { Text } from '@atoms';
import { colors } from '@constants';

// todo: delete styles.text

interface FeatureItemProps {
  text: string;
  iconSource?: ImageSourcePropType;
  isSelected?: boolean;
  // onPress?: any;
}

const FeatureItem = ({
  text,
  iconSource,
  isSelected = false,
}: FeatureItemProps) => {

  return (
    <>
      <View style={styles.icon}>{isSelected && <Text>✔️</Text>}</View>
      <View style={styles.text_wrapper}>
        <Text numberOfLines={2} style={styles.text}>
          {text}
        </Text>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  icon: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 32,
    height: 32,
    marginRight: 16,
    backgroundColor: colors.GRAY_LINE_1,
  },
  text_wrapper: {
    flex: 1,
    justifyContent: 'center',
    height: 44.3, // ? height of two lines of text, will have to change if font changes
  },
  text: {
    //
  },
});

export default FeatureItem;
