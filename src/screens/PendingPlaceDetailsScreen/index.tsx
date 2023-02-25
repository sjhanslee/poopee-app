import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Button, Text } from '@atoms';
import { Screen } from '@organisms';
import { PlaceDetailsContent } from '@templates';
import ReviewFormModal from './ReviewFormModal';
import { defaultStyles } from '@constants';

import { useQuery } from '@apollo/client';
import { GET_PENDING_PLACE } from '@gql';

type PendingPlaceDetailsScreenProps = {
  route: any;
};

const PendingPlaceDetailsScreen = ({ route }: PendingPlaceDetailsScreenProps) => {
  const [showFormModal, setShowFormModal] = useState(false);

  // const { placeId, placeName } = route.params;
  const { placeBasicInfo } = route.params;
  const {
    _id,
    // name,
    // areaName,
    // generalCategory,
    // specificCategory,
    // coordinates,
    // imageUrls,
    // mainImageUrl,
    // restroomImages,
    // restroomFeatures,
    // locationCount,
    // createdAt,
    // updatedAt,
  } = placeBasicInfo;
  // console.log('PendingPlaceDetailsScreen:', _id);

  const { loading, error, data } = useQuery(GET_PENDING_PLACE, {
    // variables: { placeId },
    variables: { placeId: _id },
    onCompleted: () => {
      // console.log('✅ PendingPlaceDetailsScreen onCompleted', JSON.stringify(data, null, 2));
      // console.log('✅ PendingPlaceDetailsScreen onCompleted floors', JSON.stringify(data.place.floors, null, 2));
    },
    onError: () => {
      console.log('PendingPlaceDetailsScreen onError:', JSON.stringify(error, null, 2));
    },
  });

  const toggleFormModalVisibility = () => {
    setShowFormModal((prevState) => !prevState);
  };

  const onPressReviewPlace = () => {
    toggleFormModalVisibility(); // * show FormModal
  };

  if (loading) {
    return (
      <Screen isContentCentered>
        <ActivityIndicator />
      </Screen>
    );
  }

  if (error) {
    return (
      <Screen isContentCentered>
        <Text>ERROR</Text>
      </Screen>
    );
  }

  // todo: use cleansePendingPlace function in Backup Code page in Notion if assuming that the submitted place format is correct is risky
  const omitTypename = (key, value) => (key === '__typename' ? undefined : value);
  const cleansedPendingPlace = JSON.parse(JSON.stringify(data.place), omitTypename);

  return (
    <PlaceDetailsContent
      // place={data.place}
      place={{ ...placeBasicInfo, ...data.place }}
    >
      <View style={styles.review_place_button_wrapper}>
        <Button
          text={'Review Place'}
          isFloating
          onPress={onPressReviewPlace}
          buttonStyle={styles.review_place_button}
        />
      </View>
      <>
        {showFormModal && (
          <ReviewFormModal
            // placeId={placeId}
            placeId={_id}
            submittedPlace={cleansedPendingPlace} // data.place
            isVisible={showFormModal}
            onClose={toggleFormModalVisibility}
          />
        )}
      </>
    </PlaceDetailsContent>
  );
};

const styles = StyleSheet.create({
  review_place_button: {
    // position: 'absolute',
    // right: 16,
    // bottom: 16,
  },
  review_place_button_wrapper: {
    position: 'absolute',
    right: 0,
    bottom: 24,
    left: 0,
    alignItems: 'center',
    // borderColor: 'red',
    // borderWidth: 5,
  },
});

export default PendingPlaceDetailsScreen;
