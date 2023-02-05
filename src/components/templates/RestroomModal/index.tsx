import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, View } from 'react-native';
import { Divider, IconButton, Label, Text } from '@atoms';
import { BottomButton, ImageInputList } from '@molecules';
import { FullscreenModal } from '@organisms';
import { colors } from '@constants';

type Fixture = 'toilet' | 'urinal';
type UrinalType = 'standard' | 'trough';
type ToiletType = 'standard' | 'accessible';
type Feature = UrinalType | ToiletType; // ! need better name to group these 3 words

type RestroomModalProps = {
  restroomIndex: number;
  initialRestroom: any;
  isVisible: boolean;
  onClose: () => void;
  onSave: (restroomIndex: number, restroom: any) => void;
};

const RestroomModal = ({ restroomIndex, initialRestroom, isVisible, onClose, onSave }: RestroomModalProps) => {
  const [restroom, setRestroom] = useState(
    initialRestroom.type === 'shared'
      ? {
          imageUrls: [...initialRestroom.imageUrls],
          // general: { ...initialRestroom.general },
          urinal: { ...initialRestroom.urinal },
          toilet: { ...initialRestroom.toilet },
          // sink: { ...initialRestroom.sink },
        }
      : {
          imageUrls: [...initialRestroom.imageUrls],
          // general: { ... initialRestroom.general },
          roomCount: initialRestroom.roomCount,
          urinal: { ...initialRestroom.urinal },
          toilet: { ...initialRestroom.toilet },
          // sink: { ... initialRestroom.sink },
        },
  );
  // console.log('RestroomModal restroom:', JSON.stringify(restroom, null, 2));

  const gender = initialRestroom.gender;
  const restroomType = initialRestroom.type;
  const isNotFemale = gender !== 'female';
  const isSharedRestroom = restroomType === 'shared';

  // * SHARED RESTROOM
  const onUpdateFixtureCount = (fixtureName: Fixture, fixtureType: Feature, amount: number) => {
    setRestroom((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      updatedInfo[fixtureName][`${fixtureType}Count`] += amount;
      return updatedInfo;
    });
  };

  // * PRIVATE RESTROOM
  const onUpdateRoomCount = (amount: number) => {
    setRestroom((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      updatedInfo.roomCount += amount;
      return updatedInfo;
    });
  };

  // * PRIVATE RESTROOM
  const onUpdateFixtureState = (fixtureName: Fixture, fixtureType: Feature) => {
    setRestroom((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const capitalizedFixtureName = fixtureName.charAt(0).toUpperCase() + fixtureName.slice(1);
      const capitalizedFixtureType = fixtureType.charAt(0).toUpperCase() + fixtureType.slice(1);
      updatedInfo[fixtureName][`has${capitalizedFixtureType}${capitalizedFixtureName}`] =
        !updatedInfo[fixtureName][`has${capitalizedFixtureType}${capitalizedFixtureName}`];
      return updatedInfo;
    });
  };

  // * add restroom image(s)
  const onAddImages = (imageUrls: string[]) => {
    setRestroom((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      updatedInfo.imageUrls.push(...imageUrls);
      return updatedInfo;
    });
  };

  // * delete restroom image
  const onDeleteImage = (selectedImageUrl: string) => {
    setRestroom((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      updatedInfo.imageUrls = prevInfo.imageUrls.filter((imageUrl) => imageUrl !== selectedImageUrl);
      return updatedInfo;
    });
  };

  // * replace restroom image
  const onReplaceImage = (prevImageUrl: string, newImageUrl: string) => {
    setRestroom((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const index = updatedInfo.imageUrls.indexOf(prevImageUrl);
      updatedInfo.imageUrls[index] = newImageUrl;
      return updatedInfo;
    });
  };

  // todo: add logic checking if order changed
  const onDragEndImageInput = (updatedImageUrls: string[]) => {
    setRestroom((prevInfo) => {
      return { ...prevInfo, imageUrls: updatedImageUrls };
    });
  };

  // todo: need to check if user has made any changes (only checking noInfo isn't enough)
  const onPressClose = () => {
    const { imageUrls, urinal, toilet } = restroom;
    const noImage = imageUrls.length === 0;
    const noUrinalInfo = isSharedRestroom
      ? urinal.standardCount === 0 && !urinal.hasTroughUrinal
      : !urinal.hasStandardUrinal && !urinal.hasTroughUrinal;
    const noToiletInfo = isSharedRestroom
      ? toilet.standardCount === 0 && toilet.accessibleCount === 0
      : !toilet.hasStandardToilet && !toilet.hasAccessibleToilet;
    const noInfo = noImage && noUrinalInfo && noToiletInfo;
    // * if no info has been added, close modal
    if (noInfo) {
      onClose();
      return;
    }
    // * if some info has already been added, alert user
    Alert.alert(
      'Discard unsaved changes?',
      "If you proceed, you will lose all the changes you've made. This cannot be undone.",
      [
        { text: 'Keep editing', onPress: () => console.log('Keep editing Pressed'), style: 'cancel' },
        { text: 'Lose changes', onPress: onClose }, // * close restroom modal
      ],
    );
  };

  const onPressSave = () => {
    onSave(restroomIndex, restroom); // * call function to save restroom in upper state
    onClose(); // * close restroom modal
  };

  const getGenderText = () => {
    return gender === 'male' ? "Men's" : gender === 'female' ? "Women's" : 'Unisex';
  };

  const getRestroomTypeText = () => {
    return isSharedRestroom ? 'Shared' : 'Private';
  };

  return (
    <FullscreenModal
      headerTitleText={`${getGenderText()} ${getRestroomTypeText()} Restroom Info`}
      headerRightButtonIcon={'clear'}
      isVisible={isVisible}
      onPressRightHeaderButton={onPressClose}
      hasMarginTop
    >
      <ScrollView
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        style={styles.vertical_scrollable_wrapper}
      >
        <View style={styles.photos_section_wrapper}>
          <Label text={'Photos'} wrapperStyle={styles.photos_section_label_wrapper} />
          <Text style={styles.photos_section_description_text}>
            Upload photos such as the restroom interior, toilets, urinals, sinks, and other notable amenities
          </Text>

          <ImageInputList
            imageUrls={restroom.imageUrls}
            onAddImages={onAddImages}
            onDeleteImage={onDeleteImage}
            onReplaceImage={onReplaceImage}
            onDragEndImageInput={onDragEndImageInput}
          />
        </View>

        <View style={styles.fixtures_section_wrapper}>
          <Label
            text={isSharedRestroom ? 'Fixture Details' : 'Room/Fixture Details'}
            textType={'label_large'}
            wrapperStyle={styles.fixtures_section_label_wrapper}
          />

          {!isSharedRestroom && (
            <>
              <View style={styles.room_count_row_wrapper}>
                <Label text={'Private rooms'} wrapperStyle={styles.room_label_wrapper} />
                <View style={styles.counter_wrapper}>
                  <IconButton
                    icon={'remove'}
                    isDisabled={restroom.roomCount === 0}
                    onPress={() => onUpdateRoomCount(-1)}
                  />
                  <Text style={styles.count_text}>{restroom.roomCount}</Text>
                  <IconButton
                    icon={'add'}
                    isDisabled={restroom.roomCount === 10}
                    onPress={() => onUpdateRoomCount(1)}
                  />
                </View>
              </View>
              <Divider isTransparent thicknessLevel={'thick'} />
            </>
          )}

          {isNotFemale && (
            <>
              <Label text={'Urinals'} wrapperStyle={styles.fixture_name_label_wrapper} />
              <View style={styles.fixture_type_and_count_rows_wrapper}>
                <View style={styles.fixture_type_and_count_row_wrapper}>
                  <Text style={styles.fixture_type_text}>Standard</Text>
                  {isSharedRestroom ? (
                    <View style={styles.counter_wrapper}>
                      <IconButton
                        icon={'remove'}
                        isDisabled={restroom.urinal?.standardCount === 0}
                        onPress={() => onUpdateFixtureCount('urinal', 'standard', -1)}
                      />
                      <Text style={styles.count_text}>{restroom.urinal?.standardCount}</Text>
                      <IconButton
                        icon={'add'}
                        isDisabled={restroom.urinal?.standardCount === 10}
                        onPress={() => onUpdateFixtureCount('urinal', 'standard', 1)}
                      />
                    </View>
                  ) : (
                    <Switch
                      value={restroom.urinal?.hasStandardUrinal}
                      onValueChange={() => onUpdateFixtureState('urinal', 'standard')}
                    />
                  )}
                </View>
                <Divider isTransparent />
                <View style={styles.fixture_type_and_count_row_wrapper}>
                  <Text style={styles.fixture_type_text}>Trough</Text>
                  <Switch
                    value={restroom.urinal?.hasTroughUrinal}
                    onValueChange={() => onUpdateFixtureState('urinal', 'trough')}
                  />
                </View>
              </View>
            </>
          )}

          <Divider isTransparent thicknessLevel={'thick'} />

          <Label text={'Toilets'} wrapperStyle={styles.fixture_name_label_wrapper} />
          <View style={styles.fixture_type_and_count_rows_wrapper}>
            <View style={styles.fixture_type_and_count_row_wrapper}>
              <Text style={styles.fixture_type_text}>Standard</Text>
              {isSharedRestroom ? (
                <View style={styles.counter_wrapper}>
                  <IconButton
                    icon={'remove'}
                    isDisabled={restroom.toilet?.standardCount === 0}
                    onPress={() => onUpdateFixtureCount('toilet', 'standard', -1)}
                  />
                  <Text style={styles.count_text}>{restroom.toilet?.standardCount}</Text>
                  <IconButton
                    icon={'add'}
                    isDisabled={restroom.toilet?.standardCount === 10}
                    onPress={() => onUpdateFixtureCount('toilet', 'standard', 1)}
                  />
                </View>
              ) : (
                <Switch
                  value={restroom.toilet?.hasStandardToilet}
                  onValueChange={() => onUpdateFixtureState('toilet', 'standard')}
                />
              )}
            </View>
            <Divider isTransparent />
            <View style={styles.fixture_type_and_count_row_wrapper}>
              <Text style={styles.fixture_type_text}>Accessible</Text>
              {isSharedRestroom ? (
                <View style={styles.counter_wrapper}>
                  <IconButton
                    icon={'remove'}
                    isDisabled={restroom.toilet?.accessibleCount === 0}
                    onPress={() => onUpdateFixtureCount('toilet', 'accessible', -1)}
                  />
                  <Text style={styles.count_text}>{restroom.toilet?.accessibleCount}</Text>
                  <IconButton
                    icon={'add'}
                    isDisabled={restroom.toilet?.accessibleCount === 10}
                    onPress={() => onUpdateFixtureCount('toilet', 'accessible', 1)}
                  />
                </View>
              ) : (
                <Switch
                  value={restroom.toilet?.hasAccessibleToilet}
                  onValueChange={() => onUpdateFixtureState('toilet', 'accessible')}
                />
              )}
            </View>
          </View>
        </View>
      </ScrollView>
      <BottomButton
        text={'Save'}
        // isDisabled={}
        onPress={onPressSave}
      />
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {},
  vertical_scrollable_content_wrapper: {
    paddingVertical: 24,
  },

  photos_section_wrapper: {
    marginBottom: 24,
  },
  photos_section_label_wrapper: {
    marginHorizontal: 16,
  },
  photos_section_description_text: {
    marginTop: 8,
    marginHorizontal: 16,
  },

  room_count_row_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  room_label_wrapper: {
    flex: 1,
  },
  counter_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  count_text: {
    marginHorizontal: 16,
    width: 30,
    textAlign: 'center',
  },

  fixtures_section_wrapper: {
    marginHorizontal: 16,
  },
  fixtures_section_label_wrapper: {
    marginBottom: 12,
  },
  fixture_name_label_wrapper: {
    marginBottom: 12,
  },
  fixture_type_and_count_rows_wrapper: {
    paddingLeft: 16,
    borderLeftColor: colors.GRAY_LINE_1,
    borderLeftWidth: 1,
  },
  fixture_type_and_count_row_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fixture_type_text: {
    flex: 1,
  },
});

export default RestroomModal;
