import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Text } from '@components';
import NewLocationModal from './NewLocationModal';
import { BOTTOM_INSET } from '@constants';

type LocationsInfoProps = {
  floors: any;
  setFloors: any;
};

const LocationsInfo = ({ floors, setFloors }: LocationsInfoProps) => {
  const [showNewLocationModal, setShowNewLocationModal] = useState(false);
  console.log('showNewLocationModal:', showNewLocationModal);

  const hasAddedLocation = floors.length > 0;

  useEffect(() => {
    // * automatically show NewLocationModal if there's no added location yet
    if (!hasAddedLocation) {
      setTimeout(() => {
        setShowNewLocationModal(true);
      }, 300);
    }
  }, []);

  const toggleNewLocationModalVisibility = () => {
    setShowNewLocationModal((prevState) => !prevState);
  };

  return (
    <View style={styles.locations_info_wrapper}>
      {hasAddedLocation ? (
        <ScrollView>
          <View style={{ borderColor: 'black', borderWidth: 5 }}>
            <Text>One location</Text>
          </View>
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
          onPress={toggleNewLocationModalVisibility}
          buttonStyle={styles.add_a_floor_button}
        />
      </View>

      {showNewLocationModal && (
        <NewLocationModal
          setFloors={setFloors}
          isVisible={showNewLocationModal}
          onClose={toggleNewLocationModalVisibility}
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

  no_location_wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  bottom_content_wrapper: {
    // flex: 1,
    paddingBottom: BOTTOM_INSET + 51 + 64, // 51 is height of TwoButtons
    borderColor: 'green',
    borderWidth: 1,
  },
  add_a_floor_button: {
    alignSelf: 'center',
  },
});

export default LocationsInfo;
