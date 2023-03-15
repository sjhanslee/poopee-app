import React from 'react';
import { StyleSheet, View } from 'react-native';
import { FloorItem } from '@molecules';
import { FloorInput } from '@types';
import { getFloorRestroomFeatures } from '@utils';

// todo: work on adding 'view floor maps' button after MVP

interface FloorItemListProps {
  placeId: number;
  floors: FloorInput[];
  // notes: any[]; // * not in MVP
}

const FloorItemList = ({
  placeId,
  floors,
}: //  notes
FloorItemListProps) => {
  // console.log('FloorItemList placeId:', placeId, 'floors', JSON.stringify(floors, null, 2));

  const reversedFloors = floors.slice().reverse(); // * reverse floors without mutating the array

  return (
    <View style={styles.floors_overview_wrapper}>
      {reversedFloors.map((floor) => {
        const { floorCode, order, restroomFeatures, locations } = floor;
        return (
          <FloorItem
            key={floorCode}
            floorCode={floorCode}
            order={order}
            // * will use 'restroomFeatures' in PlaceDetailsScreen and 'getFloorRestroomFeatures(locations)' in PendingPlaceDetailsScreen
            restroomFeatures={restroomFeatures || getFloorRestroomFeatures(locations)}
            locationCount={locations.length}
            isViewOnly
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  floors_overview_wrapper: {
    // borderColor: 'blue',
    // borderWidth: 5,
  },
});

export default FloorItemList;
