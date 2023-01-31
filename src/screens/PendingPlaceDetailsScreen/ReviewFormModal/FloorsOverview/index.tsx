import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import DraggableFlatList, { OpacityDecorator, ScaleDecorator, ShadowDecorator } from 'react-native-draggable-flatlist';
import { BottomButton, Button, Text } from '@components';
import FloorItem from './FloorItem';
import FloorModal from './FloorModal';
import { BOTTOM_INSET } from '@constants';

// TODO: work on component
// todo: choose either selectedFloorCode or selectedFloorId and delete the unused state

type FloorsOverviewProps = {
  floors: any;
  setPlace: any;
  onPressNext: () => void;
};

const FloorsOverview = ({ floors, setPlace, onPressNext }: FloorsOverviewProps) => {
  // console.log('⭐️ FloorsOverview: floors', JSON.stringify(floors, null, 2));
  const [selectedFloorCode, setSelectedFloorCode] = useState('');
  const [selectedFloorId, setSelectedFloorId] = useState('');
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
    console.log('FloorsOverview onDragEnd updatedFloorsData:', JSON.stringify(updatedFloorsData, null, 2));
    setPlace((prevInfo) => {
      const updatedFloors = updatedFloorsData.map((floor, index, array) => {
        const floorIndex = array.length - 1 - index;
        return { ...floor, order: floorIndex };
        // return { ...floor, order: index };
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
        // keyExtractor={(item, index) => item._id || item.floorCode}
        keyExtractor={(item, index) => item.floorCode} // todo: create logic to prevent adding existing floors to the place.floors array (ex. if floor_2 exists but user tries to add floor_2 as new floor)
        data={floors}
        renderItem={({ item, drag, getIndex, isActive }) => {
          const { _id, floorCode, order, locations } = item;
          return (
            <ScaleDecorator
            // activeScale={1.05}
            >
              <FloorItem
                // key={_id || floorCode} // newly created floors won't have '_id'
                floorCode={floorCode}
                order={order}
                locations={locations}
                isActive={isActive}
                onPress={() => onPressFloorItem(floorCode, _id)} // ! delete one argument
                onLongPress={drag}
              />
            </ScaleDecorator>
          );
        }}
        onDragBegin={() => console.log('onDragBegin')}
        onRelease={() => console.log('onRelease')}
        // onDragEnd={() => console.log('onDragEnd')}
        onDragEnd={({ data }) => onDragEndFloorItem(data)}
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
          floorInfo={floors[selectedFloorIndex]}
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

{
  /* <ScrollView
        contentContainerStyle={styles.vertical_scrollable_elevation_content_wrapper}
        style={styles.vertical_scrollable_elevation_wrapper}
      >
        {floors
          // .sort((a, b) => b.order - a.order)
          .map((floor) => {
            const { _id, floorCode, order, locations } = floor;
            return (
              <FloorItem
                key={_id || floorCode} // newly created floors won't have '_id'
                floorCode={floorCode}
                order={order}
                locations={locations}
                onPress={() => onPressFloorItem(_id)}
              />
            );
          })}
      </ScrollView> */
}

{
  /* <Button
          text={'edit floor (doesnt work)'}
          buttonShapeType={'rectangle'}
          onPress={() => {
            console.log('edit floor');
            setPlace((prevInfo) => {
              const updatedInfo = { ...prevInfo };
              console.log('BEFORE updatedInfo.floors[0].floorCode:', updatedInfo.floors[0].floorCode);
              updatedInfo.floors[0].floorCode = 'FAKE_FLOOR_############';
              console.log('AFTER updatedInfo.floors[0].floorCode:', updatedInfo.floors[0].floorCode);
              console.log('😎 updatedInfo:', JSON.stringify(updatedInfo, null, 2));
              return updatedInfo;
              // const updatedInfo = { ...prevInfo };
              // const fakeFloor = {
              //   floorCode: 'FAKE_FLOOR',
              //   order: 999,
              //   locations: [],
              // };
              // updatedInfo.floors[0] = fakeFloor;
              // console.log('😎 updatedInfo:', JSON.stringify(updatedInfo, null, 2));
              // return updatedInfo;
            });
          }}
        /> */
}
{
  /* <Button
          text={'delete floor (it works)'}
          buttonShapeType={'rectangle'}
          onPress={() => {
            console.log('delete floor');
            setPlace((prevInfo) => {
              return { ...prevInfo, floors: prevInfo.floors.filter((floor, index) => index !== 0) };
            });
          }}
        /> */
}
