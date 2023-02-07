import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import DraggableFlatList, { ScaleDecorator } from 'react-native-draggable-flatlist';
import { Button, Label } from '@atoms';
import { BottomButton, FloorItem } from '@molecules';
import FloorCodeModal from './FloorCodeModal';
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
  const [showFloorCodeModal, setShowFloorCodeModal] = useState(false);
  const [showFloorModal, setShowFloorModal] = useState(false);

  const selectedFloorIndex = floors.findIndex((floor) => floor.floorCode === selectedFloorCode);

  const toggleFloorCodeModalVisibility = () => {
    setShowFloorCodeModal((prevState) => !prevState);
  };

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
    setSelectedFloorCode(floorCode); // * set selectedFloorCode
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

  const editFloor = (locations: any[]) => {
    setPlace((prevInfo) => {
      const updatedFloors = [...prevInfo.floors];
      const updatedFloor = { ...updatedFloors[selectedFloorIndex], locations };
      updatedFloors[selectedFloorIndex] = updatedFloor;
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
      editFloor(locations);
    }
    onCloseFloorModal(); // * hide Floor Modal
  };

  const deleteFloor = (floorCode: string) => {
    setPlace((prevInfo) => {
      const updatedFloors = prevInfo.floors
        .filter((floor) => floor.floorCode !== floorCode)
        .map((floor, index) => ({ ...floor, order: index }));
      return { ...prevInfo, floors: updatedFloors };
    });
  };

  const onDeleteFloor = (floorCode: string) => {
    Alert.alert('Delete floor?', "If you proceed, you will lose all the changes you've made. This cannot be undone.", [
      { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
      { text: 'Delete', onPress: () => deleteFloor(floorCode) }, // * close restroom modal
    ]);
  };

  // * FLOOR CODE MODAL
  const onPressFloorCode = (floorCode: string) => {
    setSelectedFloorCode(floorCode); // * set selectedFloorCode
    toggleFloorCodeModalVisibility(); // * show FloorCodeModal
  };

  const onCloseFloorCodeModal = () => {
    setSelectedFloorCode(''); // * initialize selectedFloorCode
    toggleFloorCodeModalVisibility(); // * hide FloorCodeModal
  };

  const editFloorCode = (updatedFloorCode: string) => {
    setPlace((prevInfo) => {
      const updatedFloors = [...prevInfo.floors];
      const updatedFloor = { ...updatedFloors[selectedFloorIndex], floorCode: updatedFloorCode };
      updatedFloors[selectedFloorIndex] = updatedFloor;
      return { ...prevInfo, floors: updatedFloors };
    });
  };

  const onDoneFloorCodeModal = (updatedFloorCode: string) => {
    const isDuplicateFloorCode = floors.some((floor) => floor.floorCode === updatedFloorCode);
    if (isDuplicateFloorCode) {
      Alert.alert('This floor has already been added', 'Please change the floor value');
      return; // * will not hide FloorCodeModal
    }
    editFloorCode(updatedFloorCode);
    onCloseFloorCodeModal(); // * initialize selectedFloorCode and hide FloorCodeModal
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
                isViewOnly={isActive}
                isAdminMode // * keep this for now
                onPress={() => onPressFloorItem(floorCode)}
                onPressFloorCode={() => onPressFloorCode(floorCode)}
                onPressDelete={() => onDeleteFloor(floorCode)}
                onLongPress={drag}
              />
            </ScaleDecorator>
          );
        }}
        ListEmptyComponent={() => (
          <Label text={'No floors added'} textType={'label_large'} wrapperStyle={styles.no_floors_label_wrapper} />
        )}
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

      {showFloorCodeModal && (
        <FloorCodeModal
          initialFloorCode={selectedFloorCode}
          isVisible={showFloorCodeModal}
          onClose={onCloseFloorCodeModal}
          onDone={onDoneFloorCodeModal}
        />
      )}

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
  no_floors_label_wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 200,
    // borderColor: 'red',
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
