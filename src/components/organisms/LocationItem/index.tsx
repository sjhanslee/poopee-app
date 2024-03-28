import React, { useEffect, useMemo, useRef, useState, useTransition } from 'react';
import {
  Alert,
  Animated,
  Easing,
  Image,
  ImageBackground,
  LayoutAnimation,
  Pressable,
  ScrollView,
  StyleSheet,
  UIManager,
  View,
} from 'react-native';
import RestroomItem from '../RestroomItem';
import { Button, Divider, Icon, IconButton, Label, Text } from '@atoms';
import { IconText, RestroomFeatureIconList } from '@molecules';
import { Gender, RestroomInput, RestroomSuggestion, RestroomType } from '@types';
import { DEVICE_WIDTH, colors, defaultStyles, fontColors, isAndroid, isProduction } from '@constants';
import { getCleansedObject, getLocationRestroomFeatures } from '@utils';
import { useToggle, useTranslation } from '@hooks';
import TempLoadingImage from '@images/rectangle_gray.png';
import { useNavigation } from '@react-navigation/native';
import routes from '@routes';
import { RestroomModal, SuggestedEditsModal } from '@templates';
import { ADD_RESTROOM_SUGGESTION } from '@gql';
import { useMutation } from '@apollo/client';
import {
  Extrapolate,
  interpolate,
  measure,
  runOnUI,
  useAnimatedRef,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
// import Animated, { FadingTransition, SlideInLeft, SlideInUp, SlideOutUp } from 'react-native-reanimated';

// todo: rename component to LocationItem
// todo: make sure red underline in "onPress={() => onPressRestroom(genderAndRestroomType)}" is gone by the time React Navigation-related typescript is applied

const LOCATION_IMAGE_HEIGHT = 200;
const RESTROOM_IMAGE_HEIGHT = 150;
const DURATION = 200;
const DELAY = 200;

const toggleAnimation = {
  duration: 600,
  create: {
    duration: 400,
    delay: 200,
    property: LayoutAnimation.Properties.opacity,
    type: LayoutAnimation.Types.easeInEaseOut,
  },
  update: {
    duration: 400,
    delay: 200,
    property: LayoutAnimation.Properties.opacity,
    type: LayoutAnimation.Types.easeInEaseOut,
  },
  delete: {
    duration: 400,
    delay: 200,
    property: LayoutAnimation.Properties.opacity,
    type: LayoutAnimation.Types.easeInEaseOut,
  },
};

if (isAndroid && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface LocationItemProps {
  placeId: string;
  floorId: string;
  location: any; // todo: update type
  restroomSuggestions?: RestroomSuggestion[];
  isSelected: boolean;
  isSingleLocation: boolean; // * need this to hide chevron icons and disable Pressable with onPressItem
  isAdmin?: boolean;
  // todo: get rid of isSingleLocation prop and just use location.description === 'single_location'?? (but edge case is that description MIGHT not be 'single_location')
  onPress: () => void;
  onPressImage: (images: string[], initialIndex: number) => void;
}

const LocationItem: React.FC<LocationItemProps> = ({
  placeId,
  floorId,
  location,
  restroomSuggestions,
  isSelected,
  isSingleLocation,
  isAdmin = false,
  onPress,
  onPressImage,
}) => {
  const navigation = useNavigation();
  const [showRestroomModal, toggleRestroomModal] = useToggle();
  const [showSuggestedEditsModal, toggleSuggestedEditsModal] = useToggle();
  const { t } = useTranslation();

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

  // const [selectedRestroom, setSelectedRestroom] = useState<string | null>(null); // * 'male_shared' | 'male_private' | 'female_shared' | 'female_private' | 'unisex_shared' | 'unisex_private' | null
  // console.log('selectedRestroom:', selectedRestroom);
  const [selectedGender, setSelectedGender] = useState<Gender | null>(null); // 'male', 'female', 'unisex'
  const [selectedType, setSelectedType] = useState<RestroomType | null>(null); // 'shared', 'private'
  // console.log('selectedGender:', selectedGender, 'selectedType:', selectedType);
  const [restroomImageWidths, setRestroomImageWidths] = useState<number[]>([]);
  // console.log('selectedGender:', selectedGender);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const { _id: locationId, description, imageUrls, restrooms } = location;
  // console.log('restrooms:', JSON.stringify(restrooms, null, 2));
  const locationImageUrl = imageUrls[0];
  const genders: Gender[] = restrooms.reduce((accumulator, currentValue) => {
    if (!accumulator.includes(currentValue.gender) && accumulator.length < 3) {
      accumulator.push(currentValue.gender);
    }
    return accumulator;
  }, []);
  const selectedRestroomIndex: number = restrooms.findIndex(
    (restroom) => restroom.gender === selectedGender && restroom.type === selectedType,
  );
  const selectedRestroom = restrooms[selectedRestroomIndex];
  // console.log('restrooms:', restrooms);
  // console.log('selectedRestroomIndex:', selectedRestroomIndex);
  // console.log('LocationItem selectedRestroom:', JSON.stringify(selectedRestroom, null, 2));
  const restroomImageUrls: string[] | undefined = restrooms[selectedRestroomIndex]?.imageUrls;
  // console.log('restroomImageUrls:', JSON.stringify(restroomImageUrls, null, 2));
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
  // console.log('hasNoInfo:', hasNoInfo);
  // console.log('hasFixtures:', hasFixtures);
  // console.log('hasRestroomImages:', hasRestroomImages);
  const suggestedEdits = restroomSuggestions?.filter((suggestion) => {
    return suggestion.restroom.gender === selectedGender && suggestion.restroom.type === selectedType;
  });
  const hasSuggestedEdits: boolean = suggestedEdits !== undefined && suggestedEdits.length >= 1;

  // ! cleansedRestroom has _id which shouldn't be in RestroomInput?
  const cleansedRestroom: RestroomInput = useMemo(() => {
    // console.log('cleansedRestroom useMemo called:');
    if (selectedRestroom == null) return {};
    return getCleansedObject(selectedRestroom);
  }, [selectedRestroom]);
  // console.log(
  //   'cleansedRestroom:',
  //   JSON.stringify(cleansedRestroom, null, 2),
  //   cleansedRestroom.gender,
  //   cleansedRestroom.type,
  // );

  const genderHasBothSharedAndPrivateTypes =
    restrooms.some((restroom) => restroom.gender === selectedGender && restroom.type === 'shared') &&
    restrooms.some((restroom) => restroom.gender === selectedGender && restroom.type === 'private');
  // console.log('genderHasBothSharedAndPrivateTypes:', selectedGender, genderHasBothSharedAndPrivateTypes);

  // * get dimensions of images on mount
  useEffect(() => {
    if (restroomImageUrls == null) return;
    getRestroomImageWidths();
  }, [restroomImageUrls]);

  const getRestroomImageWidths = async () => {
    // console.log('getRestroomImageWidths:', restroomImageUrls);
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

  useEffect(() => {
    if (!locationId) {
      // console.log('NO LOCATION ID');
      return;
    }
    // console.log('YES LOCATION ID');
    // setSelectedGender(null);
    // setSelectedType(null);
  }, [locationId]);

  // const toggleItem = () => {
  //   console.log('toggleItem:');
  //   LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  //   setIsExpanded((currentState) => !currentState);
  // };

  // const onPressItem = () => {
  //   setSelectedRestroom(null);
  //   onPress();
  // };

  // * when pressing restroom item ('male_shared', 'male_private', 'female_shared', 'female_private', 'unisex_shared', OR 'unisex_private')
  // const onPressRestroom = (restroom: `${Gender}_${RestroomType}`) => {
  //   if (restroom !== selectedRestroom) {
  //     setSelectedRestroom(restroom); // * select
  //   } else {
  //     setSelectedRestroom(null); // * deselect
  //   }
  // };

  // * method 1
  const animationController = useRef(new Animated.Value(0)).current;
  const toggleRestroomItem = () => {
    console.log('toggleRestroomItem: isExpanded', isExpanded);
    const config = {
      duration: 300,
      toValue: isExpanded ? 0 : 1,
      useNativeDriver: true,
    };
    Animated.timing(animationController, config).start();
    LayoutAnimation.configureNext(
      toggleAnimation,
      () => {
        console.log('onAnimationDidEnd');
      },
      () => {
        console.log('onAnimationDidFail');
      },
    );
  };

  // * method 2
  // const open = useSharedValue(false);
  // // console.log('open:', open.value);
  // const progress = useDerivedValue(() => (open.value ? withTiming(1) : withTiming(0)));
  // const heightValue = useSharedValue(0);
  // const heightAnimationStyle = useAnimatedStyle(() => {
  //   // console.log('heightAnimationStyle:');
  //   return {
  //     height: interpolate(progress.value, [0, 1], [0, heightValue.value], Extrapolate.CLAMP),
  //   };
  // });
  // const restroomItemRef = useAnimatedRef<Animated.View>();

  // const heightValue = useSharedValue(0);
  // const heightAnimationStyle = useAnimatedStyle(() => {
  //   return {
  //     height: withTiming(heightValue.value, {
  //       duration: 2000,
  //     }),
  //   };
  // });

  const onPressGenderButton = (gender: Gender) => {
    toggleRestroomItem();
    setIsExpanded((currentState) => !currentState);
    setSelectedGender(selectedGender !== gender ? gender : null);
    const hasSharedRestroom = restrooms.some((restroom) => restroom.gender === gender && restroom.type === 'shared');
    setSelectedType(selectedGender === gender ? null : hasSharedRestroom ? 'shared' : 'private');

    // heightValue.value = 200;
    // heightValue.value = measure(restroomItemRef).height;
    // runOnUI(() => {
    //   'worklet';
    //   heightValue.value = measure(restroomItemRef).height;
    //   console.log('measure(restroomItemRef).height:', measure(restroomItemRef).height);
    //   // console.log(Platform.OS, measure(ref));
    // })();

    // * method 1
    // toggleItem();
  };

  const onPressRestroomImage = (images: string[], initialIndex: number) => {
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
    <View style={styles.location_item_wrapper}>
      <Pressable
        onPress={onPressImage}
        style={({ pressed }) => {
          return [
            {
              // borderColor: 'dodgerblue',
              // borderWidth: 5,
            },
            pressed ? styles.image_pressed : null,
          ];
        }}
      >
        <ImageBackground
          source={{ uri: locationImageUrl }}
          defaultSource={TempLoadingImage}
          resizeMode={'cover'}
          imageStyle={styles.location_image}
          style={{
            height: LOCATION_IMAGE_HEIGHT,
            // borderColor: 'orange',
            // borderWidth: 5,
          }}
        >
          <Label
            text={description}
            textType={'label_small'}
            hasShadow
            numberOfLines={3}
            color={fontColors.WHITE}
            wrapperStyle={styles.description_text}
          />
        </ImageBackground>
      </Pressable>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-end',
          padding: 8,
          borderColor: colors.GRAY_LINE_1,
          borderTopWidth: 1,
          // borderBottomWidth: 1,
          // borderColor: 'blue',
          // borderWidth: 5,
        }}
      >
        {genders.map((gender, index) => {
          // console.log('gender:', gender, 'selectedGender', selectedGender);
          return (
            <View key={index}>
              <IconButton
                icon={`gender_${gender}`}
                showDefaultIconColor
                onPress={() => onPressGenderButton(gender)}
                buttonStyle={{
                  marginHorizontal: 4,
                  borderColor: colors.GRAY_LINE_1,
                  borderWidth: 1,
                  borderRadius: 25,
                  backgroundColor: selectedGender === gender ? colors.PRIMARY : colors.WHITE,
                }}
              />
            </View>
          );
        })}
      </View>

      {selectedGender && (
        <Animated.View
          // ref={restroomItemRef}
          // entering={SlideInLeft.duration(DURATION).delay(DELAY)}
          // exiting={SlideOutUp.duration(DURATION).delay(DELAY)}
          // entering={SlideInUp.duration(DURATION).delay(DELAY)}
          // exiting={SlideOutUp.duration(DURATION).delay(DELAY)}
          // layout={FadingTransition.duration(DURATION + 2000).delay(1000)}
          style={[
            {
              // position: 'absolute',
              // right: 0,
              // width: '100%',
              // top: 0,
              // height: '100%',
              // height: 300,
              // minHeight: LOCATION_IMAGE_HEIGHT,
              // borderColor: colors.GRAY_LINE_1,
              // borderBottomWidth: 1,
              // borderColor: 'orange',
              // borderWidth: 5,
            },
            // heightAnimationStyle,
          ]}
        >
          {genderHasBothSharedAndPrivateTypes && (
            <View
              style={{
                flexDirection: 'row',
                // borderColor: colors.GRAY_LINE_1,
                // borderBottomWidth: 1,
              }}
            >
              <Button
                text="Shared"
                // buttonType="text"
                buttonShapeType="rectangle"
                buttonSizeType="small"
                theme={selectedType === 'shared' ? 'primary' : 'white'}
                onPress={() => setSelectedType('shared')}
                buttonStyle={{
                  flex: 1,
                  borderTopColor: selectedType === 'shared' ? colors.GRAY_LINE_1 : colors.WHITE,
                  borderTopWidth: 1,
                  borderBottomColor: selectedType === 'shared' ? colors.WHITE : colors.GRAY_LINE_1,
                  borderBottomWidth: 1,
                }}
              />
              <Button
                text="Private"
                // buttonType="text"
                buttonShapeType="rectangle"
                buttonSizeType="small"
                theme={selectedType === 'private' ? 'primary' : 'white'}
                onPress={() => setSelectedType('private')}
                buttonStyle={{
                  flex: 1,
                  borderTopColor: selectedType === 'private' ? colors.GRAY_LINE_1 : colors.WHITE,
                  borderTopWidth: 1,
                  borderBottomColor: selectedType === 'private' ? colors.WHITE : colors.GRAY_LINE_1,
                  borderBottomWidth: 1,
                  borderLeftColor: colors.GRAY_LINE_1,
                  borderLeftWidth: 1,
                }}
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
              {selectedType === 'private' && (
                <View style={styles.private_room_count_and_vertical_divider_wrapper}>
                  <IconText
                    icon={'door'}
                    text={
                      selectedRestroom?.roomCount +
                      ' ' +
                      t(`rest_item.private_room${selectedRestroom?.roomCount > 1 ? 's' : ''}`)
                    }
                    // text={selectedRestroom?.roomCount + ' ' + t(`rest_item.${selectedRestroom?.roomCount > 1 ? 'private_rooms' : 'private_room'}`)}
                    // text={`${selectedRestroom?.roomCount} private ${selectedRestroom?.roomCount === 1 ? 'room' : 'rooms'}`}
                    isVisible={selectedRestroom?.roomCount > 0}
                  />
                  <Divider isVertical thicknessLevel={'line'} />
                </View>
              )}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontal_scrollable_fixture_counts_content_wrapper}
                // style={{ borderColor: 'green', borderWidth: 5 }}
              >
                {selectedType === 'shared' && (
                  <>
                    <IconText
                      icon={'urinal_standard'}
                      text={
                        selectedRestroom?.urinal.standardCount +
                        ' ' +
                        t(`rest_item.urinal${selectedRestroom?.urinal.standardCount > 1 ? 's' : ''}`)
                      }
                      // text={`${selectedRestroom?.urinal.standardCount} urinals`}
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
                      // text={`${selectedRestroom?.toilet.standardCount} toilets`}
                      isVisible={selectedRestroom?.toilet.standardCount > 0}
                    />
                    <IconText
                      icon={'toilet_accessible'}
                      text={
                        selectedRestroom?.toilet.accessibleCount +
                        ' ' +
                        t(`rest_item.accessible_toilet${selectedRestroom?.toilet.accessibleCount > 1 ? 's' : ''}`)
                      }
                      // text={`${selectedRestroom?.toilet.accessibleCount} accessible toilets`}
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
                {selectedType === 'private' && (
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
                // theme={'danger'}
                onPress={onPressViewSuggestedEdits}
                textStyle={{ color: fontColors.WHITE }}
                buttonStyle={{ backgroundColor: colors.PURPLE }}
              />
            </View>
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
    </View>
  );
};

const styles = StyleSheet.create({
  location_item_wrapper: {
    // flex: 1,
    // flexDirection: 'row',
    backgroundColor: colors.WHITE,
    // ...defaultStyles.shadow_light,
    borderColor: colors.GRAY_LINE_1,
    // borderTopWidth: 1,
    borderBottomWidth: 1,
    overflow: 'hidden',
    // borderColor: 'green',
    // borderWidth: 5,
  },

  image_pressed: {
    opacity: 0.7,
  },
  location_image: {
    flex: 1,
    // width: '100%',
    height: '100%',
    // borderTopRightRadius: 20,
    // borderTopLeftRadius: 20,
    // borderColor: 'purple',
    // borderWidth: 5,
  },
  restroom_feature_icon_list_wrapper: {
    // position: 'absolute',
    // bottom: 0,
    // flex: 1,
    alignSelf: 'flex-start',
    // alignSelf: 'flex-end',
    padding: 8,
    backgroundColor: '#ffffffbd', // ! temp
    // borderTopRightRadius: 20,
    // borderTopLeftRadius: 20,
    // borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    // borderColor: 'yellow',
    // borderWidth: 5,
    // ...defaultStyles.shadow_darkest,
  },

  // todo: rename
  description_text_and_chevron_icon_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  description_text_and_chevron_icon_wrapper_pressed: {
    opacity: 0.25,
  },
  description_text: {
    flex: 1,
    alignItems: 'flex-end',
    // marginRight: 8,
    marginTop: 8,
    marginHorizontal: 8,
    marginBottom: 8,
    // bottom: 0,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  chevron_icon: {},

  // * RESTROOM IMAGES
  horizontal_scrollable_images_content_wrapper: {
    paddingTop: 12,
    // paddingVertical: 12,
    // paddingHorizontal: 8,
    paddingLeft: 8,
    paddingRight: 4,
    // paddingLeft: 16,
    // paddingRight: 64, // 8 + 48 + 8
    // borderColor: 'orange',
    // borderWidth: 1,
  },
  horizontal_scrollable_images_wrapper: {
    // borderColor: 'blue',
    // borderWidth: 1,
  },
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
    // borderColor: 'yellow',
    // borderWidth: 5,
  },
  private_room_count_and_vertical_divider_wrapper: {
    flexDirection: 'row',
  },
  horizontal_scrollable_fixture_counts_content_wrapper: {
    // paddingTop: 12,
    // borderColor: 'white',
    // borderWidth: 5,
  },

  no_info_wrapper: {
    alignSelf: 'center',
    marginVertical: 12,
    // borderColor: 'red',
    // borderWidth: 5,
  },

  // * SUGGEST AN EDIT / VIEW SUGGESTED EDITS BUTTON
  suggestion_related_button_wrapper: {
    alignItems: 'center',
    marginVertical: 12,
  },
});

export default LocationItem;
