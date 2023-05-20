import React, { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Divider, Icon, Label, Text } from '@atoms';
import { IconText } from '@molecules';
import routes from '@routes';
import { RestroomInput } from '@types';
import { colors, defaultStyles } from '@constants';
import { useTranslation } from '@hooks';
import TempLoadingImage from '@images/rectangle_gray.png';

// todo: rename component to RestroomItem
// todo: refactor logic using isSelected and isOnlyRestroom (it's messy at the moment)

const IMAGE_HEIGHT = 150;

interface RestItemProps {
  restroom: RestroomInput;
  isSelected: boolean;
  isOnlyRestroom: boolean; // todo: rename -> confusing
  onPress: () => void;
}

const RestItem: React.FC<RestItemProps> = ({ restroom, isSelected, isOnlyRestroom, onPress }) => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const [imageWidths, setImageWidths] = useState<number[]>([]);
  // console.log('imageWidths:', JSON.stringify(imageWidths, null, 2));

  const { _id, gender, type, imageUrls, roomCount, toilet, urinal, sink } = restroom;

  const hasFixtures: boolean =
    roomCount ||
    toilet.standardCount ||
    toilet.accessibleCount ||
    toilet.hasStandardToilet ||
    toilet.hasAccessibleToilet ||
    urinal.standardCount ||
    urinal.hasStandardUrinal ||
    urinal.hasTroughUrinal;
  const hasRestroomImages: boolean = imageUrls.length > 0;
  const hasNoInfo: boolean = !(hasFixtures || hasRestroomImages);

  // * get dimensions of images on mount
  useEffect(() => {
    getImageWidths();
  }, []);

  const getImageWidths = async () => {
    const widths = await Promise.all(
      imageUrls.map((imageUrl) => {
        return new Promise((resolve, reject) => {
          Image.getSize(
            imageUrl,
            (width, height) => {
              // * round up to 2 decimal places and then convert back to number
              const imageWidth = parseFloat(((width * IMAGE_HEIGHT) / height).toFixed(2));
              resolve(imageWidth);
            },
            reject,
          );
        });
      }),
    );
    setImageWidths(widths as number[]);
  };

  const onPressImage = (imageUrl: string) => {
    navigation.navigate(routes.VIEW_IMAGE, { imageUrl });
  };

  return (
    <View>
      <Pressable
        disabled={hasNoInfo || isOnlyRestroom} // ! hasNoInfo is temp
        onPress={onPress}
        style={({ pressed }) => {
          return [
            styles.top_pressable_content,
            pressed && styles.top_pressable_content_pressed,
            isSelected && !isOnlyRestroom && styles.top_pressable_content_is_selected,
          ];
        }}
      >
        <Icon icon={`gender_${gender}`} iconStyle={styles.margin_right} />
        <Label text={t(`common.${gender}`)} textType={'label_large'} wrapperStyle={styles.margin_right} />
        {type === 'private' && <Text style={styles.margin_right}>{t('common.private').toLowerCase()}</Text>}
        {hasNoInfo ? (
          <Text style={styles.no_info_text}>{t('rest_item.no_info')}</Text>
        ) : (
          <View style={styles.right_icons_wrapper}>
            {!isSelected && !isOnlyRestroom && (
              <View style={styles.fixture_icons_wrapper}>
                {(urinal.standardCount > 0 || urinal.hasStandardUrinal) && (
                  <Icon icon={'urinal_standard'} color={colors.DARK_GRAY} iconStyle={styles.fixture_icon} />
                )}
                {urinal.hasTroughUrinal && (
                  <Icon icon={'urinal_trough'} color={colors.DARK_GRAY} iconStyle={styles.fixture_icon} />
                )}
                {(toilet.standardCount > 0 || toilet.hasStandardToilet) && (
                  <Icon icon={'toilet_standard'} color={colors.DARK_GRAY} iconStyle={styles.fixture_icon} />
                )}
                {(toilet.accessibleCount > 0 || toilet.hasAccessibleToilet) && (
                  <Icon icon={'toilet_accessible'} color={colors.DARK_GRAY} iconStyle={styles.fixture_icon} />
                )}
                {/* {(toilet.squatCount > 0 || toilet.hasSquatToilet) && <Icon icon={'toilet_squat'} iconStyle={styles.fixture_icon} />} */}
                {(sink?.faucetCount > 0 || sink?.hasFaucet) && ( // todo: get rid of '?' after deleting old places without 'sink' object
                  <Icon icon={'sink'} color={colors.DARK_GRAY} iconStyle={styles.fixture_icon} />
                )}
              </View>
            )}
            {!isOnlyRestroom && <Icon icon={isSelected ? 'chevron_up' : 'chevron_down'} color={colors.DARK_GRAY} />}
          </View>
        )}
      </Pressable>

      {(isSelected || isOnlyRestroom) && (
        <View style={styles.restroom_details_wrapper}>
          {hasFixtures && (
            <View style={styles.private_room_count_and_horizontal_scrollable_fixture_info_wrapper}>
              {type === 'private' && (
                <View style={styles.private_room_count_and_vertical_divider_wrapper}>
                  <IconText
                    icon={'door'}
                    text={roomCount + ' ' + t(`rest_item.private_room${roomCount > 1 ? 's' : ''}`)}
                    // text={roomCount + ' ' + t(`rest_item.${roomCount > 1 ? 'private_rooms' : 'private_room'}`)}
                    // text={`${roomCount} private ${roomCount === 1 ? 'room' : 'rooms'}`}
                    isVisible={roomCount > 0}
                  />
                  <Divider isVertical thicknessLevel={'line'} />
                </View>
              )}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontal_scrollable_fixture_counts_content_wrapper}
              >
                {type === 'shared' && (
                  <>
                    <IconText
                      icon={'urinal_standard'}
                      text={urinal.standardCount + ' ' + t(`rest_item.urinal${urinal.standardCount > 1 ? 's' : ''}`)}
                      // text={`${urinal.standardCount} urinals`}
                      isVisible={urinal.standardCount > 0}
                    />
                    <IconText
                      icon={'urinal_trough'}
                      text={t('rest_item.trough_urinal')}
                      isVisible={urinal.hasTroughUrinal}
                    />
                    <IconText
                      icon={'toilet_standard'}
                      text={toilet.standardCount + ' ' + t(`rest_item.toilet${toilet.standardCount > 1 ? 's' : ''}`)}
                      // text={`${toilet.standardCount} toilets`}
                      isVisible={toilet.standardCount > 0}
                    />
                    <IconText
                      icon={'toilet_accessible'}
                      text={
                        toilet.accessibleCount +
                        ' ' +
                        t(`rest_item.accessible_toilet${toilet.accessibleCount > 1 ? 's' : ''}`)
                      }
                      // text={`${toilet.accessibleCount} accessible toilets`}
                      isVisible={toilet.accessibleCount > 0}
                    />
                    {/* <IconText
                      icon={'toilet_squat'}
                      text={`${toilet.squatCount} squat toilets`}
                      // text={toilet.squatCount + ' ' + t(`rest_item.squat_toilet${toilet.squatCount > 1 ? 's' : ''}`)}
                      isVisible={toilet.squatCount > 0}
                    /> */}
                    <IconText
                      icon={'sink'}
                      text={sink?.faucetCount + ' ' + t(`rest_item.faucet${sink?.faucetCount > 1 ? 's' : ''}`)} // todo: get rid of '?' after deleting old places without 'sink' object
                      isVisible={sink?.faucetCount > 0} // todo: get rid of '?' after deleting old places without 'sink' object
                    />
                  </>
                )}
                {type === 'private' && (
                  <>
                    <IconText
                      icon={'urinal_standard'}
                      text={t('rest_item.urinal')}
                      isVisible={urinal.hasStandardUrinal}
                    />
                    <IconText
                      icon={'urinal_trough'}
                      text={t('rest_item.trough_urinal')}
                      isVisible={urinal.hasTroughUrinal}
                    />
                    <IconText
                      icon={'toilet_standard'}
                      text={t('rest_item.toilet')}
                      isVisible={toilet.hasStandardToilet}
                    />
                    <IconText
                      icon={'toilet_accessible'}
                      text={t('rest_item.accessible_toilet')}
                      isVisible={toilet.hasAccessibleToilet}
                    />
                    {/* <IconText icon={'toilet_squat'} text={'squat_toilet'} isVisible={toilet.hasSquatToilet} /> */}
                    <IconText
                      icon={'sink'}
                      text={t('rest_item.faucet')}
                      isVisible={sink?.hasFaucet} // todo: get rid of '?' after deleting old places without 'sink' object
                    />
                  </>
                )}
              </ScrollView>
            </View>
          )}
          {hasRestroomImages && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontal_scrollable_images_content_wrapper}
            >
              {imageUrls.map((imageUrl, index) => {
                return (
                  <Pressable
                    key={imageUrl}
                    onPress={() => onPressImage(imageUrl)}
                    style={({ pressed }) => {
                      return [styles.pressable_image_text_content, pressed && styles.image_pressed];
                    }}
                  >
                    <Image
                      source={{ uri: imageUrl }}
                      defaultSource={TempLoadingImage}
                      resizeMode={'cover'}
                      style={[styles.image, { width: imageWidths[index] }]}
                    />
                    {/* <Text numberOfLines={3} style={{ width: 100, marginTop: 12, textAlign: 'center' }}>
                    temp temp temp temp temp
                  </Text> */}
                  </Pressable>
                );
              })}
            </ScrollView>
          )}
          {/* {hasNoInfo && (
            <View style={styles.no_info_content}>
              <Text>add_or_edit_info</Text>
            </View>
          )} */}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  // * TOP GENDER BANNER
  top_pressable_content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderColor: colors.GRAY_LINE_1,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  top_pressable_content_pressed: {
    opacity: 0.25,
  },
  top_pressable_content_is_selected: {
    backgroundColor: colors.PRIMARY,
  },
  margin_right: {
    marginRight: 8,
  },
  no_info_text: {
    flex: 1,
    textAlign: 'right',
  },
  right_icons_wrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  fixture_icons_wrapper: {
    flexDirection: 'row',
    marginRight: 4,
  },
  fixture_icon: {
    marginRight: 8,
  },

  restroom_details_wrapper: {
    marginBottom: 12,
  },

  // * FIXTURE COUNTS
  private_room_count_and_horizontal_scrollable_fixture_info_wrapper: {
    flexDirection: 'row',
  },
  private_room_count_and_vertical_divider_wrapper: {
    flexDirection: 'row',
    paddingTop: 12,
  },
  horizontal_scrollable_fixture_counts_content_wrapper: {
    paddingTop: 12,
  },

  // * RESTROOM IMAGES
  horizontal_scrollable_images_content_wrapper: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  pressable_image_text_content: {
    marginRight: 4,
  },
  image_pressed: {
    opacity: 0.7,
  },
  image: {
    height: IMAGE_HEIGHT,
    borderRadius: 15,
  },

  // * NO INFO
  no_info_content: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 24,
    marginHorizontal: 16,
  },
});

export default RestItem;
