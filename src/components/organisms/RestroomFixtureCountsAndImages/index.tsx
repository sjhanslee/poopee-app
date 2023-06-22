import React, { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Divider, Icon, Label, Text } from '@atoms';
import { IconText } from '@molecules';
import routes from '@routes';
import { useTranslation } from '@hooks';
import { RestroomInput, RestroomSuggestion } from '@types';
import { colors, fontColors } from '@constants';
import TempLoadingImage from '@images/rectangle_gray.png';

// todo: refactor;

const IMAGE_HEIGHT = 150;

interface RestroomFixtureCountsAndImagesProps {
  restroom: RestroomInput; // ! restroom has _id and __typename, which shouldn't be in RestroomInput?
  // suggestedEdits: RestroomSuggestion[];
  onPressImage: (imageUrl: string) => void;
}

const RestroomFixtureCountsAndImages: React.FC<RestroomFixtureCountsAndImagesProps> = ({
  restroom,
  // suggestedEdits,
  onPressImage,
}) => {
  // const navigation = useNavigation();
  const { t } = useTranslation();

  const [imageWidths, setImageWidths] = useState<number[]>([]);
  // console.log('⭐️🚽 RestroomFixtureCountsAndImages restroom:', JSON.stringify(restroom, null, 2));
  // console.log('🚽 RestroomFixtureCountsAndImages imageWidths:', JSON.stringify(imageWidths, null, 2));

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
  const hasNoInfo: boolean = !(hasFixtures || hasRestroomImages); // ! delete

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

  // const onPressImage = (imageUrl: string) => {
  //   navigation.navigate(routes.VIEW_IMAGE, { imageUrl });
  // };

  return (
    <View
    // style={{ borderColor: 'red', borderWidth: 1 }}
    >
      {hasFixtures && (
        <View style={styles.private_room_count_and_horizontal_scrollable_fixture_info_wrapper}>
          {type === 'private' && (
            <View style={styles.private_room_count_and_vertical_divider_wrapper}>
              <IconText
                icon={'door'}
                isTextOnRight
                text={roomCount + ' ' + t('rest_item.rooms')}
                isVisible={roomCount > 0}
                wrapperStyle={{ marginHorizontal: 16 }}
              />
              {/* <IconText  // ! delete
                icon={'door'}
                isSmallIcon
                // isTextOnRight
                text={roomCount + ' ' + t(`rest_item.private_room${roomCount > 1 ? 's' : ''}`)}
                // text={roomCount + ' ' + t(`rest_item.${roomCount > 1 ? 'private_rooms' : 'private_room'}`)}
                // text={`${roomCount} private ${roomCount === 1 ? 'room' : 'rooms'}`}
                isVisible={roomCount > 0}
              /> */}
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
                {/* <IconText
                  icon={'fact_check'}
                  text={suggestedEdits?.length + ' ' + t('rest_item.suggested_edits')}
                  // text={`${urinal.standardCount} urinals`}
                  color={colors.RED}
                  isVisible={suggestedEdits?.length > 0}
                /> */}
                <IconText
                  icon={'urinal_standard'}
                  // text={urinal.standardCount + ' ' + t(`rest_item.urinal${urinal.standardCount > 1 ? 's' : ''}`)}
                  // text={`${urinal.standardCount} urinals`}
                  text={urinal.standardCount}
                  // isSmallIcon
                  isTextOnRight
                  isVisible={urinal.standardCount > 0}
                  wrapperStyle={{ marginRight: 16 }}
                />
                <IconText
                  icon={'urinal_trough'}
                  text={t('rest_item.trough_urinal')}
                  // isSmallIcon
                  isTextOnRight
                  isVisible={urinal.hasTroughUrinal}
                  wrapperStyle={{ marginRight: 16 }}
                />
                <IconText
                  icon={'toilet_standard'}
                  // text={toilet.standardCount + ' ' + t(`rest_item.toilet${toilet.standardCount > 1 ? 's' : ''}`)}
                  // text={`${toilet.standardCount} toilets`}
                  text={toilet.standardCount}
                  // isSmallIcon
                  isTextOnRight
                  isVisible={toilet.standardCount > 0}
                  wrapperStyle={{ marginRight: 16 }}
                />
                <IconText
                  icon={'toilet_accessible'}
                  // text={
                  //   toilet.accessibleCount +
                  //   ' ' +
                  //   t(`rest_item.accessible_toilet${toilet.accessibleCount > 1 ? 's' : ''}`)
                  // }
                  // text={`${toilet.accessibleCount} accessible toilets`}
                  text={toilet.accessibleCount}
                  // isSmallIcon
                  isTextOnRight
                  isVisible={toilet.accessibleCount > 0}
                  wrapperStyle={{ marginRight: 16 }}
                />
                {/* <IconText
                      icon={'toilet_squat'}
                      text={`${toilet.squatCount} squat toilets`}
                      // text={toilet.squatCount + ' ' + t(`rest_item.squat_toilet${toilet.squatCount > 1 ? 's' : ''}`)}
                      isVisible={toilet.squatCount > 0}
                    /> */}
                <IconText
                  icon={'sink'}
                  // text={sink?.faucetCount + ' ' + t(`rest_item.faucet${sink?.faucetCount > 1 ? 's' : ''}`)} // todo: get rid of '?' after deleting old places without 'sink' object
                  text={sink?.faucetCount} // todo: get rid of '?' after deleting old places without 'sink' object
                  // isSmallIcon
                  isTextOnRight
                  isVisible={sink?.faucetCount > 0} // todo: get rid of '?' after deleting old places without 'sink' object
                />
              </>
            )}
            {type === 'private' && (
              <>
                {urinal.hasStandardUrinal && (
                  <Icon icon={'urinal_standard'} iconSize={40} iconStyle={{ marginRight: 8 }} />
                )}
                {urinal.hasTroughUrinal && <Icon icon={'urinal_trough'} iconSize={40} iconStyle={{ marginRight: 8 }} />}
                {toilet.hasStandardToilet && (
                  <Icon icon={'toilet_standard'} iconSize={40} iconStyle={{ marginRight: 8 }} />
                )}
                {toilet.hasAccessibleToilet && (
                  <Icon icon={'toilet_accessible'} iconSize={40} iconStyle={{ marginRight: 8 }} />
                )}
                {/* {toilet.hasSquatToilet && (
                  <Icon
                    icon={'toilet_squat'}
                    iconSize={40}
                    iconStyle={{ borderColor: 'red', borderWidth: 1, marginRight: 8 }}
                  />
                )} */}
                {sink?.hasFaucet && (
                  <Icon
                    icon={'sink'}
                    iconSize={40}
                    // iconStyle={}
                  /> // todo: get rid of '?' after deleting old places without 'sink' object
                )}

                {/* <IconText  // ! delete
                  icon={'urinal_standard'}
                  text={t('rest_item.urinal')}
                  isSmallIcon
                  // isTextOnRight
                  isVisible={urinal.hasStandardUrinal}
                />
                <IconText
                  icon={'urinal_trough'}
                  text={t('rest_item.trough_urinal')}
                  isSmallIcon
                  // isTextOnRight
                  isVisible={urinal.hasTroughUrinal}
                />
                <IconText
                  icon={'toilet_standard'}
                  text={t('rest_item.toilet')}
                  isSmallIcon
                  // isTextOnRight
                  isVisible={toilet.hasStandardToilet}
                />
                <IconText
                  icon={'toilet_accessible'}
                  text={t('rest_item.accessible_toilet')}
                  isSmallIcon
                  // isTextOnRight
                  isVisible={toilet.hasAccessibleToilet}
                />
                <IconText icon={'toilet_squat'} text={'squat_toilet'} isVisible={toilet.hasSquatToilet} />
                <IconText
                  icon={'sink'}
                  text={t('rest_item.faucet')}
                  isSmallIcon
                  // isTextOnRight
                  isVisible={sink?.hasFaucet} // todo: get rid of '?' after deleting old places without 'sink' object
                /> */}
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

      {hasNoInfo && (
        <View style={{ paddingHorizontal: 16, paddingBottom: 16 }}>
          <Label text={'NO INFO'} textType={'label_small'} color={fontColors.RED} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  // * FIXTURE COUNTS
  private_room_count_and_horizontal_scrollable_fixture_info_wrapper: {
    flexDirection: 'row',
    paddingBottom: 12,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  private_room_count_and_vertical_divider_wrapper: {
    flexDirection: 'row',
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  horizontal_scrollable_fixture_counts_content_wrapper: {
    paddingHorizontal: 16,
    alignItems: 'center',
    // borderColor: 'green',
    // borderWidth: 5,
  },

  // * RESTROOM IMAGES
  horizontal_scrollable_images_content_wrapper: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    // borderColor: 'blue',
    // borderWidth: 1,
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
});

export default RestroomFixtureCountsAndImages;
