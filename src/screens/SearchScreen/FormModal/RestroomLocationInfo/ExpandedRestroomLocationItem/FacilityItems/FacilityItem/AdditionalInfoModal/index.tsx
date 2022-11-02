import React, { forwardRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { FullscreenModal, NewFeatureItems, Text } from '@components';

// ! Work in progress

const TEMP_GENERAL_FEATURES = [
  { id: 1, name: 'key_required', imageUrl: '' },
  { id: 2, name: 'passcode_required', imageUrl: '' },
];

const TEMP_URINAL_FEATURES = [
  { id: 1, name: 'handicapped_urinal', imageUrl: '' },
  { id: 2, name: 'child_friendly_urinal', imageUrl: '' },
  { id: 3, name: 'urinal_partition', imageUrl: '' },
];

const TEMP_TOILET_FEATURES = [
  { id: 1, name: 'drinking_fountain', imageUrl: '' },
  { id: 2, name: 'emergency_call_box', imageUrl: '' },
  { id: 3, name: 'communal_sink', imageUrl: '' },
  { id: 4, name: 'bench', imageUrl: '' },
];

const TEMP_SINK_FEATURES = [
  { id: 1, name: 'handicapped_sink', imageUrl: '' },
  { id: 2, name: 'child_friendly_sink', imageUrl: '' },
  { id: 3, name: 'step_stool', imageUrl: '' },
  { id: 4, name: 'mirror', imageUrl: '' },
  { id: 5, name: 'soap', imageUrl: '' },
  { id: 6, name: 'hand_dryer', imageUrl: '' },
  { id: 7, name: 'paper_towel', imageUrl: '' },
  { id: 8, name: 'waste_receptacle', imageUrl: '' },
];

const TEMP_OTHER_FEATURES = [
  { id: 1, name: 'baby_changing_station', imageUrl: '' },
  { id: 2, name: 'adult_changing_station', imageUrl: '' },
  { id: 3, name: 'sanitary_disposal', imageUrl: '' },
  { id: 4, name: 'sharps_disposal', imageUrl: '' },
];

interface AdditionalInfoModalProps {
  gender: string;
  facilityType: string;
  facilityInfo: any;
  isVisible: boolean;
  toggleVisibility: () => void;
  updateRestroomLocationInfo: (locationIndex: number, name: string, value: any) => void;
}

const AdditionalInfoModal = ({
  gender,
  facilityType,
  facilityInfo,
  isVisible,
  toggleVisibility,
  updateRestroomLocationInfo,
}: AdditionalInfoModalProps) => {
  const [detailedRestroomFacilityInfo, setDetailedRestroomFacilityInfo] = useState({
    gender, // 'male' | 'female' | 'unisex' // ! male vs. mens
    facilityType, // 'public' | 'private'
    generalInfo: {
      isKeyRequired: false,
      isPasscodeRequired: false,
      whereToFindPasscode: '', // ? naming
      features: [], // 'shower_standard', 'shower_accessible', 'baby_changing_station', 'adult_changing_station', 'sanitary_disposal', 'sharps_disposal', 'attendant'
      problems: [], // { problemType: 'no_light', updatedDate: '0000-00-00T00:00:00Z' }, { problemType: 'slippery', updatedDate: '0000-00-00T00:00:00Z' }
    },
    fixturesInfo: {
      urinal: {
        standardCount: 0, // ! standardCount vs. bowlCount
        hasTroughUrinal: false, // ? move to features?
        hasHandicappedUrinal: false, // ? move to features?
        hasChildFriendlyUrinal: false, // ? move to features?
        features: [], // 'urinal_partition'
        problems: [],
      },
      toilet: {
        standardCount: 0, // ! standardSeatedToiletCount
        accessibleCount: 0, // ! accessibleSeatedToiletCount
        squatCount: 0, // ! squatToiletCount
        hasAmbulatoryStall: false, // ? move to features?
        hasChildFriendlyToilet: false, // ? move to features?
        features: [], // 'toilet_paper', 'bidet', 'plunger', 'seat_cover', 'seat_sanitizer', 'baby_keep'
        problems: [
          // { problemType: 'toilet_without_partition', count: 0, updatedDate: '0000-00-00T00:00:00Z' },
          // { problemType: 'toilet_with_faulty_lock', count: 0, updatedDate: '0000-00-00T00:00:00Z' },
          // { problemType: 'toilet_with_no_door', count: 0, updatedDate: '0000-00-00T00:00:00Z' },
          // { problemType: 'toilet_with_door_curtain', count: 0, updatedDate: '0000-00-00T00:00:00Z' },
          // { problemType: 'toilet_with_no_seat', count: 0, updatedDate: '0000-00-00T00:00:00Z' },
          // { problemType: 'toilet_with_broken_seat', count: 0, updatedDate: '0000-00-00T00:00:00Z' },
        ],
      },
      sink: {
        faucetCount: 0,
        hasHandicappedSink: false,
        hasChildFriendlySink: false,
        features: [], // 'step_stool', 'mirror', 'soap', 'hand_dryer', 'paper_towel', 'waste_receptacle'
        problems: [],
      },
    },
  });
  console.log('detailedRestroomFacilityInfo:', JSON.stringify(detailedRestroomFacilityInfo, null, 2));

  const onPressFeatureItem = (fixtureName: string, featureName: string) => {
    const isAlreadySelected = detailedRestroomFacilityInfo.fixturesInfo[fixtureName].features.includes(featureName);
    // * deselecting a feature
    if (isAlreadySelected) {
      const updatedFeatures = detailedRestroomFacilityInfo.fixturesInfo[fixtureName].features.filter(
        (feature) => feature !== featureName,
      );
      setDetailedRestroomFacilityInfo((prevInfo) => {
        return {
          ...prevInfo,
          fixturesInfo: {
            ...prevInfo.fixturesInfo,
            [fixtureName]: {
              ...prevInfo.fixturesInfo[fixtureName],
              features: updatedFeatures,
            },
          },
        };
      });
    }
    // * selecting a feature
    else {
      setDetailedRestroomFacilityInfo((prevInfo) => {
        return {
          ...prevInfo,
          fixturesInfo: {
            ...prevInfo.fixturesInfo,
            [fixtureName]: {
              ...prevInfo.fixturesInfo[fixtureName],
              features: [...prevInfo.fixturesInfo[fixtureName].features, featureName],
            },
          },
        };
      });
    }
  };

  const onPressDone = () => {
    //
    toggleVisibility();
  };

  return (
    <FullscreenModal
      headerTitleText={`${gender} ${facilityType} Features`}
      isVisible={isVisible}
      headerRightButtonText={'Done'}
      onPressRightHeaderButton={onPressDone}
      hasMarginTop
    >
      <ScrollView contentContainerStyle={styles.scroll_view_content_wrapper} style={styles.scroll_view_wrapper}>
        {/* <NewFeatureItems
          labelText={'General'}
          labelType={'label_large'}
          allFeatures={TEMP_GENERAL_FEATURES}
          currentFeatures={['key_required']}
          // category={}
          onPressItem={() => console.log('WORK ON THIS')}
          style={styles.feature_items_wrapper}
        />
        <NewFeatureItems
          labelText={'Urinals'}
          labelType={'label_large'}
          allFeatures={TEMP_URINAL_FEATURES}
          currentFeatures={['key_required']}
          // category={}
          onPressItem={() => console.log('WORK ON THIS')}
          style={styles.feature_items_wrapper}
        />
        <NewFeatureItems
          labelText={'General features'}
          allFeatures={TEMP_URINAL_FEATURES}
          currentFeatures={['key_required']}
          // category={}
          onPressItem={() => console.log('WORK ON THIS')}
          style={styles.feature_items_wrapper}
        />
        <NewFeatureItems
          labelText={'Toilets'}
          labelType={'label_large'}
          allFeatures={TEMP_TOILET_FEATURES}
          currentFeatures={['key_required']}
          // category={}
          onPressItem={() => console.log('WORK ON THIS')}
          style={styles.feature_items_wrapper}
        />
        <NewFeatureItems
          labelText={'Handwashing'} // ! naming
          labelType={'label_large'}
          allFeatures={TEMP_SINK_FEATURES}
          currentFeatures={['key_required']}
          // category={}
          onPressItem={() => console.log('WORK ON THIS')}
          style={styles.feature_items_wrapper}
        /> */}
        <NewFeatureItems
          labelText={'Features'} // ! naming
          allFeatures={TEMP_SINK_FEATURES}
          currentFeatures={detailedRestroomFacilityInfo.fixturesInfo.sink.features}
          // currentFeatures={facilityInfo.fixturesInfo.sink.features}
          category={'sink'}
          onPressItem={onPressFeatureItem}
          style={styles.feature_items_wrapper}
        />
        <NewFeatureItems
          labelText={'Others'}
          labelType={'label_large'}
          allFeatures={TEMP_OTHER_FEATURES}
          currentFeatures={['key_required']}
          // category={}
          onPressItem={() => console.log('WORK ON THIS')}
          style={styles.feature_items_wrapper}
        />
      </ScrollView>
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  scroll_view_content_wrapper: {
    paddingTop: 24,
    // backgroundColor: 'orange',
  },
  scroll_view_wrapper: {
    // backgroundColor: 'pink',
  },
  feature_items_wrapper: {
    marginBottom: 40,
  },
});

export default AdditionalInfoModal;
