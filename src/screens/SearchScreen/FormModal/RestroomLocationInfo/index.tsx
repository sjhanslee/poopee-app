import React, { memo, useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Divider } from '@components';
import ExpandedRestroomLocationItem from './ExpandedRestroomLocationItem';
import CollapsedRestroomLocationItem from './CollapsedRestroomLocationItem';
import { BOTTOM_INSET } from '@constants';

// todo: scroll indicator does scroll all the way to the top (always leaves about 20ish gap)

interface RestroomLocationInfoProps {
  restroomLocations: any;
  setRestroomLocations: any;
  updateRestroomLocationInfo: any;
  showFloorDescriptionErrorMessage: any;
  setShowFloorDescriptionErrorMessage: any;
  placeHasMultipleFloors: boolean;
  restroomLocationDescriptionRef: any;
}

const RestroomLocationInfo = ({
  restroomLocations,
  setRestroomLocations,
  updateRestroomLocationInfo,
  showFloorDescriptionErrorMessage,
  setShowFloorDescriptionErrorMessage,
  placeHasMultipleFloors,
  restroomLocationDescriptionRef,
}: RestroomLocationInfoProps) => {
  // console.log('🔥🔥🔥 RestroomLocationInfo:', placeHasMultipleFloors);
  const [currentLocationIndex, setCurrentLocationIndex] = useState(0);

  useEffect(() => {
    console.log('🔥 RestroomLocationInfo MOUNT');
    return () => console.log('🔥 RestroomLocationInfo UNMOUNT');
  }, []);

  const addAnotherLocation = () => {
    // * TEMP limit of 3
    if (restroomLocations.length === 3) {
      return Alert.alert('You cannot add anymore');
    }
    if (placeHasMultipleFloors && restroomLocations.some((location) => !location.floorDescription)) {
      return Alert.alert('Fill in the required fields first');
    }
    setCurrentLocationIndex(restroomLocations.length);
    setRestroomLocations((prevRestroomLocations) => {
      return [
        ...prevRestroomLocations,
        {
          id: Math.random().toString(), // todo: replace with uuid later
          floorDescription: '',
          locationDescription: '',
          nearbyPlace: '',
          restroomFacilities: [],
        },
      ];
    });
  };

  const deleteLocation = (id: number) => {
    console.log(
      '🇰🇷🇰🇷🇰🇷 restroomLocations.length',
      restroomLocations.length,
      'currentLocationIndex',
      currentLocationIndex,
    );
    setRestroomLocations((prevRestroomLocations) => {
      const updatedRestroomLocations = prevRestroomLocations.filter((location) => location.id !== id);
      return updatedRestroomLocations;
    });
    // * if last location is deleted, set the second last location as the new current location
    if (currentLocationIndex === restroomLocations.length - 1) {
      console.log('❌LAST LOCATION IS DELETED');
      setCurrentLocationIndex((prevIndex) => {
        return prevIndex - 1;
      });
    }
    console.log(
      '🚹🚹🚹 restroomLocations.length',
      restroomLocations.length,
      'currentLocationIndex',
      currentLocationIndex,
    );
    // * if there is a location behind the deleted location, no need to update state since that location will automatically slide down to take the currentLocationIndex
  };

  return (
    <ScrollView
      contentContainerStyle={styles.vertical_scroll_view_content_wrapper}
      style={styles.vertical_scroll_view_wrapper}
    >
      {restroomLocations.map((location, index, array) => {
        return (
          <View key={location.id}>
            {currentLocationIndex === index ? (
              <ExpandedRestroomLocationItem
                locationInfo={location}
                locationIndex={index}
                updateRestroomLocationInfo={updateRestroomLocationInfo}
                showFloorDescriptionErrorMessage={showFloorDescriptionErrorMessage}
                setShowFloorDescriptionErrorMessage={setShowFloorDescriptionErrorMessage}
                placeHasMultipleFloors={placeHasMultipleFloors}
                isOnlyLocation={array.length === 1}
                restroomLocationDescriptionRef={restroomLocationDescriptionRef} // !
                onPressDelete={deleteLocation}
              />
            ) : (
              <>
                {index === 0 && <Divider />}
                <CollapsedRestroomLocationItem
                  locationInfo={location}
                  index={index}
                  setCurrentLocationIndex={setCurrentLocationIndex}
                />
              </>
            )}
            <Divider />
          </View>
        );
      })}
      <Button
        title={'Add another location'}
        iconLeft={'add'}
        buttonShapeType={'rectangle'}
        buttonType={'text'}
        onPress={addAnotherLocation}
        buttonStyle={{ alignSelf: 'flex-start', marginTop: 24 }}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  vertical_scroll_view_wrapper: {
    // width: DEVICE_WIDTH,
    // borderColor: 'green',
    // borderWidth: 5,
    // backgroundColor: 'orange',
  },
  vertical_scroll_view_content_wrapper: {
    // marginTop: 24,
    // paddingTop: 24,
    paddingBottom: BOTTOM_INSET + 50 + 24, // 50 is rough estimate of button height
    // backgroundColor: 'pink',
  },
});

// export default memo(RestroomLocationInfo);
export default RestroomLocationInfo;
