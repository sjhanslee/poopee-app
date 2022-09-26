import React from 'react';
import { Image, ImageSourcePropType, Pressable, StyleSheet, View } from 'react-native';
import Text from '../Text';
import { DEVICE_WIDTH } from '@constants';

interface FeatureItemProps {
  title: string;
  iconSource?: ImageSourcePropType;
  isSelected?: boolean;
  onPress?: any;
}

const FeatureItem = ({ title, iconSource, isSelected = false, onPress }: FeatureItemProps) => {
  return (
    <Pressable onPress={onPress} style={styles.wrapper}>
      <View style={isSelected ? styles.icon_selected : styles.icon} />
      {/* <Image source={iconSource} style={styles.image} /> */}
      <View style={styles.text_wrapper}>
        <Text numberOfLines={2} style={styles.text}>
          {title}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    width: DEVICE_WIDTH / 2,
    paddingVertical: 9, // or 12
    paddingHorizontal: 16,
    borderColor: 'black',
    borderWidth: 1,
  },
  icon: {
    width: 32,
    height: 32,
    marginRight: 16,
    borderColor: 'red',
    borderWidth: 1,
  },
  icon_selected: {
    width: 32,
    height: 32,
    marginRight: 16,
    backgroundColor: 'red',
  },
  text_wrapper: {
    flex: 1,
    justifyContent: 'center',
    height: 44.3, // height of two lines of text, will have to change if font changes
    // borderColor: 'red',
    // borderWidth: 1,
  },
  text: {
    // borderColor: 'green',
    // borderWidth: 1,
  },
});

export default FeatureItem;
