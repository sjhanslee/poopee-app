import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Button, Icon, Text } from '@components';
import { colors } from '@constants';

// todo: should be able to tell that a user has added info for a certain restroom (show added fixture icons, fixture count, etc.)
// todo: solve CSS problem where long 'gender and type' text requires two lines when 'AddInfo' button is shown

type RestroomItemProps = {
  gender: 'male' | 'female' | 'unisex';
  type: 'shared' | 'private';
  isSelected: boolean;
  onPressRestroomItem: () => void;
  onPressAddRestroomInfo: () => void;
};

const RestroomItem = ({ gender, type, isSelected, onPressRestroomItem, onPressAddRestroomInfo }: RestroomItemProps) => {
  return (
    <Pressable onPress={onPressRestroomItem} style={styles.restroom_item_wrapper}>
      <Icon icon={'gray_square'} iconStyle={{ tintColor: isSelected ? 'red' : null }} />
      <Icon icon={`gender_${gender}`} iconStyle={styles.gender_icon} />
      <Text style={styles.gender_and_type_text}>{`${
        gender === 'male' ? "Men's" : gender === 'female' ? "Women's" : 'Unisex'
      } ${type}`}</Text>
      {/* } ${type} restroom`}</Text> */}
      {isSelected && (
        <Button
          text={'Add info'}
          iconRight={'chevron_right'}
          buttonType={'text'}
          onPress={isSelected ? onPressAddRestroomInfo : null}
        />
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  restroom_item_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56, // AddInfo button height: 40, paddingTop: 8, paddingBottom: 8,
    paddingLeft: 16,
    borderTopColor: colors.GRAY_LINE_1,
    borderTopWidth: 1,
    borderBottomColor: colors.GRAY_LINE_1,
    borderBottomWidth: 1,
  },
  gender_icon: {
    marginHorizontal: 8,
  },
  gender_and_type_text: {
    flex: 1,
  },
});

export default RestroomItem;
