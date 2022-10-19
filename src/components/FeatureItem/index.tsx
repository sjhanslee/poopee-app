import React, { memo } from 'react';
import { Image, ImageSourcePropType, Pressable, StyleSheet, View } from 'react-native';
import Text from '../Text';
import { colors } from '@constants';

// todo: delete styles.text

interface FeatureItemProps {
  title: string;
  iconSource?: ImageSourcePropType;
  isSelected?: boolean;
  // onPress?: any;
}

const FeatureItem = ({
  title,
  iconSource,
  isSelected = false,
}: // onPress
FeatureItemProps) => {
  // console.log('⭐️  FeatureItem:', isSelected, title);

  return (
    <>
      <View style={styles.icon}>{isSelected && <Text>✔️</Text>}</View>
      {/* <Image source={iconSource} style={styles.image} /> */}
      <View style={styles.text_wrapper}>
        <Text numberOfLines={2} style={styles.text}>
          {title}
        </Text>
      </View>
    </>
  );
  // return (
  //   <Pressable onPress={onPress} style={styles.wrapper}>
  //     <View style={styles.icon}>{isSelected && <Text>✔️</Text>}</View>
  //     {/* <Image source={iconSource} style={styles.image} /> */}
  //     <View style={styles.text_wrapper}>
  //       <Text numberOfLines={2} style={styles.text}>
  //         {title}
  //       </Text>
  //     </View>
  //   </Pressable>
  // );
};

const styles = StyleSheet.create({
  // wrapper: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   width: '50%',
  //   paddingVertical: 9, // or 12
  //   paddingHorizontal: 16,
  //   borderColor: colors.GRAY_LINE_1,
  //   borderWidth: 1,
  // },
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
    height: 44.3, // height of two lines of text, will have to change if font changes
  },
  text: {
    //
  },
});

// export default memo(FeatureItem); // works but commenting out
export default FeatureItem;
