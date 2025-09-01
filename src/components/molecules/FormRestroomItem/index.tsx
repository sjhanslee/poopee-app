import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import IconText from '../IconText';
import { Button, Icon, Text } from '@atoms';
import { Gender, RestroomType } from '@types';
import { colors } from '@constants';
import { useTranslation } from '@hooks';

// todo (not important): solve CSS problem where long 'gender and type' text requires two lines when 'AddInfo' button is shown

interface FormRestroomItemProps {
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
  sinkFaucetCount: number;
  hasSinkFaucet: boolean;
  onPress: () => void;
  onPressAddEditInfo: () => void;
}

const FormRestroomItem = ({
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
  sinkFaucetCount = 0,
  hasSinkFaucet = false,
  onPress,
  onPressAddEditInfo,
}: FormRestroomItemProps) => {
  const { t } = useTranslation();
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
        </Pressable>

        {isSelected && (
          <Button
            text={hasInfo ? t('restroom_item.edit_info') : t('restroom_item.add_info')}
            iconRight={'chevron_right'}
            buttonType={'text'}
            onPress={onPressAddEditInfo}
            buttonStyle={styles.add_info_button}
          />
        )}
      </View>
      {hasInfo && (
        <View style={styles.added_info_wrapper}>
          {isSharedRestroom ? (
            <>
              <IconText
                icon={'camera'}
                text={imageCount.toString()}
                isVisible={hasImages}
                isTextOnRight
                wrapperStyle={styles.icon_text_wrapper}
              />
              <IconText
                icon={'urinal_standard'}
                text={urinalStandardCount.toString()}
                isVisible={hasUrinalStandard}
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
                isTextOnRight
                wrapperStyle={styles.icon_text_wrapper}
              />
              <IconText
                icon={'toilet_accessible'}
                text={toiletAccessibleCount.toString()}
                isVisible={hasToiletAccessible}
                isTextOnRight
                wrapperStyle={styles.icon_text_wrapper}
              />
              <IconText
                icon={'sink'}
                text={sinkFaucetCount === null ? '' : sinkFaucetCount.toString()}
                isVisible={hasSinkFaucet}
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
                isTextOnRight
                wrapperStyle={styles.icon_text_wrapper}
              />
              <IconText
                icon={'door'}
                text={roomCount.toString()}
                isVisible={hasRoom}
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
    paddingLeft: 16,
  },
  check_box_icon: {
    tintColor: colors.DARK_GRAY,
  },
  gender_icon: {
    marginHorizontal: 8,
  },
  gender_and_type_text: {
    flex: 1,
  },
  add_info_button: {
  },

  added_info_wrapper: {
    flexDirection: 'row',
    paddingLeft: 80,
    paddingRight: 16,
    paddingVertical: 12,
    backgroundColor: colors.WHITE,
  },
  icon_text_wrapper: {
    marginRight: 12,
  },
  icon_wrapper: {
    marginRight: 12,
  },
});

export default FormRestroomItem;
