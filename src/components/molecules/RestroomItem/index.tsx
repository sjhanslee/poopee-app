import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import IconText from '../IconText';
import { Button, Icon, Text } from '@atoms';
import { Gender, RestroomType } from '@types';
import { colors } from '@constants';
import { useTranslation } from '@hooks';

// todo (not important): solve CSS problem where long 'gender and type' text requires two lines when 'AddInfo' button is shown

interface RestroomItemProps {
  gender: Gender;
  type: RestroomType;
  isSelected: boolean;
  imageCount: number;
  roomCount: number;
  urinalStandardCount: number;
  hasUrinalStandard: boolean;
  hasUrinalTrough: boolean;
  toiletStandardCount: number;
  hasToiletStandard: boolean;
  toiletAccessibleCount: number;
  hasToiletAccessible: boolean;
  // toiletSquatCount: number;
  sinkFaucetCount: number;
  hasSinkFaucet: boolean;
  onPress: () => void;
  onPressAddEditInfo: () => void;
}

const RestroomItem = ({
  gender,
  type,
  isSelected = false,
  imageCount = 0,
  roomCount = 0,
  urinalStandardCount = 0,
  hasUrinalStandard = false,
  hasUrinalTrough = false,
  toiletStandardCount = 0,
  hasToiletStandard = false,
  toiletAccessibleCount = 0,
  hasToiletAccessible = false,
  // toiletSquatCount = 0,
  sinkFaucetCount = 0,
  hasSinkFaucet = false,
  onPress,
  onPressAddEditInfo,
}: RestroomItemProps) => {
  const { t } = useTranslation();
  // console.log('===========================');
  // console.log('gender:', gender, 'type', type);
  // console.log('===========================');
  // console.log('imageCount:', imageCount);
  // console.log('roomCount:', roomCount);
  // console.log('urinalStandardCount:', urinalStandardCount);
  // console.log('hasUrinalStandard:', hasUrinalStandard);
  // console.log('hasUrinalTrough:', hasUrinalTrough);
  // console.log('toiletStandardCount:', toiletStandardCount);
  // console.log('hasToiletStandard:', hasToiletStandard);
  // console.log('toiletAccessibleCount:', toiletAccessibleCount);
  // console.log('hasToiletAccessible:', hasToiletAccessible);
  const hasImages = imageCount > 0;
  const hasRoom = roomCount > 0;
  const hasInfo =
    hasImages ||
    hasRoom ||
    hasUrinalStandard ||
    hasUrinalTrough ||
    hasToiletStandard ||
    hasToiletAccessible ||
    hasSinkFaucet;
  const isSharedRestroom: boolean = type === 'shared';

  return (
    <>
      <View style={styles.restroom_item_wrapper}>
        <Pressable
          onPress={onPress}
          style={({ pressed }) => {
            return [styles.restroom_item_pressable, pressed && { opacity: 0.4 }];
          }}
        >
          <Icon icon={isSelected ? 'check_box_filled' : 'check_box_empty'} iconStyle={styles.check_box_icon} />
          <Icon icon={`gender_${gender}`} iconStyle={styles.gender_icon} />
          <Text style={styles.gender_and_type_text}>{`${
            t(`common.${gender}`) + (type === 'private' ? ` (${t('common.single_occupancy')})` : '')
          }`}</Text>
          {/* <Text style={styles.gender_and_type_text}>{`${t(`common.${gender}`)} ${t(
            `common.${type}`,
          ).toLowerCase()}`}</Text> */}
        </Pressable>

        {isSelected && (
          <Button
            text={hasInfo ? t('restroom_item.edit_info') : t('restroom_item.add_info')}
            // text={`${hasInfo ? 'Edit' : 'Add'} info`}
            iconRight={'chevron_right'}
            buttonType={'text'}
            onPress={onPressAddEditInfo}
            buttonStyle={styles.add_info_button}
          />
        )}
      </View>
      {/* <Pressable
        onPress={onPress}
        style={({ pressed }) => {
          return [styles.restroom_item_pressable, pressed && { opacity: 0.4 }];
        }}
      >
        <Icon icon={isSelected ? 'check_box_filled' : 'check_box_empty'} iconStyle={styles.check_box_icon} />
        <Icon icon={`gender_${gender}`} iconStyle={styles.gender_icon} />
        <Text style={styles.gender_and_type_text}>{`${t(`common.${gender}`)} ${t(
          `common.${type}`,
        ).toLowerCase()}`}</Text>
        {isSelected && (
          <Button
            text={hasInfo ? t('restroom_item.edit_info') : t('restroom_item.add_info')}
            // text={`${hasInfo ? 'Edit' : 'Add'} info`}
            iconRight={'chevron_right'}
            buttonType={'text'}
            onPress={onPressAddEditInfo}
            buttonStyle={styles.add_info_button}
          />
        )}
      </Pressable> */}
      {hasInfo && (
        <View style={styles.added_info_wrapper}>
          {/* <IconText
            icon={'camera'}
            text={imageCount.toString()}
            isVisible={hasImages}
            isSmallIcon
            isTextOnRight
            wrapperStyle={styles.icon_text_wrapper}
          />
          <IconText
            icon={'door'}
            text={roomCount.toString()}
            isVisible={hasRoom}
            isSmallIcon
            isTextOnRight
            wrapperStyle={styles.icon_text_wrapper}
          />
          <IconText
            icon={'urinal_standard'}
            text={urinalStandardCount.toString()}
            isVisible={hasUrinalStandard}
            isSmallIcon
            isTextOnRight
            wrapperStyle={styles.icon_text_wrapper}
          />
          {hasUrinalTrough && <Icon icon={'urinal_trough'} iconStyle={styles.icon_wrapper} />}
          <IconText
            icon={'toilet_standard'}
            text={toiletStandardCount.toString()}
            isVisible={hasToiletStandard}
            isSmallIcon
            isTextOnRight
            wrapperStyle={styles.icon_text_wrapper}
          />
          <IconText
            icon={'toilet_accessible'}
            text={toiletAccessibleCount.toString()}
            isVisible={hasToiletAccessible}
            isSmallIcon
            isTextOnRight
            wrapperStyle={styles.icon_text_wrapper}
          />
          <IconText
            icon={'temp_square'}
            text={sinkFaucetCount.toString()}
            isVisible={hasSinkFaucet}
            isSmallIcon
            isTextOnRight
            wrapperStyle={styles.icon_text_wrapper}
          /> */}
          {isSharedRestroom ? (
            <>
              <IconText
                icon={'camera'}
                text={imageCount.toString()}
                isVisible={hasImages}
                isSmallIcon
                isTextOnRight
                wrapperStyle={styles.icon_text_wrapper}
              />
              <IconText
                icon={'urinal_standard'}
                text={urinalStandardCount.toString()}
                isVisible={hasUrinalStandard}
                isSmallIcon
                isTextOnRight
                wrapperStyle={styles.icon_text_wrapper}
              />
              {hasUrinalTrough && (
                <Icon icon={'urinal_trough'} color={colors.DARK_GRAY} iconStyle={styles.icon_wrapper} />
              )}
              <IconText
                icon={'toilet_standard'}
                text={toiletStandardCount.toString()}
                isVisible={hasToiletStandard}
                isSmallIcon
                isTextOnRight
                wrapperStyle={styles.icon_text_wrapper}
              />
              <IconText
                icon={'toilet_accessible'}
                text={toiletAccessibleCount.toString()}
                isVisible={hasToiletAccessible}
                isSmallIcon
                isTextOnRight
                wrapperStyle={styles.icon_text_wrapper}
              />
              <IconText
                icon={'sink'}
                text={sinkFaucetCount.toString()}
                isVisible={hasSinkFaucet}
                isSmallIcon
                isTextOnRight
                wrapperStyle={styles.icon_text_wrapper}
              />
            </>
          ) : (
            <>
              <IconText
                icon={'camera'}
                text={imageCount.toString()}
                isVisible={hasImages}
                isSmallIcon
                isTextOnRight
                wrapperStyle={styles.icon_text_wrapper}
              />
              <IconText
                icon={'door'}
                text={roomCount.toString()}
                isVisible={hasRoom}
                isSmallIcon
                isTextOnRight
                wrapperStyle={styles.icon_text_wrapper}
              />
              {hasUrinalStandard && (
                <Icon icon={'urinal_standard'} color={colors.DARK_GRAY} iconStyle={styles.icon_wrapper} />
              )}
              {hasUrinalTrough && (
                <Icon icon={'urinal_trough'} color={colors.DARK_GRAY} iconStyle={styles.icon_wrapper} />
              )}
              {hasToiletStandard && (
                <Icon icon={'toilet_standard'} color={colors.DARK_GRAY} iconStyle={styles.icon_wrapper} />
              )}
              {hasToiletAccessible && (
                <Icon icon={'toilet_accessible'} color={colors.DARK_GRAY} iconStyle={styles.icon_wrapper} />
              )}
              {hasSinkFaucet && <Icon icon={'sink'} color={colors.DARK_GRAY} iconStyle={styles.icon_wrapper} />}
            </>
          )}
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  restroom_item_wrapper: {
    flexDirection: 'row',
    height: 56, // AddInfo button height: 40 (42 on my iPhone 7), paddingTop: 8, paddingBottom: 8,
    borderTopColor: colors.GRAY_LINE_1,
    borderTopWidth: 1,
  },
  restroom_item_pressable: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    // height: 56, // AddInfo button height: 40 (42 on my iPhone 7), paddingTop: 8, paddingBottom: 8,
    paddingLeft: 16,
    // borderBottomColor: colors.GRAY_LINE_1,
    // borderBottomWidth: 1,
  },
  check_box_icon: {
    tintColor: colors.DARK_GRAY,
  },
  gender_icon: {
    marginHorizontal: 8,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  gender_and_type_text: {
    flex: 1,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  add_info_button: {
    // height: '100%', // ! delete
    // borderColor: 'green',
    // borderWidth: 1,
  },

  added_info_wrapper: {
    flexDirection: 'row',
    // marginBottom: 16,
    // paddingHorizontal: 16,
    // paddingLeft: 48,
    paddingLeft: 80,
    paddingRight: 16,
    paddingVertical: 12,
    // borderColor: 'black',
    // borderWidth: 1,
    backgroundColor: colors.WHITE,
  },
  icon_text_wrapper: {
    marginRight: 12,
  },
  icon_wrapper: {
    marginRight: 12,
  },
});

export default RestroomItem;
