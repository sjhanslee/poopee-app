import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button, Label } from '@atoms';
import { FloorItem } from '@molecules';
import routes from '@routes';
import { FloorInput, RestroomSuggestion } from '@types';
import { getFloorRestroomFeatures } from '@utils';
import { useTranslation } from '@hooks';

// todo: work on adding 'view floor maps' button after MVP
// todo: rename component? something related to floor guide

interface FloorItemListProps {
  placeId: number;
  floors: FloorInput[];
  restroomSuggestions?: RestroomSuggestion[];
  isAdmin?: boolean;
}

const FloorItemList = ({ placeId, floors, restroomSuggestions, isAdmin = false }: FloorItemListProps) => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  // const [selectedFloorCode, setSelectedFloorCode] = useState('');
  // const [selectedLocationImageUrl, setSelectedLocationImageUrl] = useState('');

  // console.log('FloorItemList placeId:', placeId, 'floors', JSON.stringify(floors, null, 2));

  const reversedFloors = floors.slice().reverse(); // * reverse floors without mutating the array

  const goToFloorGuideScreen = (floorCode: string) => {
    navigation.navigate(routes.FLOOR_GUIDE, {
      placeId: placeId,
      initialFloorCode: floorCode,
      floors: floors,
      restroomSuggestions: restroomSuggestions,
      isAdmin: isAdmin,
    });
  };

  const onPressSeeFloorGuideButton = () => {
    const firstFloorIndex = floors.findIndex((floor) => floor.floorCode === 'floor_1'); // index of 'floor_1'
    const initialFloorCode = firstFloorIndex !== -1 ? floors[firstFloorIndex].floorCode : floors[0].floorCode; // set 1st floor or lowest floor (can be basement level) as initial floor
    goToFloorGuideScreen(initialFloorCode);
  };

  const onPressFloorItem = (floorCode: string) => {
    // console.log('onPressFloorItem:', floorCode);
    goToFloorGuideScreen(floorCode);
  };

  return (
    <View style={styles.floor_guide_wrapper}>
      <View style={styles.label_and_see_details_button_wrapper}>
        <Label text={t('place_details_content.floor_guide')} />
        <Button
          text={t('place_details_content.see_details')}
          iconRight={'chevron_right'}
          buttonType={'text'}
          onPress={onPressSeeFloorGuideButton}
        />
      </View>
      {reversedFloors.map((floor) => {
        const { floorCode, order, restroomFeatures, locations } = floor;
        // const isSelectedFloor = selectedFloorCode === floorCode; // ! delete (old)
        return (
          <FloorItem
            key={floorCode}
            floorCode={floorCode}
            order={order}
            // * will use 'restroomFeatures' in PlaceDetailsScreen and 'getFloorRestroomFeatures(locations)' in PendingPlaceDetailsScreen
            restroomFeatures={restroomFeatures || getFloorRestroomFeatures(locations)}
            locationCount={locations.length}
            isViewOnly
            onPress={() => onPressFloorItem(floorCode)}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  floor_guide_wrapper: {
    marginTop: 16, // shouldn't set it to 24 since 'see_details' button has paddingTop of 8
    marginBottom: 24,
  },

  label_and_see_details_button_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16, // shouldn't set it to 24 since 'see_details' button has paddingBottom of 8
    marginLeft: 16,
  },
});

export default FloorItemList;
