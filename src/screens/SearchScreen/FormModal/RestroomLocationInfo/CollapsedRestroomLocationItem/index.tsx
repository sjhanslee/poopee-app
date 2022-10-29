import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Label, Text } from '@components';

// todo: wip

interface CollapsedRestroomLocationItemProps {
  locationInfo: any;
  index: number;
  setCurrentLocationIndex: any;
}

const CollapsedRestroomLocationItem = ({
  locationInfo,
  index,
  setCurrentLocationIndex,
}: CollapsedRestroomLocationItemProps) => {
  return (
    <Pressable
      key={locationInfo.id}
      onPress={() => setCurrentLocationIndex(index)}
      // style={{ borderColor: 'orange', borderWidth: 5 }}
    >
      <View style={styles.collapsed_restroom_location_wrapper}>
        <Label
          title={
            locationInfo.floorDescription
              ? locationInfo.nearbyPlace
                ? `${locationInfo.floorDescription}, near ${locationInfo.nearbyPlace}`
                : `${locationInfo.floorDescription}`
              : `Location ${locationInfo.id}`
          }
        />
        {/* <Label title={`Location ${locationInfo.id}`} /> */}
        <View style={styles.collapsed_restroom_location_summary_wrapper}>
          <View style={styles.collapsed_restroom_location_gender_wrapper}>
            <Text>🚹</Text>
          </View>
          <View style={styles.collapsed_restroom_location_gender_wrapper}>
            <Text>🚺</Text>
          </View>
          <View>
            <Text>🚻</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  collapsed_restroom_location_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    // margin: 4,
    paddingHorizontal: 16,
    paddingVertical: 24,
    paddingRight: 16,
    // backgroundColor: 'brown',
  },
  collapsed_restroom_location_summary_wrapper: {
    flexDirection: 'row',
    marginLeft: 16,
    borderColor: 'blue',
    borderWidth: 1,
  },
  collapsed_restroom_location_gender_wrapper: {
    marginRight: 8,
    // borderColor: 'green',
    // borderWidth: 1,
  },
});

export default CollapsedRestroomLocationItem;
