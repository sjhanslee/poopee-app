import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Divider, Heading, IconButton, OptionalTextField, RequiredTextField } from '@components';
import FacilityItems from './FacilityItems';

interface ExpandedRestroomLocationItemProps {
  locationInfo: any;
  locationIndex: number;
  updateRestroomLocationInfo: any;
  showFloorDescriptionErrorMessage: any;
  setShowFloorDescriptionErrorMessage: any;
  placeHasMultipleFloors: boolean;
  isOnlyLocation: boolean;
  restroomLocationDescriptionRef: any; // ! delete?
  onPressDelete: any;
}

const ExpandedRestroomLocationItem = ({
  locationInfo,
  locationIndex,
  updateRestroomLocationInfo,
  showFloorDescriptionErrorMessage,
  setShowFloorDescriptionErrorMessage,
  placeHasMultipleFloors,
  isOnlyLocation = true,
  restroomLocationDescriptionRef, // ! delete?
  onPressDelete,
}: ExpandedRestroomLocationItemProps) => {
  const onBlurFloorDescriptionField = () => {
    if (!locationInfo.floorDescription) {
      setShowFloorDescriptionErrorMessage(true);
    } else {
      setShowFloorDescriptionErrorMessage(false);
    }
  };

  return (
    <View style={styles.expanded_restroom_location_wrapper}>
      <View style={styles.expanded_restroom_location_header_wrapper}>
        <Heading text={`Location ${locationIndex + 1}`} />
        {!isOnlyLocation && (
          <IconButton icon={'clear'} onPress={() => onPressDelete(locationInfo.id)} buttonStyle={{ marginRight: 16 }} />
        )}
      </View>
      {/* {placeHasMultipleFloors && (
        <RequiredTextField
          labelText={'Which floor is it on?'}
          placeholder={'e.g. 2F'}
          value={locationInfo.floorDescription}
          showErrorMessage={showFloorDescriptionErrorMessage}
          errorMessage={'Please enter which floor the restroom is on'}
          onChangeText={(text: string) => updateRestroomLocationInfo(locationIndex, 'floorDescription', text)}
          onBlur={onBlurFloorDescriptionField}
        />
      )} */}
      <RequiredTextField
        labelText={'Where is it located?'}
        placeholder={'e.g. 2F near the booths, in the back, etc.'}
        value={locationInfo.locationDescription}
        onChangeText={(text: string) => updateRestroomLocationInfo(locationIndex, 'locationDescription', text)}
      />
      {/* <OptionalTextField
        ref={restroomLocationDescriptionRef}
        labelText={'Where is it located?'}
        placeholder={'e.g. near the booths, in the back, etc.'}
        initialValue={locationInfo.locationDescription}
      /> */}
      <FacilityItems
        currentFacilities={locationInfo.restroomFacilities}
        locationIndex={locationIndex}
        updateRestroomLocationInfo={updateRestroomLocationInfo}
      />
      <Button
        text={'Add restroom location features'}
        iconLeft={'add'}
        buttonType={'text'}
        buttonStyle={styles.restroom_location_features_button}
      />
      {/* {!isOnlyLocation && <Divider thicknessLevel={'thin'} />} */}
      {/* <FullscreenModal></FullscreenModal> */}
    </View>
  );
};

const styles = StyleSheet.create({
  expanded_restroom_location_wrapper: {
    // backgroundColor: colors.ORANGE,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  expanded_restroom_location_header_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderColor: 'red',
    // borderWidth: 5,
  },
  restroom_location_features_button: {
    alignSelf: 'flex-start',
    marginTop: 16,
    marginBottom: 24,
  },
});

export default ExpandedRestroomLocationItem;
