import React, { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Button, FullscreenModal, IconButton, Label, Text } from '@components';
import BasicFixturesInfo from './BasicFixturesInfo';
import AdditionalInfoModal from './AdditionalInfoModal';
import { colors, fontColors } from '@constants';

interface FacilityItemProps {
  gender: 'mens' | 'womens' | 'unisex';
  facilityType: 'public' | 'private';
  isSelected: boolean;
  locationIndex: number;
  currentFacilities: any;
  facilityInfo: any;
  facilityIndex: number;
  updateRestroomLocationInfo: (locationIndex: number, name: string, value: any) => void;
  onPress: any;
}

const FacilityItem = ({
  gender,
  facilityType,
  isSelected,
  locationIndex,
  currentFacilities,
  facilityInfo,
  facilityIndex,
  updateRestroomLocationInfo,
  onPress,
}: FacilityItemProps) => {
  console.log('FacilityItem', gender, facilityType, isSelected);
  const [showBasicFixturesInfo, setShowBasicFixturesInfo] = useState<boolean>(false);
  const [showAdditionalInfoModal, setShowAdditionalInfoModal] = useState<boolean>(false);
  // const [fixturesInfo, setFixturesInfo] = useState({});

  const getGenderText = () => {
    switch (gender) {
      case 'mens':
        return "Men's";
      case 'womens':
        return "Women's";
      case 'unisex':
        return 'Unisex';
      // default: // do nothing
      //   break;
    }
  };

  const toggleBasicFixturesInfoVisibility = () => {
    setShowBasicFixturesInfo((prevState) => !prevState);
  };

  const toggleAdditionalInfoModalVisibility = () => {
    setShowAdditionalInfoModal((prevState) => !prevState);
  };

  // const toggleBasicFixturesInfoVisibility = useCallback(() => {
  //   setShowBasicFixturesInfo((prevState) => !prevState);
  // }, [showBasicFixturesInfo]);

  // useEffect(() => {
  //   if (!isSelected) {
  //     console.log('🙂UNSELECTED');
  //     toggleBasicFixturesInfoVisibility();
  //   } else {
  //     console.log('❌ELSE');
  //   }
  // }, [isSelected, toggleBasicFixturesInfoVisibility]);

  return (
    <View style={styles.restroom_facility_item_wrapper}>
      <View style={styles.restroom_facility_button_wrapper}>
        <Pressable
          onPress={() => {
            // todo: refactor
            setShowBasicFixturesInfo(false);
            onPress();
          }}
          style={[
            styles.restroom_facility_button,
            { backgroundColor: isSelected ? colors.PRIMARY : colors.LIGHT_GRAY },
          ]}
        >
          <Text type={'heading_small'} style={[styles.restroom_facility_gender_text, styles[`text_${gender}`]]}>
            {getGenderText()}
          </Text>
          {/* <Text>{facilityType}</Text> */}
          {/* <Text type={'heading_small'}>{facilityType} restroom</Text> */}
          <Text type={'heading_small'}>{facilityType}</Text>
        </Pressable>
        <View style={styles.add_details_button_wrapper}>
          <Button
            title={'Add details'}
            iconRight={showBasicFixturesInfo ? 'chevron_up' : 'chevron_down'}
            buttonType={'text'}
            isDisabled={!isSelected}
            onPress={toggleBasicFixturesInfoVisibility}
            buttonStyle={isSelected ? styles.add_details_button_active : styles.add_details_button_disabled}
          />
        </View>
      </View>

      {isSelected && showBasicFixturesInfo && (
        <>
          <BasicFixturesInfo
            locationIndex={locationIndex}
            currentFacilities={currentFacilities}
            facilityInfo={facilityInfo}
            facilityIndex={facilityIndex}
            updateRestroomLocationInfo={updateRestroomLocationInfo}
          />
          <Button
            title={'Add more details'}
            iconLeft={'add'}
            buttonType={'text'}
            onPress={toggleAdditionalInfoModalVisibility}
            buttonStyle={styles.add_more_details_button}
          />
        </>
      )}

      {showAdditionalInfoModal && (
        <AdditionalInfoModal
          gender={getGenderText()}
          facilityType={facilityType.charAt(0).toUpperCase() + facilityType.slice(1)}
          facilityInfo={facilityInfo}
          isVisible={showAdditionalInfoModal}
          toggleVisibility={toggleAdditionalInfoModalVisibility}
          updateRestroomLocationInfo={updateRestroomLocationInfo}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  restroom_facility_item_wrapper: {
    marginBottom: 8,
    // borderColor: 'orange',
    // borderWidth: 3,
  },
  restroom_facility_button_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  restroom_facility_button: {
    flex: 1,
    flexDirection: 'row',
    alignSelf: 'flex-start',
    // marginRight: 16,
    padding: 16,
    borderColor: colors.GRAY_LINE_1,
    borderWidth: 1,
  },
  restroom_facility_gender_text: {
    marginRight: 4,
  },
  text_mens: {
    color: fontColors.BLUE,
  },
  text_womens: {
    color: fontColors.DANGER,
  },
  text_unisex: {
    color: fontColors.PURPLE,
  },
  add_details_button_wrapper: {
    // borderColor: 'green',
    // borderWidth: 5,
  },
  add_details_button_active: {
    // borderColor: 'red',
    // borderWidth: 1,
  },
  add_details_button_disabled: {
    opacity: 0,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  add_more_details_button: {
    alignSelf: 'flex-start',
    marginBottom: 24,
    // borderColor: 'purple',
    // borderWidth: 1,
  },
});

export default FacilityItem;
