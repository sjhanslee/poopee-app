import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button, Divider, Icon, Label, Text } from '@components';
import routes from '@routes';
import { fontColors } from '@constants';

type RestroomInfoProps = {
  placeId: number;
  floors: any[];
  notes: any[];
};

const RestroomInfo = ({ placeId, floors, notes }: RestroomInfoProps) => {
  const navigation = useNavigation();

  const goToFloorMapsScreen = () => {
    // console.log('goToFloorMapsScreen', JSON.stringify(floors, null, 2));
    navigation.navigate(routes.FLOOR_MAPS, { placeId, basicFloors: floors });
  };

  const getFloorsInDescendingOrder = () => {
    const reorderedFloors = floors?.slice().reverse();
    return reorderedFloors;
  };

  return (
    <View style={styles.restroom_info_wrapper}>
      <Button
        text={'View floor maps'}
        iconRight={'chevron_right'}
        onPress={goToFloorMapsScreen}
        buttonStyle={{ alignSelf: 'flex-end' }}
      />

      {getFloorsInDescendingOrder()?.map((floor) => {
        const { name, restroomLocationCount, restroomFeatures } = floor;
        return (
          <View key={name} style={styles.floor_wrapper}>
            <Label text={name} textType={'label_large'} wrapperStyle={styles.floor_label_wrapper} />
            <Divider isVertical />
            <View style={styles.genders_and_types_wrapper}>
              {restroomFeatures?.map((feature, index, array) => {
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
              {!restroomFeatures && <Text>-</Text>}
            </View>

            {restroomLocationCount > 0 && (
              <View style={styles.floor_restroom_location_count_wrapper}>
                <Icon icon={'map'} iconStyle={styles.marker_icon} />
                <Text style={styles.restroom_location_count_text}>{restroomLocationCount}</Text>
              </View>
            )}
          </View>
        );
      })}

      <View style={styles.notes_wrapper}>
        <Text>NOTE:</Text>
        {notes?.map((note, index) => {
          return <Text key={index}>- {note}</Text>;
        })}
      </View>

      {/* <Button
        text={'View floor maps'}
        iconRight={'chevron_right'}
        onPress={goToFloorMapsScreen}
        buttonStyle={{ alignSelf: 'flex-end' }}
      /> */}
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
    // borderColor: 'yellow',
    // borderWidth: 5,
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

  floor_restroom_location_count_wrapper: {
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
  restroom_location_count_text: {
    minWidth: 20,
    color: fontColors.MEDIUM_GRAY,
    // borderColor: 'blue',
    // borderWidth: 1,
  },

  notes_wrapper: {
    marginVertical: 24,
    marginHorizontal: 16,
    borderColor: 'green',
    borderWidth: 5,
  },
});

export default RestroomInfo;
