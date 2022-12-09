import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Label, Text } from '@components';
// import SingleFloorPlaceModal from '../../SingleFloorPlaceModal';

type FloorInfoProps = {
  // placeType: 'single_floor_place' | 'multi_floor_place';
  setFloors?: any; // ! required
  onPressAddRestroomLocation: () => void;
};

const FloorInfo = ({
  // placeType,
  setFloors,
  onPressAddRestroomLocation,
}: FloorInfoProps) => {
  console.log('FloorInfo:');
  // const [showSingleFloorPlaceModal, setShowSingleFloorPlaceModal] = useState(false);

  // * only used for SingleFloorPlaceModal
  // const toggleSingleFloorPlaceModalVisibility = () => {
  //   setShowSingleFloorPlaceModal((prevState) => !prevState);
  // };

  // // * if part of MultiFloorPlaceModal, call onPressAddRestroomLocation / if part of SingleFloorPlaceModal, show modal
  // const onPressAdd = () => {
  //   placeType === 'multi_floor_place' ? onPressAddRestroomLocation() : toggleSingleFloorPlaceModalVisibility();
  //   // onPressAddRestroomLocation ? onPressAddRestroomLocation() : toggleSingleFloorPlaceModalVisibility();
  // };

  return (
    <View style={styles.wrapper}>
      <View style={styles.temp_floor_map_image_wrapper}>
        <Text>Floor map image</Text>
      </View>
      <Label text={'Add restroom locations'} isRequiredField wrapperStyle={{ marginBottom: 12, marginLeft: 16 }} />
      <Button
        text={'Add a restroom location'}
        iconRight={'chevron_right'}
        buttonShapeType={'rectangle'}
        // onPress={onPressAdd}
        onPress={onPressAddRestroomLocation}
      />

      {/* {showSingleFloorPlaceModal && (
        <SingleFloorPlaceModal isVisible={showSingleFloorPlaceModal} onClose={toggleSingleFloorPlaceModalVisibility} />
      )} */}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    borderColor: 'red',
    borderWidth: 5,
  },
  temp_floor_map_image_wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 300,
    marginBottom: 24,
    backgroundColor: 'white',
  },
});

export default FloorInfo;
