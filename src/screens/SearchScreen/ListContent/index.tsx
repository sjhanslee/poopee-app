import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Divider } from '@atoms';
import { ListCard } from '@molecules';
import { colors, STATUS_BAR_HEIGHT } from '@constants';
import routes from '@routes';
import { convertDistanceFormat, getDistance, getPlaceFullName } from '@utils';

// todo: fix problem where you can't press on ListCard while ScrollView containing images is scrolling

interface ListContentProps {
  places: any;
  userCoordinates: { latitude: number; longitude: number };
  isVisible: boolean;
  onPressPlaceCard: any;
}

const ListContent = ({ places, userCoordinates, isVisible, onPressPlaceCard }: ListContentProps) => {
  const navigation = useNavigation();

  const goToPlaceDetailsScreen = (place: any) => {
    console.log('goToPlaceDetailsScreen');
    navigation.navigate(routes.PLACE_DETAILS, { placeBasicInfo: place });
  };

  const onPressCard = (place: any) => {
    console.log('ListContent onPressCard');
    goToPlaceDetailsScreen(place);
  };
  // const goToPlaceDetailsScreen = (placeId: string, placeName: string) => {
  //   console.log('goToPlaceDetailsScreen');
  //   navigation.navigate(routes.PLACE_DETAILS, { placeId, placeName });
  // };

  // const onPressCard = (placeId: string, placeName: string) => {
  //   console.log('ListContent onPressCard');
  //   goToPlaceDetailsScreen(placeId, placeName);
  // };

  return (
    <View style={[styles.screen_wrapper, { display: isVisible ? 'flex' : 'none' }]}>
      <FlatList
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
              // onPress={() => onPressCard(_id, getPlaceFullName(name, areaName))}
              // onPress={() => onPressPlaceCard(_id, getPlaceFullName(name, areaName))}
              onPress={() => onPressCard(item)}
            />
          );
        }}
        ItemSeparatorComponent={() => <Divider isTransparent thicknessLevel={'thick'} />}
        contentContainerStyle={styles.flat_list_content_wrapper}
        style={styles.flat_list_wrapper}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    flex: 1,
    paddingTop: STATUS_BAR_HEIGHT + 60, // * 60 is height of Header
    backgroundColor: colors.PRIMARY,
    // backgroundColor: 'green',
    // borderColor: 'green',
    // borderWidth: 5,
  },
  flat_list_content_wrapper: {
    // paddingVertical: 24,
    paddingTop: 24,
    paddingBottom: 80, // * height of 'add place button' (48) + marginTop (8) + marginBottom (8) + 16
    // backgroundColor: 'pink',
  },
  flat_list_wrapper: {
    backgroundColor: colors.BACKGROUND,
    // borderColor: 'dodgerblue',
    // borderWidth: 5,
  },
});

export default ListContent;
