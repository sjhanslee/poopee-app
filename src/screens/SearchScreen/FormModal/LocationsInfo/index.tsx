import React, { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Icon, IconButton, Text } from '@components';
import LocationModal from './LocationModal';
import { BOTTOM_INSET } from '@constants';
import TempDefaultImage from '@icons/temp/gray_square.png';
// import TempDefaultImage from '@images/poopee_button.png';

// todo: refactor inline styles

type LocationsInfoProps = {
  floors: any;
  setFloors: any;
};

const LocationsInfo = ({ floors, setFloors }: LocationsInfoProps) => {
  const [selectedLocationInfo, setSelectedLocationInfo] = useState({});
  // console.log('😎 selectedLocationInfo:', selectedLocationInfo);
  const [showLocationModal, setShowLocationModal] = useState(false);
  // console.log('showLocationModal:', showLocationModal);

  const hasAddedLocation = floors.length > 0;
  // console.log('hasAddedLocation:', hasAddedLocation);

  useEffect(() => {
    // * automatically show LocationModal if there's no added location yet
    if (!hasAddedLocation) {
      setTimeout(() => {
        setShowLocationModal(true);
      }, 300);
    }
  }, []);

  const toggleLocationModalVisibility = () => {
    setShowLocationModal((prevState) => !prevState);
  };

  // todo: add floorCode to locationInfo to begin with; then delete floorCode parameter
  const onPressLocationItem = (floorCode: string, locationInfo: any) => {
    setSelectedLocationInfo({ floorCode, ...locationInfo });
    toggleLocationModalVisibility();
  };

  const deleteLocation = (locationId: string) => {
    setFloors((prevFloors) => {
      const floorIndex = prevFloors.findIndex((floor) =>
        floor.locations.some((location) => location.id === locationId),
      );
      const updatedFloors = [...prevFloors];
      const isOnlyLocationOnFloor = updatedFloors[floorIndex].locations.length === 1;
      // * if only location on floor, delete floor object
      if (isOnlyLocationOnFloor) {
        const newFloors = updatedFloors.filter((floor, index) => index !== floorIndex);
        return newFloors;
      }
      // * if one of many locations on floor, delete location object
      else {
        const updatedLocations = updatedFloors[floorIndex].locations.filter((location) => location.id !== locationId);
        updatedFloors[floorIndex].locations = updatedLocations;
        return updatedFloors;
      }
    });
  };

  // * get a list of icons related to gender and feature (male_standard, male_accessible, male_baby_changing_station, etc.)
  const getLocationFeatureIcons = (restrooms: any) => {
    const icons: string[] = [];
    restrooms.forEach((restroom) => {
      const { gender, type, urinal, toilet } = restroom;
      const isPrivateRestroom = type === 'private';
      const isNewGender = !icons.includes(`${gender}_standard`);

      // for private restroom
      if (isPrivateRestroom) {
        const hasStandardFixtures = urinal.hasStandardUrinal || toilet.hasStandardToilet;
        if (isNewGender && hasStandardFixtures) {
          icons.push(`${gender}_standard`);
        }
        const hasAccessibleFixtures = toilet.hasAccessibleToilet;
        if (hasAccessibleFixtures && !icons.includes(`${gender}_accessible`)) {
          icons.push(`${gender}_accessible`);
        }
        // * if no fixture info is added
        const isNoFixtureInfoAdded = !(hasStandardFixtures || hasAccessibleFixtures);
        if (isNewGender && isNoFixtureInfoAdded) {
          icons.push(`${gender}_standard`);
        }
        // todo: add baby changing station-related code
      }
      // for shared restroom
      else {
        const hasStandardFixtures = urinal.standardCount > 0 || toilet.standardCount > 0;
        if (isNewGender && hasStandardFixtures) {
          icons.push(`${gender}_standard`);
        }
        const hasAccessibleFixtures = toilet.accessibleCount > 0;
        if (hasAccessibleFixtures && !icons.includes(`${gender}_accessible`)) {
          icons.push(`${gender}_accessible`);
        }
        // * if no fixture info is added
        const isNoFixtureInfoAdded = !(hasStandardFixtures || hasAccessibleFixtures);
        if (isNewGender && isNoFixtureInfoAdded) {
          icons.push(`${gender}_standard`);
        }
        // todo: add baby changing station-related code
      }
    });
    console.log('icons:', icons);
    return icons;
  };

  return (
    <View style={styles.locations_info_wrapper}>
      {hasAddedLocation ? (
        <ScrollView contentContainerStyle={styles.vertical_scrollable_locations_content_wrapper}>
          {floors.map((floor) => {
            const { floorCode, locations } = floor;
            return locations.map((location) => {
              const { id, locationDescription, imageUrl, restroomsByGender, restrooms } = location;
              return (
                <Pressable
                  key={id}
                  onPress={() => onPressLocationItem(floorCode, location)}
                  style={{
                    flexDirection: 'row',
                    borderColor: 'black',
                    borderWidth: 1,
                  }}
                >
                  <Image
                    source={imageUrl ? { uri: imageUrl } : TempDefaultImage}
                    style={{ height: 130, width: 130, borderColor: 'red', borderWidth: 1 }}
                  />
                  <View
                    style={{
                      flex: 1,
                      padding: 16,
                      // borderColor: 'red',
                      // borderWidth: 1,
                    }}
                  >
                    <Text
                      numberOfLines={2}
                      style={{
                        // flex: 1,
                        marginRight: 36, // (IconButton width: 48 + right: 4) - padding: 16
                        marginBottom: 8,
                        // borderColor: 'black',
                        // borderWidth: 1,
                      }}
                    >
                      {floorCode}, {locationDescription}
                    </Text>
                    <IconButton
                      icon={'clear'}
                      buttonType={'text'}
                      onPress={() => deleteLocation(id)}
                      buttonStyle={{
                        position: 'absolute',
                        top: 4,
                        right: 4,
                      }}
                    />
                    <View
                      style={{
                        flexDirection: 'row',
                        // borderColor: 'orange',
                        // borderWidth: 1,
                      }}
                    >
                      <View style={{ flexDirection: 'row', marginRight: 4 }}>
                        {getLocationFeatureIcons(restrooms).map((icon, index, array) => {
                          const gender = icon.split('_')[0];
                          const featureType = icon.split('_')[1]; // 'standard' || 'accessible' || 'baby_changing_station'
                          const iconName = featureType === 'standard' ? gender : icon; // todo: just rename gender_male icon to gender_male_standard and I won't need this code anymore
                          const prevIcon = array[index - 1];
                          const isFirstIcon = index === 0;
                          const isNewGender = gender !== prevIcon?.split('_')[0];
                          return (
                            <Icon
                              key={icon}
                              icon={`gender_${iconName}_min_width`}
                              isSquare={false}
                              iconStyle={[styles.gender_icon, !isFirstIcon && isNewGender && styles.new_gender_icon]}
                            />
                          );
                        })}
                      </View>
                    </View>
                  </View>
                </Pressable>
              );
            });
          })}
        </ScrollView>
      ) : (
        <View style={styles.no_location_wrapper}>
          <Text>No location added yet!</Text>
        </View>
      )}

      <View style={styles.bottom_content_wrapper}>
        <Button
          text={'Add a new location'}
          iconLeft={'add'}
          buttonType={'outlined'}
          onPress={toggleLocationModalVisibility}
          buttonStyle={styles.add_a_floor_button}
        />
      </View>

      {showLocationModal && (
        <LocationModal
          selectedLocationInfo={selectedLocationInfo}
          setSelectedLocationInfo={setSelectedLocationInfo}
          setFloors={setFloors}
          isVisible={showLocationModal}
          onClose={toggleLocationModalVisibility}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  locations_info_wrapper: {
    flex: 1,
    // borderColor: 'blue',
    // borderWidth: 5,
  },

  vertical_scrollable_locations_content_wrapper: {
    paddingTop: 24,
  },
  gender_icon: {
    marginRight: 4,
    // borderColor: 'black',
    // borderWidth: 1,
  },
  new_gender_icon: {
    marginLeft: 4,
  },

  no_location_wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  bottom_content_wrapper: {
    // flex: 1,
    paddingBottom: BOTTOM_INSET + 51 + 64, // 51 is height of TwoButtons
    // borderColor: 'green',
    // borderWidth: 1,
  },
  add_a_floor_button: {
    alignSelf: 'center',
  },
});

export default LocationsInfo;
