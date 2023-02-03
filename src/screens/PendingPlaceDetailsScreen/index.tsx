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

  const { placeId, placeName } = route.params;

  const { loading, error, data } = useQuery(GET_PENDING_PLACE, {
    variables: { placeId },
    onCompleted: () => {
      console.log('✅ PendingPlaceDetailsScreen onCompleted', JSON.stringify(data, null, 2));
    },
    onError: () => {
      console.log('PendingPlaceDetailsScreen onError:', JSON.stringify(error, null, 2));
    },
  });

  const toggleFormModalVisibility = () => {
    setShowFormModal((prevState) => !prevState);
  };

  const onPressReviewPlace = () => {
    // console.log('PendingPlaceDetailsScreen onPressReviewPlace:');
    // * show FormModal
    toggleFormModalVisibility();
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

  return (
    <PlaceDetailsContent place={data.place}>
      <View style={styles.review_place_button_wrapper}>
        <Button text={'Review Place'} onPress={onPressReviewPlace} buttonStyle={styles.review_place_button} />
      </View>
      <>
        {showFormModal && (
          <ReviewFormModal
            submittedPlaceInfo={data.place}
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
    ...defaultStyles.shadow_dark,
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
