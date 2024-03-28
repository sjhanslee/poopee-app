import React, { useEffect, useMemo, useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button, Divider, Icon, Label, Text } from '@atoms';
import { IconText } from '@molecules';
import { LoadingModal, RestroomModal, SuggestedEditsModal } from '@templates';
import routes from '@routes';
import { RestroomInput, RestroomSuggestion } from '@types';
import { colors, defaultStyles, fontColors, isProduction } from '@constants';
import { useToggle, useTranslation } from '@hooks';
import TempLoadingImage from '@images/rectangle_gray.png';
import { getCleansedObject } from '@utils';
import { useMutation } from '@apollo/client';
import { ADD_RESTROOM_SUGGESTION } from '@gql';

// todo: rename component to RestroomItem
// todo: refactor logic using isSelected and isOnlyRestroom (it's messy at the moment)
// todo: change design (10/4/2023)

const IMAGE_HEIGHT = 150;

interface RestroomItemProps {
  placeId: string;
  floorId: string;
  locationId: string;
  restroom: RestroomInput; // ! restroom has _id and __typename, which shouldn't be in RestroomInput?
  suggestedEdits?: RestroomSuggestion[];
  isSelected: boolean;
  isOnlyRestroom: boolean; // todo: rename -> confusing
  isAdmin?: boolean;
  onPress: () => void;
}

const RestroomItem: React.FC<RestroomItemProps> = ({
  placeId,
  floorId,
  locationId,
  restroom,
  suggestedEdits,
  isSelected,
  isOnlyRestroom,
  isAdmin = false,
  onPress,
}) => {
  // console.log('RestroomItem suggestedEdits:', JSON.stringify(suggestedEdits, null, 2));
  // console.log('RestroomItem restroom:', JSON.stringify(restroom, null, 2));
  // console.log('RestroomItem restroom:', restroom.gender, restroom.type);
  const navigation = useNavigation();
  const [addRestroomSuggestion, { loading, error, data }] = useMutation(ADD_RESTROOM_SUGGESTION, {
    onCompleted: () => {
      Alert.alert('Thank you!', 'Your submission has been sent.', [
        { text: 'Close', onPress: toggleRestroomModal }, // * hide restroom modal
      ]);
    },
    onError: () => {
      Alert.alert(
        isProduction
          ? t('common.error_alert_message')
          : `RestroomItem ADD_RESTROOM_SUGGESTION onError: ${error?.message} | ${error?.networkError?.result?.errors[0].message}`,
      );
    },
  });

  const [showRestroomModal, toggleRestroomModal] = useToggle();
  const [showSuggestedEditsModal, toggleSuggestedEditsModal] = useToggle();
  const { t } = useTranslation();

  const [imageWidths, setImageWidths] = useState<number[]>([]);
  // console.log('imageWidths:', JSON.stringify(imageWidths, null, 2));

  // ! cleansedRestroom has _id which shouldn't be in RestroomInput?
  const cleansedRestroom: RestroomInput = useMemo(() => {
    // console.log('cleansedRestroom useMemo called:');
    return getCleansedObject(restroom);
  }, []);
  // console.log('cleansedRestroom:', cleansedRestroom.gender, cleansedRestroom.type);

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
  const hasSuggestedEdits: boolean = suggestedEdits !== undefined && suggestedEdits.length >= 1;
  // console.log(gender, type, 'isAdmin', isAdmin, 'hasSuggestedEdits:', hasSuggestedEdits, suggestedEdits?.length);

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

  const onPressImage = (images: string[], initialIndex: number) => {
    navigation.navigate(routes.VIEW_IMAGES, { images, initialIndex });
  };

  const onPressAddRestroomInfo = () => {
    toggleRestroomModal(); // * show restroom modal
  };

  // * SAVE RESTROOM INFO IN RESTROOM MODAL (fixed setState ✅)
  const onPressDoneRestroomModal = (updatedRestroom: RestroomInput) => {
    // console.log('onPressDoneRestroomModal:', JSON.stringify(updatedRestroom, null, 2));
    Alert.alert('Submit', 'Are you sure you want to submit this info?', [
      { text: t('common.yes'), onPress: () => submitRestroomSuggestion(updatedRestroom) },
      { text: t('common.cancel'), style: 'cancel' },
    ]);
  };

  const submitRestroomSuggestion = async (updatedRestroom: RestroomInput) => {
    // todo: add POST mutation here
    const restroomSuggestion = {
      placeId,
      floorId,
      locationId: locationId,
      restroom: updatedRestroom,
      // restroom: { ...updatedRestroom },
    };
    // console.log('⭐️ submitRestroomSuggestion restroomSuggestion:', JSON.stringify(restroomSuggestion, null, 2));
    try {
      const result = await addRestroomSuggestion({ variables: { restroomSuggestion } });
      // console.log('🎉 submitRestroomSuggestion result', JSON.stringify(result, null, 2));
    } catch (err) {
      Alert.alert(
        isProduction
          ? t('common.error_alert_message')
          : `RestroomItem submitRestroomSuggestion error: ${error?.message} | ${error?.networkError?.result?.errors[0].message}`,
      );
    }
  };

  const onPressViewSuggestedEdits = () => {
    toggleSuggestedEditsModal(); // * show suggested edits modal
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
        <Label
          text={isSelected || isOnlyRestroom ? t(`common.${gender}`) : t(`common.${gender}`).split('')[0]}
          color={gender === 'male' ? fontColors.BLUE : gender === 'female' ? fontColors.DANGER : fontColors.PURPLE}
          wrapperStyle={styles.margin_right}
        />
        {type === 'private' && (
          <Text style={styles.margin_right}>
            {t(`common.${isSelected ? 'single_occupancy' : 'private'}`).toLowerCase()}
          </Text>
        )}
        {hasNoInfo ? (
          <View style={styles.no_info_wrapper}>
            {isAdmin ? (
              <Text>{t('rest_item.no_info')}</Text>
            ) : (
              <Button text={t('rest_item.add_info')} onPress={onPressAddRestroomInfo} />
            )}
          </View>
        ) : (
          <View style={styles.right_icons_wrapper}>
            {!isSelected && !isOnlyRestroom && (
              <View style={styles.fixture_icons_wrapper}>
                {isAdmin && hasSuggestedEdits && <Icon icon={'fact_check'} color={colors.PURPLE} />}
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
                {/* {(sink?.faucetCount > 0 || sink?.hasFaucet) && ( // todo: get rid of '?' after deleting old places without 'sink' object
                  <Icon icon={'sink'} color={colors.DARK_GRAY} iconStyle={styles.fixture_icon} />
                )} */}
                {hasRestroomImages && <Icon icon={'camera'} color={colors.LIGHT_GRAY} iconStyle={styles.camera_icon} />}
              </View>
            )}
            {!isOnlyRestroom && (
              <Icon
                icon={isSelected ? 'chevron_up' : 'chevron_down'}
                color={colors.DARK_GRAY}
                // iconStyle={{ borderColor: 'green', borderWidth: 1 }}
              />
            )}
          </View>
        )}
      </Pressable>

      {(isSelected || isOnlyRestroom) && (
        <>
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
                      {/* <IconText  // ! delete
                        icon={'fact_check'}
                        text={suggestedEdits?.length + ' ' + t('rest_item.suggested_edits')}
                        // text={`${urinal.standardCount} urinals`}
                        color={colors.RED}
                        isVisible={isAdmin && suggestedEdits?.length > 0}
                      /> */}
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
                {imageUrls.map((imageUrl, index, array) => {
                  return (
                    <Pressable
                      key={imageUrl}
                      onPress={() => onPressImage(array, index)}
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
            {!hasNoInfo && !isAdmin && (
              <View style={styles.suggestion_related_button_wrapper}>
                <Button
                  text={t('rest_item.suggest_an_edit')}
                  buttonType={'outlined'}
                  onPress={onPressAddRestroomInfo}
                />
              </View>
            )}
          </View>
          <Divider thicknessLevel="line" />
        </>
      )}

      {isAdmin && hasSuggestedEdits && (
        <View style={styles.suggestion_related_button_wrapper}>
          <Button
            text={suggestedEdits?.length + ' ' + t('rest_item.suggested_edits')}
            // theme={'danger'}
            onPress={onPressViewSuggestedEdits}
            textStyle={{ color: fontColors.WHITE }}
            buttonStyle={{ backgroundColor: colors.PURPLE }}
          />
        </View>
      )}

      {showRestroomModal && (
        <RestroomModal
          initialRestroom={cleansedRestroom}
          isVisible={showRestroomModal}
          isApprovedPlace
          isSuggestion
          onClose={toggleRestroomModal} // * close restroom modal
          onDone={onPressDoneRestroomModal}
        />
      )}

      {showSuggestedEditsModal && (
        <SuggestedEditsModal
          initialRestroom={cleansedRestroom}
          suggestedEdits={suggestedEdits}
          isVisible={showSuggestedEditsModal}
          onClose={toggleSuggestedEditsModal} // * close suggested edits modal
        />
      )}

      <LoadingModal isVisible={loading} opacity={0.5} />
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
    borderBottomWidth: 1,
  },
  top_pressable_content_pressed: {
    opacity: 0.25,
  },
  top_pressable_content_is_selected: {
    backgroundColor: colors.GRAY_LINE_1,
  },
  margin_right: {
    marginRight: 8,
  },
  no_info_wrapper: {
    flex: 1,
    alignItems: 'flex-end',
  },
  right_icons_wrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  fixture_icons_wrapper: {
    flexDirection: 'row',
    marginRight: 8,
  },
  fixture_icon: {
    marginRight: 8,
  },
  camera_icon: {
    marginHorizontal: 8,
  },

  restroom_details_wrapper: {
    marginBottom: 12,
    // borderColor: 'blue',
    // borderWidth: 5,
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
    // paddingTop: 12,
    // borderColor: 'red',
    // borderWidth: 1,
  },

  // * RESTROOM IMAGES
  horizontal_scrollable_images_content_wrapper: {
    // paddingVertical: 12,
    paddingHorizontal: 16,
    // borderColor: 'orange',
    // borderWidth: 5,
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

  // * SUGGEST AN EDIT / VIEW SUGGESTED EDITS BUTTON
  suggestion_related_button_wrapper: {
    alignItems: 'center',
    // justifyContent: 'center',
    // marginVertical: 24,
    marginTop: 16,
    marginBottom: 24,
    // marginHorizontal: 16,
    // borderColor: 'dodgerblue',
    // borderWidth: 5,
  },
});

export default RestroomItem;
