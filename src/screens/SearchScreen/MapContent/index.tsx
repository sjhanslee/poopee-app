import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@components';
import routes from '@routes';

// todo: change all 'is___Visible' states to 'show___'
// todo: wip

interface MapContentProps {
  places: any; // ! should pass the least amount of info to MapContent? (MapContent doesn't need every detail from places)
  isVisible: boolean;
}

const MapContent = ({ places, isVisible }: MapContentProps) => {
  return (
    <View style={[styles.content_wrapper, { display: isVisible ? 'flex' : 'none' }]}>
      <Text type={'heading'}>MapContent</Text>
      {places.map((place) => {
        const { id, title, isFree, cheapestItemInfo, pricePoint } = place;
        return (
          <View key={id} style={styles.mock_marker}>
            <Text>
              {id} {title}
            </Text>
            <Text>{pricePoint}</Text>
          </View>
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
