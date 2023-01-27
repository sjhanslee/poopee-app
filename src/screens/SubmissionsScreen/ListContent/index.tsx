import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Divider, Text } from '@components';
import SubmissionCard from '../SubmissionCard';
import { colors } from '@constants';
import { convertDistanceFormat, getDistance, getPlaceFullName } from '@utils';

// todo: fix problem where you can't press on SubmissionCard while ScrollView containing images is scrolling

interface ListContentProps {
  places: any;
  userCoordinates: { latitude: number; longitude: number };
  isVisible: boolean;
  onPressPlaceCard: any;
}

const ListContent = ({ places, userCoordinates, isVisible, onPressPlaceCard }: ListContentProps) => {
  return (
    <FlatList
      // keyExtractor={(item) => item.id.toString()}
      ListHeaderComponent={() => (
        <View style={styles.list_header_wrapper}>
          <Text type={'label'}>{places.length} pending submissions</Text>
        </View>
      )}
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
          <SubmissionCard
            place={item}
            distanceText={distanceText}
            //  onPress={() => onPressPlaceCard(item)}
            onPress={() => onPressPlaceCard(_id, getPlaceFullName(name, areaName))}
          />
        );
      }}
      ItemSeparatorComponent={() => <Divider isTransparent thicknessLevel={'thick'} />}
      contentContainerStyle={styles.vertical_scrollable_content_wrapper}
      style={[styles.vertical_scrollable_wrapper, { display: isVisible ? 'flex' : 'none' }]}
    />
  );
};

const styles = StyleSheet.create({
  list_header_wrapper: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  vertical_scrollable_wrapper: {
    // backgroundColor: colors.BACKGROUND,
    // borderColor: 'dodgerblue',
    // borderWidth: 5,
  },
  vertical_scrollable_content_wrapper: {
    // paddingVertical: 24,
    paddingBottom: 24,
    // backgroundColor: 'pink',
  },
});

export default ListContent;
