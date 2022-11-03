import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text } from '@components';
import routes from '@routes';

// todo: change all 'is___Visible' states to 'show___'
// todo: wip

interface MapContentProps {
  places: any; // ! should pass the least amount of info to MapContent? (MapContent doesn't need every detail from places)
  isVisible: boolean;
}

const MapContent = ({ places, isVisible }: MapContentProps) => {
  const navigation = useNavigation();

  const onPressMarker = (placeInfo) => {
    navigation.navigate(routes.PLACE_DETAILS, { basicPlaceInfo: placeInfo });
  };

  return (
    <View style={[styles.content_wrapper, { display: isVisible ? 'flex' : 'none' }]}>
      <Text type={'heading'}>MapContent</Text>
      {places.map((place) => {
        const { id, name, locationDescriptor, openStatus, isFree, cheapestItemInfo, pricePoint, placeName } = place;
        return (
          <Pressable key={id} onPress={() => onPressMarker(place)} style={styles.mock_marker}>
            <Text>
              {id} {placeName}
            </Text>
            {/* <Text>
              {id} {locationDescriptor ? name + ' - ' + locationDescriptor : name}
            </Text> */}
            <Text>{openStatus}</Text>
            <Text>{pricePoint}</Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  content_wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'dodgerblue',
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  mock_marker: {
    borderColor: 'red',
    borderWidth: 5,
  },
});

export default MapContent;
