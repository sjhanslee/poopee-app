import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import DraggableFlatList, { ScaleDecorator } from 'react-native-draggable-flatlist';
import { Button } from '@atoms';
import { BottomButton, FloorItem } from '@molecules';
import FloorModal from './FloorModal';

// todo: rename component
// TODO: work on component
// todo: choose either selectedFloorCode or selectedFloorId and delete the unused state
// todo: create separate floorCode modal? to change floorCode only

type FloorsOverviewProps = {
  floors: any;
  setPlace: any;
  onPressNext: () => void;
};

const FloorsOverview = ({ floors, setPlace, onPressNext }: FloorsOverviewProps) => {
  // console.log('⭐️ FloorsOverview: floors', JSON.stringify(floors, null, 2));
  const [selectedFloorCode, setSelectedFloorCode] = useState(''); // ! delete one
  const [selectedFloorId, setSelectedFloorId] = useState(''); // ! delete one
  const [showFloorModal, setShowFloorModal] = useState(false);

  const selectedFloorIndex = floors.findIndex((floor) => floor.floorCode === selectedFloorCode); // ! delete one
  // const selectedFloorIndex = floors.findIndex((floor) => floor._id === selectedFloorId); // ! delete one

  // const selectedFloorOrder = selectedFloorIndex !== -1 ? floors[selectedFloorIndex].order : 999;
  // const selectedFloorLocations = selectedFloorIndex !== -1 ? floors[selectedFloorIndex].locations : [];
  // const hasAddedLocation = floors.length > 0;

  const toggleFloorModalVisibility = () => {
    setShowFloorModal((prevState) => !prevState);
  };

  const onDragEndFloorItem = (updatedFloorsData) => {
    // console.log('FloorsOverview onDragEnd updatedFloorsData:', JSON.stringify(updatedFloorsData, null, 2));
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
  const onPressFloorItem = (floorCode: string, floorId: string) => {
    setSelectedFloorCode(floorCode); // ! delete one * set selectedFloorCode
    setSelectedFloorId(floorId); // ! delete one * set selectedFloorId
    toggleFloorModalVisibility(); // * show floor modal
  };

  // * when 'Add a floor' button is pressed
  const onPressAddAFloorButton = () => {
    toggleFloorModalVisibility(); // * show floor modal
  };

  // * FLOOR MODAL
  const onCloseFloorModal = () => {
    setSelectedFloorCode(''); // ! delete one * initialize selectedFloorCode
    setSelectedFloorId(''); // ! delete one * initialize selectedFloorId
    toggleFloorModalVisibility(); // * hide floor modal
  };

  return (
    <>
      <DraggableFlatList
        // keyExtractor={(item, index) => index} // todo: create logic to prevent adding existing floors to the place.floors array (ex. if floor_2 exists but user tries to add floor_2 as new floor) // newly created floors won't have '_id'
        keyExtractor={(item, index) => item.floorCode} // todo: create logic to prevent adding existing floors to the place.floors array (ex. if floor_2 exists but user tries to add floor_2 as new floor)
        data={floors.slice().reverse()} // * reverse array to descending order / .slice() prevents mutation of the floors array
        renderItem={({ item, drag, getIndex, isActive }) => {
          const { _id, floorCode, order, restroomFeatures, locations } = item;
          return (
            <ScaleDecorator
            // activeScale={1.05}
            >
              <FloorItem
                floorCode={floorCode}
                order={order}
                restroomFeatures={restroomFeatures}
                locations={locations} // ! change to locationCount after Josh fixes restroomFeatures-related code in backend
                isDisabled={isActive}
                showBottomBadges
                onPress={() => onPressFloorItem(floorCode, _id)} // ! delete one argument
                onLongPress={drag}
              />
            </ScaleDecorator>
          );
        }}
        // onDragBegin={() => console.log('onDragBegin')}
        // onRelease={() => console.log('onRelease')}
        // onDragEnd={() => console.log('onDragEnd')}
        onDragEnd={({ data }) => onDragEndFloorItem(data.reverse())} // * reverse array back to original ascending order
        // autoscrollThreshold={1}
        // autoscrollSpeed={100}
        // animationConfig={}
        // dragItemOverflow={true}
        // indicatorStyle={'black'}
        // style={{ flex: 1, borderColor: 'blue', borderWidth: 5 }}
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
          floorInfo={floors[selectedFloorIndex]} // ! delete
          //
          initialLocations={floors[selectedFloorIndex]?.locations}
          initialFloorCode={selectedFloorCode} // ! delete one
          initialFloorId={selectedFloorId} // ! delete one
          setPlace={setPlace}
          isVisible={showFloorModal}
          onClose={onCloseFloorModal}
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
