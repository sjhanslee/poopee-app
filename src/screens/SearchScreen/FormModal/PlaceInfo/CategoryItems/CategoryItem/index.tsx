import React, { memo, useEffect } from 'react';
import { Image, ImageSourcePropType, Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@components';
import { colors } from '@constants';

/*
  todo: replace temp View (delete) with Image (uncomment), make imageUrl required (remove question mark)
  todo: find out why memo doesn't work
    -> I think memo doesn't work on the Pressable component
  todo: decide whether to keep or delete Pressable-related code
*/

interface CategoryItemProps {
  title: string;
  imageUrl?: ImageSourcePropType;
  isSelected: boolean;
  // onPress: any;
}

const CategoryItem = ({
  title,
  imageUrl,
  isSelected,
}: //  onPress
CategoryItemProps) => {
  // console.log('⭐️  CategoryItem:', isSelected, title);

  // useEffect(() => {
  //   console.log('CategoryItem: mount');
  //   return () => console.log('CategoryItem: unmount');
  // }, []);

  return (
    <>
      <View style={isSelected ? styles.image_selected : styles.image} />
      {/* <Image source={imageUrl} style={styles.image} /> */}
      <View style={styles.text_wrapper}>
        <Text numberOfLines={2} style={styles.text}>
          {title}
        </Text>
      </View>
    </>
  );
  // return (
  //   <Pressable onPress={onPress} style={styles.category_item_wrapper}>
  //     <View style={isSelected ? styles.image_selected : styles.image} />
  //     {/* <Image source={imageUrl} style={styles.image} /> */}
  //     <View style={styles.text_wrapper}>
  //       <Text numberOfLines={2} style={styles.text}>
  //         {title}
  //       </Text>
  //     </View>
  //   </Pressable>
  // );
};

const styles = StyleSheet.create({
  // category_item_wrapper: {
  //   alignItems: 'center',
  //   alignSelf: 'flex-start',
  //   // paddingVertical: 12,
  //   paddingTop: 12,
  //   borderColor: 'blue',
  //   borderWidth: 5,
  // },
  image: {
    width: 100,
    height: 100,
    backgroundColor: colors.GRAY_LINE_1,
    borderRadius: 50,
  },
  image_selected: {
    width: 100,
    height: 100,
    backgroundColor: colors.GREEN,
    borderRadius: 50,
  },
  text_wrapper: {
    width: 112,
    height: 44.3, // height of two lines of text, will have to change if font changes
    marginTop: 12,
  },
  text: {
    textAlign: 'center',
  },
});

// export default memo(CategoryItem); // works but commenting out
export default CategoryItem;
