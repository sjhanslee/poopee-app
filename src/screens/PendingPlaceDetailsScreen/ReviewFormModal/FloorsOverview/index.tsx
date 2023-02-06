import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import DraggableFlatList, { ScaleDecorator } from 'react-native-draggable-flatlist';
import { Button } from '@atoms';
import { BottomButton, FloorItem } from '@molecules';
import FloorModal from './FloorModal';
import { getFloorRestroomFeatures } from '@utils';

// todo: add floor name changing overlay modal
// todo: add function to delete a floor from place.floors

type FloorsOverviewProps = {
  floors: any;
  setPlace: any;
  onPressNext: () => void;
};

const FloorsOverview = ({ floors, setPlace, onPressNext }: FloorsOverviewProps) => {
  // console.log('⭐️ FloorsOverview: floors', JSON.stringify(floors, null, 2));
  const [selectedFloorCode, setSelectedFloorCode] = useState('');
  const [showFloorModal, setShowFloorModal] = useState(false);

  const selectedFloorIndex = floors.findIndex((floor) => floor.floorCode === selectedFloorCode);

  const toggleFloorModalVisibility = () => {
    setShowFloorModal((prevState) => !prevState);
  };

  const onDragEndFloorItem = (updatedFloorsData) => {
    setPlace((prevInfo) => {
      const updatedFloors = updatedFloorsData.map((floor, index, array) => {
        // const newIndex = array.length - index - 1;
        // return { ...floor, order: newIndex };
        return { ...floor, order: index };
      });
      return { ...prevInfo, floors: updatedFloors };
    });
  };

  // * when floor item is pressed
  const onPressFloorItem = (floorCode: string) => {
    setSelectedFloorCode(floorCode);
    toggleFloorModalVisibility(); // * show floor modal
  };

  // * when 'Add a floor' button is pressed
  const onPressAddAFloorButton = () => {
    toggleFloorModalVisibility(); // * show floor modal
  };

  // * FLOOR MODAL
  const onCloseFloorModal = () => {
    setSelectedFloorCode(''); // * initialize selectedFloorCode
    toggleFloorModalVisibility(); // * hide floor modal
  };

  const addNewFloor = (floorCode: string, locations: any[]) => {
    const newFloor = { floorCode, order: floors.length, locations };
    setPlace((prevInfo) => {
      const updatedFloors = [...prevInfo.floors, newFloor];
      return { ...prevInfo, floors: updatedFloors };
    });
  };

  const editFloor = (floorCode: string, locations: any[]) => {
    setPlace((prevInfo) => {
      const floorIndex = prevInfo.floors.findIndex((floor) => floor.floorCode === floorCode);
      const updatedFloors = [...prevInfo.floors];
      const updatedFloor = { ...updatedFloors[floorIndex], locations };
      updatedFloors[floorIndex] = updatedFloor;
      return { ...prevInfo, floors: updatedFloors };
    });
  };

  const onDoneFloorModal = (floorCode: string, locations: any[]) => {
    const isNewFloor = selectedFloorCode === '';
    // * adding a new floor
    if (isNewFloor) {
      const isDuplicateFloorCode = floors.some((floor) => floor.floorCode === floorCode);
      // * is trying to add a floor with an already added floorCode
      if (isDuplicateFloorCode) {
        Alert.alert('This floor has already been added', 'Please change the floor value');
        return; // * will not hide Floor Modal
      }
      // * trying to add a perfectly new floor
      addNewFloor(floorCode, locations);
    }
    // * editing a floor
    else {
      editFloor(floorCode, locations);
    }
    onCloseFloorModal(); // * hide Floor Modal
  };

  return (
    <>
      <DraggableFlatList
        // keyExtractor={(item, index) => index} // todo: create logic to prevent adding existing floors to the place.floors array (ex. if floor_2 exists but user tries to add floor_2 as new floor) // newly created floors won't have '_id'
        keyExtractor={(item, index) => item.floorCode} // todo: create logic to prevent adding existing floors to the place.floors array (ex. if floor_2 exists but user tries to add floor_2 as new floor)
        data={floors.slice().reverse()} // * reverse array to descending order / .slice() prevents mutation of the floors array
        renderItem={({ item, drag, getIndex, isActive }) => {
          const { floorCode, order, locations } = item;
          return (
            <ScaleDecorator
            // activeScale={1.05}
            >
              <FloorItem
                floorCode={floorCode}
                order={order}
                restroomFeatures={getFloorRestroomFeatures(locations)}
                locationCount={locations.length}
                isDisabled={isActive}
                showBottomBadges
                onPress={() => onPressFloorItem(floorCode)}
                onLongPress={drag}
              />
            </ScaleDecorator>
          );
        }}
        onDragEnd={({ data }) => onDragEndFloorItem(data.reverse())} // * reverse array back to original ascending order
        contentContainerStyle={styles.vertical_scrollable_draggable_floor_items_content_wrapper}
        containerStyle={styles.vertical_scrollable_draggable_floor_items_wrapper}
      />

      <View style={styles.add_a_floor_button_wrapper}>
        <Button
          text={'Add a floor'}
          buttonType={'outlined'}
          onPress={onPressAddAFloorButton}
          buttonStyle={styles.add_a_floor_button}
        />
      </View>

      <BottomButton text={'Next'} isDisabled={!floors.length} onPress={onPressNext} />

      {showFloorModal && (
        <FloorModal
          initialLocations={floors[selectedFloorIndex]?.locations}
          initialFloorCode={selectedFloorCode}
          isVisible={showFloorModal}
          onClose={onCloseFloorModal}
          onDone={onDoneFloorModal}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_draggable_floor_items_wrapper: {
    flex: 1,
    // borderColor: 'red',
    // borderWidth: 5,
  },
  vertical_scrollable_draggable_floor_items_content_wrapper: {
    paddingVertical: 24,
    // borderColor: 'green',
    // borderWidth: 5,
  },

  add_a_floor_button_wrapper: {
    paddingVertical: 24,
    // borderColor: 'green',
    // borderWidth: 5,
  },
  add_a_floor_button: {
    alignSelf: 'center',
  },
  add_button: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
});

export default FloorsOverview;
