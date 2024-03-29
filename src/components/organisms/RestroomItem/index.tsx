import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  Image,
  LayoutAnimation,
  Pressable,
  ScrollView,
  StyleSheet,
  UIManager,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useMutation } from '@apollo/client';
import { Button, Divider, IconButton, Text } from '@atoms';
import { IconText } from '@molecules';
import { RestroomModal, SuggestedEditsModal } from '@templates';
import { colors, fontColors, isAndroid, isProduction } from '@constants';
import { Gender, RestroomInput, RestroomSuggestion, RestroomType } from '@types';
import { getCleansedObject } from '@utils';
import { ADD_RESTROOM_SUGGESTION } from '@gql';
import { useToggle, useTranslation } from '@hooks';
import routes from '@routes';
import TempLoadingImage from '@images/rectangle_gray.png';

const RESTROOM_IMAGE_HEIGHT = 150;
const DURATION = 400;
const DELAY = 200;

const toggleAnimation = {
  duration: 600,
  create: {
    duration: DURATION,
    delay: DELAY,
    property: LayoutAnimation.Properties.opacity,
    type: LayoutAnimation.Types.easeInEaseOut,
  },
  update: {
    duration: DURATION,
    delay: DELAY,
    property: LayoutAnimation.Properties.opacity,
    type: LayoutAnimation.Types.easeInEaseOut,
  },
  delete: {
    duration: DURATION,
    delay: DELAY,
    property: LayoutAnimation.Properties.opacity,
    type: LayoutAnimation.Types.easeInEaseOut,
  },
};

if (isAndroid && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface RestroomItemProps {
  placeId: string;
  floorId: string;
  locationId: string;
  restrooms: RestroomInput[];
  restroomSuggestions?: RestroomSuggestion[];
  keepExpanded?: boolean;
  isAdmin?: boolean;
}

const RestroomItem: React.FC<RestroomItemProps> = ({
  placeId,
  floorId,
  locationId,
  restrooms,
  restroomSuggestions,
  keepExpanded,
  isAdmin = false,
}) => {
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

  const navigation = useNavigation();
  const [showRestroomModal, toggleRestroomModal] = useToggle();
  const [showSuggestedEditsModal, toggleSuggestedEditsModal] = useToggle();
  const { t } = useTranslation();

  const [selectedGender, setSelectedGender] = useState<Gender | null>(null); // 'male', 'female', 'unisex'
  const [selectedType, setSelectedType] = useState<RestroomType | null>(null); // 'shared', 'private'
  const [restroomImageWidths, setRestroomImageWidths] = useState<number[]>([]);

  const genders: Gender[] = restrooms.reduce((accumulator: Gender[], currentValue) => {
    if (!accumulator.includes(currentValue.gender) && accumulator.length < 3) {
      accumulator.push(currentValue.gender);
    }
    return accumulator;
  }, []);
  const selectedRestroomIndex: number = restrooms.findIndex(
    (restroom) => restroom.gender === selectedGender && restroom.type === selectedType,
  );
  const selectedRestroom = restrooms[selectedRestroomIndex];
  const restroomImageUrls: string[] | undefined = selectedRestroom?.imageUrls;
  const hasFixtures: boolean =
    selectedRestroom?.roomCount ||
    selectedRestroom?.toilet.standardCount ||
    selectedRestroom?.toilet.accessibleCount ||
    selectedRestroom?.toilet.hasStandardToilet ||
    selectedRestroom?.toilet.hasAccessibleToilet ||
    selectedRestroom?.urinal.standardCount ||
    selectedRestroom?.urinal.hasStandardUrinal ||
    selectedRestroom?.urinal.hasTroughUrinal;
  const hasRestroomImages: boolean = restroomImageUrls != null && restroomImageUrls.length > 0;
  const hasNoInfo: boolean = !(hasFixtures || hasRestroomImages);
  const suggestedEdits = restroomSuggestions?.filter((suggestion) => {
    return suggestion.restroom.gender === selectedGender && suggestion.restroom.type === selectedType;
  });
  const hasSuggestedEdits: boolean = suggestedEdits !== undefined && suggestedEdits.length >= 1;
  const genderHasBothSharedAndPrivateTypes =
    restrooms.some((restroom) => restroom.gender === selectedGender && restroom.type === 'shared') &&
    restrooms.some((restroom) => restroom.gender === selectedGender && restroom.type === 'private');

  // ! cleansedRestroom has _id which shouldn't be in RestroomInput?
  const cleansedRestroom: RestroomInput = useMemo(() => {
    if (selectedRestroom == null) return {};
    return getCleansedObject(selectedRestroom);
  }, [selectedRestroom]);

  // * get dimensions of images on mount
  useEffect(() => {
    if (restroomImageUrls == null) return;
    getRestroomImageWidths();
  }, [restroomImageUrls]);

  useEffect(() => {
    if (!locationId) {
      return;
    }
    resetSelectedGenderAndType();
  }, [locationId]);

  // * for PlaceDetailsContent, if place has one gender, expand RestroomItem
  useEffect(() => {
    if (keepExpanded && restrooms.length > 0) {
      setSelectedGender(genders[0]);
      setSelectedType(restrooms[0].type);
    }
  }, [keepExpanded, restrooms]);

  const getRestroomImageWidths = async () => {
    if (restroomImageUrls == null) return;
    const widths = await Promise.all(
      restroomImageUrls.map((imageUrl) => {
        return new Promise((resolve, reject) => {
          Image.getSize(
            imageUrl,
            (width, height) => {
              // * round up to 2 decimal places and then convert back to number
              const imageWidth = parseFloat(((width * RESTROOM_IMAGE_HEIGHT) / height).toFixed(2));
              resolve(imageWidth);
            },
            reject,
          );
        });
      }),
    );
    setRestroomImageWidths(widths as number[]);
  };

  const onPressRestroomImage = (images: string[], initialIndex: number) => {
    navigation.navigate(routes.VIEW_IMAGES, { images, initialIndex });
  };

  // * method 1
  const animationController = useRef(new Animated.Value(0)).current;
  const layoutAnimateRestroomItem = () => {
    const config = {
      duration: 300,
      toValue: selectedGender ? 0 : 1,
      useNativeDriver: true,
    };
    Animated.timing(animationController, config).start();
    LayoutAnimation.configureNext(
      toggleAnimation,
      () => {
        // console.log('onAnimationDidEnd');
      },
      () => {
        // console.log('onAnimationDidFail');
      },
    );
  };

  const onPressGenderButton = (gender: Gender) => {
    layoutAnimateRestroomItem(); // ! temporarily commented out
    setSelectedGender(selectedGender !== gender ? gender : null);
    const hasSharedRestroom = restrooms.some((restroom) => restroom.gender === gender && restroom.type === 'shared');
    setSelectedType(selectedGender === gender ? null : hasSharedRestroom ? 'shared' : 'private');
  };

  const onPressAddRestroomInfo = () => {
    toggleRestroomModal(); // * show restroom modal
  };

  // * SAVE RESTROOM INFO IN RESTROOM MODAL (fixed setState ✅)
  const onPressDoneRestroomModal = (updatedRestroom: RestroomInput) => {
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

  const resetSelectedGenderAndType = () => {
    layoutAnimateRestroomItem();
    setSelectedGender(null);
    setSelectedType(null);
  };

  return (
    <>
      <View style={styles.genders_wrapper}>
        {genders.map((gender, index) => {
          return (
            <View key={index}>
              <IconButton
                icon={`gender_${gender}`}
                showDefaultIconColor
                onPress={keepExpanded ? null : () => onPressGenderButton(gender)}
                buttonStyle={[
                  styles.gender_button,
                  { backgroundColor: selectedGender === gender && !keepExpanded ? colors.PRIMARY : colors.WHITE },
                ]}
              />
            </View>
          );
        })}
      </View>
      {(selectedGender !== null || keepExpanded) && (
        <Animated.View style={styles.images_and_fixture_counts_wrapper}>
          {genderHasBothSharedAndPrivateTypes && (
            <View style={styles.restroom_type_buttons_wrapper}>
              <Button
                text="Shared"
                buttonShapeType="rectangle"
                buttonSizeType="small"
                theme={selectedRestroom.type === 'shared' ? 'primary' : 'white'}
                onPress={() => setSelectedType('shared')}
                buttonStyle={[
                  styles.restroom_type_button,
                  {
                    borderTopColor: selectedRestroom.type === 'shared' ? colors.GRAY_LINE_1 : colors.WHITE,
                    borderBottomColor: selectedRestroom.type === 'shared' ? colors.WHITE : colors.GRAY_LINE_1,
                  },
                ]}
              />
              <Button
                text="Private"
                buttonShapeType="rectangle"
                buttonSizeType="small"
                theme={selectedRestroom.type === 'private' ? 'primary' : 'white'}
                onPress={() => setSelectedType('private')}
                buttonStyle={[
                  styles.restroom_type_button,
                  {
                    borderTopColor: selectedRestroom.type === 'private' ? colors.GRAY_LINE_1 : colors.WHITE,
                    borderBottomColor: selectedRestroom.type === 'private' ? colors.WHITE : colors.GRAY_LINE_1,
                    borderLeftColor: colors.GRAY_LINE_1,
                    borderLeftWidth: 1,
                  },
                ]}
              />
            </View>
          )}
          {hasRestroomImages && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontal_scrollable_images_content_wrapper}
              style={styles.horizontal_scrollable_images_wrapper}
            >
              {restroomImageUrls?.map((imageUrl, index, array) => {
                return (
                  <Pressable
                    key={imageUrl}
                    onPress={() => onPressRestroomImage(array, index)}
                    style={({ pressed }) => {
                      return [styles.pressable_image_text_content, pressed && styles.image_pressed];
                    }}
                  >
                    <Image
                      source={{ uri: imageUrl }}
                      defaultSource={TempLoadingImage}
                      resizeMode={'cover'}
                      style={[styles.image, { width: restroomImageWidths[index] }]}
                    />
                  </Pressable>
                );
              })}
            </ScrollView>
          )}
          {hasFixtures && (
            <View style={styles.private_room_count_and_horizontal_scrollable_fixture_info_wrapper}>
              {selectedRestroom.type === 'private' && (
                <View style={styles.private_room_count_and_vertical_divider_wrapper}>
                  <IconText
                    icon={'door'}
                    text={
                      selectedRestroom?.roomCount +
                      ' ' +
                      t(`rest_item.private_room${selectedRestroom?.roomCount > 1 ? 's' : ''}`)
                    }
                    isVisible={selectedRestroom?.roomCount > 0}
                  />
                  <Divider isVertical thicknessLevel={'line'} />
                </View>
              )}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontal_scrollable_fixture_counts_content_wrapper}
              >
                {selectedRestroom.type === 'shared' && (
                  <>
                    <IconText
                      icon={'urinal_standard'}
                      text={
                        selectedRestroom?.urinal.standardCount +
                        ' ' +
                        t(`rest_item.urinal${selectedRestroom?.urinal.standardCount > 1 ? 's' : ''}`)
                      }
                      isVisible={selectedRestroom?.urinal.standardCount > 0}
                    />
                    <IconText
                      icon={'urinal_trough'}
                      text={t('rest_item.trough_urinal')}
                      isVisible={selectedRestroom?.urinal.hasTroughUrinal}
                    />
                    <IconText
                      icon={'toilet_standard'}
                      text={
                        selectedRestroom?.toilet.standardCount +
                        ' ' +
                        t(`rest_item.toilet${selectedRestroom?.toilet.standardCount > 1 ? 's' : ''}`)
                      }
                      isVisible={selectedRestroom?.toilet.standardCount > 0}
                    />
                    <IconText
                      icon={'toilet_accessible'}
                      text={
                        selectedRestroom?.toilet.accessibleCount +
                        ' ' +
                        t(`rest_item.accessible_toilet${selectedRestroom?.toilet.accessibleCount > 1 ? 's' : ''}`)
                      }
                      isVisible={selectedRestroom?.toilet.accessibleCount > 0}
                    />
                    <IconText
                      icon={'sink'}
                      text={
                        selectedRestroom?.sink?.faucetCount +
                        ' ' +
                        t(`rest_item.faucet${selectedRestroom?.sink?.faucetCount > 1 ? 's' : ''}`)
                      } // todo: get rid of '?' after deleting old places without 'sink' object
                      isVisible={selectedRestroom?.sink?.faucetCount > 0} // todo: get rid of '?' after deleting old places without 'sink' object
                    />
                  </>
                )}
                {selectedRestroom.type === 'private' && (
                  <>
                    <IconText
                      icon={'urinal_standard'}
                      text={t('rest_item.urinal')}
                      isVisible={selectedRestroom?.urinal.hasStandardUrinal}
                    />
                    <IconText
                      icon={'urinal_trough'}
                      text={t('rest_item.trough_urinal')}
                      isVisible={selectedRestroom?.urinal.hasTroughUrinal}
                    />
                    <IconText
                      icon={'toilet_standard'}
                      text={t('rest_item.toilet')}
                      isVisible={selectedRestroom?.toilet.hasStandardToilet}
                    />
                    <IconText
                      icon={'toilet_accessible'}
                      text={t('rest_item.accessible_toilet')}
                      isVisible={selectedRestroom?.toilet.hasAccessibleToilet}
                    />
                    <IconText
                      icon={'sink'}
                      text={t('rest_item.faucet')}
                      isVisible={selectedRestroom?.sink?.hasFaucet} // todo: get rid of '?' after deleting old places without 'sink' object
                    />
                  </>
                )}
              </ScrollView>
            </View>
          )}
          {selectedRestroom && hasNoInfo && (
            <View style={styles.no_info_wrapper}>
              {isAdmin ? (
                <Text>{t('rest_item.no_info')}</Text>
              ) : (
                <Button text={t('rest_item.add_info')} iconLeft="add" onPress={onPressAddRestroomInfo} />
              )}
            </View>
          )}
          {!hasNoInfo && !isAdmin && (
            <View style={styles.suggestion_related_button_wrapper}>
              <Button
                text={t('rest_item.suggest_an_edit')}
                buttonType={'outlined'}
                theme="dark_gray"
                onPress={onPressAddRestroomInfo}
              />
            </View>
          )}
          {isAdmin && hasSuggestedEdits && (
            <View style={styles.suggestion_related_button_wrapper}>
              <Button
                text={suggestedEdits?.length + ' ' + t('rest_item.suggested_edits')}
                onPress={onPressViewSuggestedEdits}
                textStyle={{ color: fontColors.WHITE }}
                buttonStyle={{ backgroundColor: colors.PURPLE }}
              />
            </View>
          )}
          {!keepExpanded && (
            <IconButton
              icon={'chevron_up'}
              buttonType="text"
              onPress={resetSelectedGenderAndType}
              pressableStyle={styles.chevron_up_button}
            />
          )}
        </Animated.View>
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

      {showSuggestedEditsModal && suggestedEdits && (
        <SuggestedEditsModal
          initialRestroom={cleansedRestroom}
          suggestedEdits={suggestedEdits}
          isVisible={showSuggestedEditsModal}
          onClose={toggleSuggestedEditsModal} // * close suggested edits modal
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  genders_wrapper: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 8,
    borderColor: colors.GRAY_LINE_1,
    borderTopWidth: 1,
  },
  gender_button: {
    marginHorizontal: 4,
    borderColor: colors.GRAY_LINE_1,
    borderWidth: 1,
    borderRadius: 25,
  },
  images_and_fixture_counts_wrapper: {},
  restroom_type_buttons_wrapper: {
    flexDirection: 'row',
  },
  restroom_type_button: {
    flex: 1,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },

  image_pressed: {
    opacity: 0.7,
  },

  // * RESTROOM IMAGES
  horizontal_scrollable_images_content_wrapper: {
    paddingTop: 12,
    paddingRight: 4,
    paddingLeft: 8,
  },
  horizontal_scrollable_images_wrapper: {},
  pressable_image_text_content: {
    marginRight: 4,
  },
  image: {
    height: RESTROOM_IMAGE_HEIGHT,
    borderRadius: 15,
  },

  // * FIXTURE COUNTS
  private_room_count_and_horizontal_scrollable_fixture_info_wrapper: {
    flexDirection: 'row',
    paddingTop: 12,
  },
  private_room_count_and_vertical_divider_wrapper: {
    flexDirection: 'row',
  },
  horizontal_scrollable_fixture_counts_content_wrapper: {},

  no_info_wrapper: {
    alignSelf: 'center',
    marginVertical: 12,
  },

  // * SUGGEST AN EDIT / VIEW SUGGESTED EDITS BUTTON
  suggestion_related_button_wrapper: {
    alignItems: 'center',
    marginVertical: 12,
  },

  chevron_up_button: {
    position: 'absolute',
    right: 12,
    bottom: 12,
  },
});

export default RestroomItem;
