import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button, Divider, Icon, Label, Text } from '@components';
import routes from '@routes';
import { fontColors } from '@constants';

// todo: uncomment 'view floor maps' button after MVP

type FloorsOverviewProps = {
  placeId: number;
  floors: any[];
  // notes: any[]; // * not in MVP
};

const FloorsOverview = ({
  placeId,
  floors,
}: //  notes
FloorsOverviewProps) => {
  // const navigation = useNavigation();

  // const goToFloorMapsScreen = () => {
  //   // console.log('goToFloorMapsScreen', JSON.stringify(floors, null, 2));
  //   navigation.navigate(routes.FLOOR_MAPS, { placeId, basicFloors: floors });
  // };

  const getFloorsInDescendingOrder = () => {
    const reorderedFloors = floors?.slice().reverse();
    return reorderedFloors;
  };

  return (
    <View style={styles.restroom_info_wrapper}>
      {/* <Button
        text={'View floor maps'}
        iconRight={'chevron_right'}
        onPress={goToFloorMapsScreen}
        buttonStyle={{ alignSelf: 'flex-end' }}
      /> */}

      {getFloorsInDescendingOrder()?.map((floor, index) => {
        const { floorCode, order, restroomTypes, locations } = floor;
        const floorLocationCount = locations.length;

        return (
          <View key={floorCode} style={styles.floor_wrapper}>
            <Label
              text={floorCode === 'floor_2' ? 'dsjfnjfndskjfnjsdnfdsjfdmkf' : floorCode}
              // text={floorCode}
              textType={'label_large'}
              wrapperStyle={styles.floor_label_wrapper}
            />
            <Divider isVertical />
            <View style={styles.genders_and_types_wrapper}>
              {restroomTypes?.map((feature, index, array) => {
                const { gender, type } = feature;
                const iconName = type === 'accessible' ? `${gender}_${type}` : gender;
                const prevFeature = array[index - 1];
                const isFirstFeature = index === 0;
                const isNewGender = gender !== prevFeature?.gender;
                return (
                  <Icon
                    key={`${gender}${type}`}
                    icon={`gender_${iconName}_min_width`}
                    isSquare={false}
                    iconStyle={[styles.gender_icon, !isFirstFeature && isNewGender && styles.new_gender_icon]}
                  />
                );
              })}
              {!restroomTypes && <Text>-</Text>}
            </View>

            {floorLocationCount > 0 && (
              <View style={styles.floor_location_count_wrapper}>
                <Icon icon={'map'} iconStyle={styles.marker_icon} />
                <Text style={styles.floor_location_count_text}>{floorLocationCount}</Text>
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  restroom_info_wrapper: {
    borderColor: 'red',
    borderWidth: 5,
  },

  floor_wrapper: {
    flexDirection: 'row',
    borderColor: 'orange',
    borderWidth: 5,
  },

  floor_label_wrapper: {
    marginVertical: 12,
    marginHorizontal: 16,
    // minWidth: 100,
    borderColor: 'green',
    borderWidth: 1,
  },

  genders_and_types_wrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    borderColor: 'yellow',
    borderWidth: 5,
  },
  gender_icon: {
    // height: 20,
    marginRight: 4,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  new_gender_icon: {
    marginLeft: 4,
  },

  floor_location_count_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  marker_icon: {
    marginRight: 4,
    tintColor: fontColors.MEDIUM_GRAY,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  floor_location_count_text: {
    minWidth: 20,
    color: fontColors.MEDIUM_GRAY,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
});

export default FloorsOverview;
