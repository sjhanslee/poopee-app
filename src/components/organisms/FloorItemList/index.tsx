import React from 'react';
import { StyleSheet, View } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { Button } from '@atoms';
import { FloorItem } from '@molecules';
// import routes from '@routes';

// todo: uncomment 'view floor maps' button after MVP

type FloorItemListProps = {
  placeId: number;
  floors: any[];
  // notes: any[]; // * not in MVP
};

const FloorItemList = ({
  placeId,
  floors,
}: //  notes
FloorItemListProps) => {
  // console.log('FloorItemList placeId:', placeId, 'floors.length', floors);
  // const navigation = useNavigation();

  // const goToFloorMapsScreen = () => {
  //   // console.log('goToFloorMapsScreen', JSON.stringify(floors, null, 2));
  //   navigation.navigate(routes.FLOOR_MAPS, { placeId, basicFloors: floors });
  // };

  const reversedFloors = floors.slice().reverse(); // * reverse floors without mutating the array
  // floors?.slice().reverse()

  return (
    <View style={styles.floors_overview_wrapper}>
      {/* <Button
        text={'View floor maps'}
        iconRight={'chevron_right'}
        onPress={goToFloorMapsScreen}
        buttonStyle={{ alignSelf: 'flex-end' }}
      /> */}

      {reversedFloors.map((floor) => {
        const { floorCode, order, restroomFeatures, locations } = floor;
        return (
          <FloorItem
            key={floorCode}
            floorCode={floorCode}
            order={order}
            restroomFeatures={restroomFeatures}
            locations={locations} // ! change to locationCount after Josh fixes restroomFeatures-related code in backend
            isDisabled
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
