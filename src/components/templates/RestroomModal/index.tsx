import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, View } from 'react-native';
import { Divider, IconButton, Label, Text } from '@atoms';
import { BottomButton, ImageInputList } from '@molecules';
import { FullscreenModal } from '@organisms';
import { RestroomInput } from '@types';
import { colors } from '@constants';
import { useTranslation } from '@hooks';

// todo (after MVP): get rid of TypeScript-related red underlines

type Fixture = 'toilet' | 'urinal' | 'sink';
type UrinalType = 'standard' | 'trough';
type ToiletType = 'standard' | 'accessible';
type AllRestroomFeature = UrinalType | ToiletType | 'faucet'; // ! need better name to group these 4 words
type CountableRestroomFeature = Exclude<AllRestroomFeature, 'trough'>;

interface RestroomModalProps {
  initialRestroom: RestroomInput;
  restroomIndex: number;
  isVisible: boolean;
  onClose: () => void;
  onDone: (restroomIndex: number, restroom: RestroomInput) => void;
}

const RestroomModal = ({ initialRestroom, restroomIndex, isVisible, onClose, onDone }: RestroomModalProps) => {
  const { t } = useTranslation();

  const [restroom, setRestroom] = useState<RestroomInput>({
    gender: initialRestroom.gender, // * will not change
    type: initialRestroom.type, // * will not change
    imageUrls: [...initialRestroom.imageUrls],
    // general: { ... initialRestroom.general },
    roomCount: initialRestroom.roomCount,
    urinal: { ...initialRestroom.urinal },
    toilet: { ...initialRestroom.toilet },
    sink: { ...initialRestroom.sink },
  });
  // console.log('RestroomModal restroom:', JSON.stringify(restroom, null, 2));

  const isNotFemale = restroom.gender !== 'female';
  const isSharedRestroom = restroom.type === 'shared';

  // * SHARED RESTROOM (fixed setState ✅)
  const onUpdateFixtureCount = (fixture: Fixture, feature: CountableRestroomFeature, amount: number) => {
    setRestroom((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const updatedFixture = { ...prevInfo[fixture] };
      updatedFixture[`${feature}Count`] += amount;
      updatedInfo[fixture] = updatedFixture;
      return updatedInfo;
    });
  };

  // * PRIVATE RESTROOM (fixed setState ✅)
  const onUpdateRoomCount = (amount: number) => {
    setRestroom((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      updatedInfo.roomCount += amount;
      return updatedInfo;
    });
  };

  // * PRIVATE RESTROOM (fixed setState ✅)
  const onUpdateFixtureState = (fixture: Fixture, feature: AllRestroomFeature) => {
    setRestroom((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const capitalizedFixture = fixture.charAt(0).toUpperCase() + fixture.slice(1); // Toilet, Urinal
      const capitalizedFeature = feature.charAt(0).toUpperCase() + feature.slice(1); // Standard, Accessible, Trough
      const updatedFixture = { ...prevInfo[fixture] };
      // todo: refactor
      const hasFeatureFixture =
        fixture === 'sink' ? `has${capitalizedFeature}` : `has${capitalizedFeature}${capitalizedFixture}`;
      updatedFixture[hasFeatureFixture] = !updatedFixture[hasFeatureFixture];
      updatedInfo[fixture] = updatedFixture;
      return updatedInfo;
    });
  };

  // * add restroom image(s) (fixed setState ✅)
  const onAddImages = (imageUrls: string[]) => {
    setRestroom((prevInfo) => {
      return { ...prevInfo, imageUrls: [...prevInfo.imageUrls, ...imageUrls] };
    });
  };

  // * delete restroom image (fixed setState ✅)
  const onDeleteImage = (selectedImageUrl: string) => {
    setRestroom((prevInfo) => {
      return { ...prevInfo, imageUrls: prevInfo.imageUrls.filter((imageUrl) => imageUrl !== selectedImageUrl) };
    });
  };

  // * replace restroom image (fixed setState ✅)
  const onReplaceImage = (prevImageUrl: string, newImageUrl: string) => {
    setRestroom((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const imageIndex = prevInfo.imageUrls.indexOf(prevImageUrl);
      const updatedImageUrls = [...prevInfo.imageUrls];
      updatedImageUrls[imageIndex] = newImageUrl;
      updatedInfo.imageUrls = updatedImageUrls;
      return updatedInfo;
    });
  };

  // todo: add logic checking if order changed
  const onDragEndImageInput = (updatedImageUrls: string[]) => {
    setRestroom((prevInfo) => {
      return { ...prevInfo, imageUrls: updatedImageUrls };
    });
  };

  // todo: need to check if user has made any changes (only checking noAddedInfo isn't enough)
  const onPressClose = () => {
    const { imageUrls, urinal, toilet } = restroom;
    const noImage = imageUrls.length === 0;
    const noUrinalInfo = isSharedRestroom
      ? urinal.standardCount === 0 && !urinal.hasTroughUrinal
      : !urinal.hasStandardUrinal && !urinal.hasTroughUrinal;
    const noToiletInfo = isSharedRestroom
      ? toilet.standardCount === 0 && toilet.accessibleCount === 0
      : !toilet.hasStandardToilet && !toilet.hasAccessibleToilet;
    const noAddedInfo = noImage && noUrinalInfo && noToiletInfo;
    // * if no info has been added, close modal
    if (noAddedInfo) {
      onClose();
      return;
    }
    // * if some info has already been added, alert user
    Alert.alert(t('common.close_with_info_added_alert_title'), t('common.close_with_info_added_alert_subtitle'), [
      { text: t('common.keep_editing'), style: 'cancel' },
      { text: t('common.lose_changes'), onPress: onClose }, // * close restroom modal
    ]);
  };

  const onPressDone = () => {
    onDone(restroomIndex, restroom); // * call function to save restroom in upper state
    onClose(); // * close restroom modal
  };

  return (
    <FullscreenModal
      headerTitleText={t(`restroom_modal.${restroom.gender}_${restroom.type}_restroom_info`)}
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
          <Label text={t('restroom_modal.photos')} wrapperStyle={styles.photos_section_label_wrapper} />
          <Text style={styles.photos_section_description_text}>{t('restroom_modal.photos_description')}</Text>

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
            text={isSharedRestroom ? t('restroom_modal.fixture_details') : t('restroom_modal.room_and_fixture_details')}
            textType={'label_large'}
            wrapperStyle={styles.fixtures_section_label_wrapper}
          />

          {!isSharedRestroom && (
            <>
              <View style={styles.room_count_row_wrapper}>
                <Label text={t('restroom_modal.private_rooms')} wrapperStyle={styles.room_label_wrapper} />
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

          <Label text={t('restroom_modal.toilets')} wrapperStyle={styles.fixture_name_label_wrapper} />
          <View style={styles.fixture_type_and_count_rows_wrapper}>
            <View style={styles.fixture_type_and_count_row_wrapper}>
              <Text style={styles.fixture_type_text}>{t('common.standard')}</Text>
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
              <Text style={styles.fixture_type_text}>{t('common.accessible')}</Text>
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

          {isNotFemale && (
            <>
              <Divider isTransparent thicknessLevel={'thick'} />

              <Label text={t('restroom_modal.urinals')} wrapperStyle={styles.fixture_name_label_wrapper} />
              <View style={styles.fixture_type_and_count_rows_wrapper}>
                <View style={styles.fixture_type_and_count_row_wrapper}>
                  <Text style={styles.fixture_type_text}>{t('common.standard')}</Text>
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
                  <Text style={styles.fixture_type_text}>{t('common.trough')}</Text>
                  <Switch
                    value={restroom.urinal?.hasTroughUrinal}
                    onValueChange={() => onUpdateFixtureState('urinal', 'trough')}
                  />
                </View>
              </View>
            </>
          )}

          <Divider isTransparent thicknessLevel={'thick'} />

          <View style={styles.fixture_type_and_count_row_wrapper}>
            <Label text={t('restroom_modal.sinks')} wrapperStyle={styles.fixture_type_text} />
            {isSharedRestroom ? (
              <View style={styles.counter_wrapper}>
                <IconButton
                  icon={'remove'}
                  isDisabled={restroom.sink?.faucetCount === 0}
                  onPress={() => onUpdateFixtureCount('sink', 'faucet', -1)}
                />
                <Text style={styles.count_text}>{restroom.sink?.faucetCount}</Text>
                <IconButton
                  icon={'add'}
                  isDisabled={restroom.sink?.faucetCount === 10}
                  onPress={() => onUpdateFixtureCount('sink', 'faucet', 1)}
                />
              </View>
            ) : (
              <Switch value={restroom.sink?.hasFaucet} onValueChange={() => onUpdateFixtureState('sink', 'faucet')} />
            )}
          </View>
        </View>
      </ScrollView>
      <BottomButton
        text={t('common.done')}
        // isDisabled={}
        onPress={onPressDone}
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
