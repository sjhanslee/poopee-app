import React, { useState, ComponentType } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { gestureHandlerRootHOC } from 'react-native-gesture-handler'; // * needed for android
import DraggableFlatList, { ScaleDecorator } from 'react-native-draggable-flatlist';
import FloorCodeModal from './FloorCodeModal';
import FloorModal from './FloorModal';
import { Button, Label } from '@atoms';
import { BottomButton, FloorItem } from '@molecules';
import { useToggle, useTranslation } from '@hooks';
import { FloorInput, LocationInput } from '@types';
import { getFloorRestroomFeatures } from '@utils';

// todo: add translations to Alerts

interface FloorsOverviewProps {
  floors: FloorInput[];
  onAddFloor: (floorCode: string, locations: LocationInput[], floorMapImageUrl?: { x: number; y: number }) => void;
  onDeleteFloor: (floorCode: string) => void;
  onEditFloor: (floorIndex: number, locations: LocationInput[], floorMapImageUrl?: { x: number; y: number }) => void;
  onEditFloorCode: (floorIndex: number, updatedFloorCode: string) => void;
  onDragEndFloorItem: (updatedFloorsData: FloorInput[]) => void;
  onNext: () => void;
}

const FloorsOverview = gestureHandlerRootHOC(
  ({
    floors,
    onAddFloor,
    onDeleteFloor,
    onEditFloor,
    onEditFloorCode,
    onDragEndFloorItem,
    onNext,
  }: FloorsOverviewProps) => {
    const [showFloorCodeModal, toggleFloorCodeModal] = useToggle();
    const [showFloorModal, toggleFloorModal] = useToggle();
    const { t } = useTranslation();

    const [selectedFloorCode, setSelectedFloorCode] = useState('');

    const selectedFloorIndex = floors.findIndex((floor) => floor.floorCode === selectedFloorCode);
    // console.log('⭐️ FloorsOverview: floors', JSON.stringify(floors, null, 2));

    // * when 'Add a floor' button is pressed
    const onPressAddAFloor = () => {
      toggleFloorModal(); // * show floor modal
    };

    // * when floor item is pressed
    const onPressFloorItem = (floorCode: string) => {
      setSelectedFloorCode(floorCode); // * set selectedFloorCode
      toggleFloorModal(); // * show floor modal
    };

    // * when floor code button of floor item is pressed
    const onPressFloorCode = (floorCode: string) => {
      setSelectedFloorCode(floorCode); // * set selectedFloorCode
      toggleFloorCodeModal(); // * show FloorCodeModal
    };

    // * when delete button of floor item is pressed
    const onPressDeleteFloor = (floorCode: string) => {
      Alert.alert(
        'Delete floor?',
        "If you proceed, you will lose all the changes you've made. This cannot be undone.",
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Delete', onPress: () => onDeleteFloor(floorCode) }, // * close restroom modal
        ],
      );
    };

    // * FLOOR MODAL
    const onCloseFloorModal = () => {
      setSelectedFloorCode(''); // * initialize selectedFloorCode
      toggleFloorModal(); // * hide floor modal
    };

    const onDoneFloorModal = (
      floorCode: string,
      locations: LocationInput[],
      floorMapImageUrl?: { x: number; y: number },
    ) => {
      // console.log('FloorsOverview onDoneFloorModal:');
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
        onAddFloor(floorCode, locations, floorMapImageUrl);
      }
      // * editing a floor
      else {
        onEditFloor(selectedFloorIndex, locations, floorMapImageUrl);
      }
      onCloseFloorModal(); // * hide Floor Modal
    };

    // * FLOOR CODE MODAL
    const onCloseFloorCodeModal = () => {
      setSelectedFloorCode(''); // * initialize selectedFloorCode
      toggleFloorCodeModal(); // * hide FloorCodeModal
    };

    const onDoneFloorCodeModal = (updatedFloorCode: string) => {
      const isDuplicateFloorCode = floors.some((floor) => floor.floorCode === updatedFloorCode);
      if (isDuplicateFloorCode) {
        Alert.alert('This floor has already been added', 'Please change the floor value');
        return; // * will not hide FloorCodeModal
      }
      onEditFloorCode(selectedFloorIndex, updatedFloorCode);
      onCloseFloorCodeModal(); // * initialize selectedFloorCode and hide FloorCodeModal
    };

    return (
      <>
        <DraggableFlatList
          keyExtractor={(item, index) => item.floorCode}
          data={floors.slice().reverse()} // * reverse array to descending order / .slice() prevents mutation of the floors array
          renderItem={({ item, drag, getIndex, isActive }) => {
            const { floorCode, order, floorMap, locations } = item;
            return (
              <ScaleDecorator
              // activeScale={1.05}
              >
                <FloorItem
                  floorCode={floorCode}
                  order={order}
                  floorMapImageUrl={floorMap?.imageUrl}
                  restroomFeatures={getFloorRestroomFeatures(locations)}
                  locationCount={locations.length}
                  isViewOnly={isActive}
                  isAdminMode // * keep this for now
                  onPress={() => onPressFloorItem(floorCode)}
                  onPressFloorCode={() => onPressFloorCode(floorCode)}
                  onPressDelete={() => onPressDeleteFloor(floorCode)}
                  onLongPress={drag}
                />
              </ScaleDecorator>
            );
          }}
          ListEmptyComponent={() => (
            <Label text={t('floors_overview.no_floors_added')} wrapperStyle={styles.no_floors_label_wrapper} />
          )}
          onDragEnd={({ data }) => onDragEndFloorItem(data.reverse())} // * reverse array back to original ascending order
          contentContainerStyle={styles.vertical_scrollable_draggable_floor_items_content_wrapper}
          containerStyle={styles.vertical_scrollable_draggable_floor_items_wrapper}
        />

        <View style={styles.add_a_floor_button_wrapper}>
          <Button
            text={t('floors_overview.add_a_floor')}
            buttonType={'outlined'}
            onPress={onPressAddAFloor}
            buttonStyle={styles.add_a_floor_button}
          />
        </View>

        <BottomButton text={t('common.next')} isDisabled={!floors.length} onPress={onNext} />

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
            initialFloorMapImageUrl={floors[selectedFloorIndex]?.floorMap?.imageUrl}
            isVisible={showFloorModal}
            onClose={onCloseFloorModal}
            onDone={onDoneFloorModal}
          />
        )}
      </>
    );
  },
);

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

// type HocProps = FloorsOverviewProps & {};

// const WrappedFloorsOverview: ComponentType<HocProps> = FloorsOverview;

// export default WrappedFloorsOverview;
export default FloorsOverview;
