import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '@constants';

const ListCardSkeleton: React.FC = () => {
  return (
    <View style={styles.list_card_skeleton_wrapper}>
      <View style={styles.top_images_wrapper}>
        <View style={styles.image_one} />
        <View style={styles.image_two} />
      </View>
      <View style={styles.text_row_one} />
      <View style={styles.text_row_two} />
    </View>
  );
};

const styles = StyleSheet.create({
  list_card_skeleton_wrapper: {
    backgroundColor: colors.WHITE,
  },
  top_images_wrapper: {
    flexDirection: 'row',
    height: 200,
  },
  image_one: {
    width: 300,
    marginRight: 4,
    backgroundColor: colors.LIGHTEST_GRAY,
  },
  image_two: {
    flex: 1,
    backgroundColor: colors.LIGHTEST_GRAY,
  },
  text_row_one: {
    height: 27.8,
    marginVertical: 12,
    // marginHorizontal: 8,
    marginLeft: 8,
    marginRight: 32,
    backgroundColor: colors.LIGHTEST_GRAY,
  },
  text_row_two: {
    height: 22.4,
    marginBottom: 12,
    // marginHorizontal: 8,
    marginLeft: 8,
    marginRight: 64,
    backgroundColor: colors.LIGHTEST_GRAY,
  },
});

export default ListCardSkeleton;
