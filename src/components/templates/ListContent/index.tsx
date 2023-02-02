import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { Divider } from '@atoms';
import { ListCard } from '@molecules';
import { Coordinates } from '@types';
import { convertDistanceFormat, getDistance } from '@utils';

// todo: fix problem where you can't press on ListCard while ScrollView containing images is scrolling

interface ListContentProps {
  places: any[];
  userCoordinates: Coordinates;
  isVisible: boolean;
  isPendingSubmission?: boolean;
  ListHeaderComponent?:
    | React.ComponentType<any>
    | React.ReactElement<any, string | React.JSXElementConstructor<any>>
    | null
    | undefined;
  onPressPlaceCard: any;
}

const ListContent = ({
  places,
  userCoordinates,
  isVisible,
  isPendingSubmission = false,
  ListHeaderComponent,
  onPressPlaceCard,
}: ListContentProps) => {
  return (
    <FlatList
      // keyExtractor={(item) => item.id.toString()}
      data={places}
      renderItem={({ item }) => {
        const { _id, name, areaName, coordinates } = item;
        const distanceInKm = getDistance(
          [userCoordinates.latitude, userCoordinates.longitude],
          [coordinates.latitude, coordinates.longitude],
        );
        // * distance in text form (ex. "100m", "1.4km")
        const distanceText = convertDistanceFormat(distanceInKm);
        return (
          <ListCard
            place={item}
            // todo: add badges array prop ?
            distanceText={distanceText}
            isPendingSubmission={isPendingSubmission}
            onPress={() => onPressPlaceCard(item)}
          />
        );
      }}
      ListHeaderComponent={ListHeaderComponent}
      ItemSeparatorComponent={() => <Divider isTransparent thicknessLevel={'thick'} />}
      contentContainerStyle={styles.vertical_scrollable_list_content_wrapper}
      style={[styles.vertical_scrollable_list_wrapper, { display: isVisible ? 'flex' : 'none' }]}
    />
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_list_wrapper: {
    // borderColor: 'dodgerblue',
    // borderWidth: 5,
  },
  vertical_scrollable_list_content_wrapper: {
    paddingTop: 24,
    paddingBottom: 80, // * height of 'add place button' (48) + marginTop (8) + marginBottom (8) + 16
    // backgroundColor: 'pink',
  },
});

export default ListContent;
