import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Divider, Heading, Text } from '@atoms';
import { Screen } from '@organisms';
import MainInfo from '../PlaceDetailsScreen/MainInfo';
import PriceList from '../PlaceDetailsScreen/PriceList';
import FloorsOverview from '../PlaceDetailsScreen/FloorsOverview';
import ReviewFormModal from './ReviewFormModal';
import { colors, defaultStyles } from '@constants';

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
      // console.log('PendingPlaceDetailsScreen onCompleted', JSON.stringify(data, null, 2));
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
    <>
      <ScrollView style={styles.scroll_view} contentContainerStyle={styles.scroll_view_content_wrapper}>
        <Heading text={'PendingPlaceDetailsScreen'} />
        {/* <View style={styles.top_images_wrapper}>
        <FlatList
          data={getImages()}
          renderItem={({ item }) => <Image source={{ uri: item.url }} resizeMode={'cover'} style={styles.top_image} />}
          ItemSeparatorComponent={() => <Divider isTransparent isVertical thicknessLevel={'thin'} />}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.vertical_scrollable_top_images_wrapper}
        />
      </View> */}

        {/* <MainInfo
        placeName={placeName}
        pricePoint={pricePoint}
        specificCategory={specificCategory}
        restroomLocationCount={restroomLocationCount}
        openStatus={openStatus}
        openingHours={openingHours}
        restroomFeatures={restroomFeatures}
      /> */}
        {/* <MainInfo
        placeName={data.place.name}
        pricePoint={pricePoint}
        specificCategory={specificCategory}
        restroomLocationCount={restroomLocationCount}
        openStatus={openStatus}
        openingHours={openingHours}
        restroomFeatures={restroomFeatures}
      /> */}

        <Divider style={styles.line_divider} />

        {/* <FloorsOverview placeId={id} floors={floors} notes={notes} /> */}
        <FloorsOverview
          placeId={data?.place._id}
          floors={data?.place.floors}
          // notes={notes}
        />

        <Divider style={styles.line_divider} />

        {/* <PriceList labelText={'Price List'} items={items} /> */}
        <PriceList labelText={'Price List'} items={data?.place.items} />
      </ScrollView>

      <View
        style={{
          position: 'absolute',
          right: 0,
          bottom: 24,
          left: 0,
          alignItems: 'center',
          // borderColor: 'red',
          // borderWidth: 5,
        }}
      >
        <Button
          text={'Review Place'}
          onPress={onPressReviewPlace}
          buttonStyle={{
            // position: 'absolute',
            // right: 16,
            // bottom: 16,
            ...defaultStyles.shadow_dark,
          }}
        />
      </View>

      {showFormModal && (
        <ReviewFormModal
          submittedPlaceInfo={data.place}
          isVisible={showFormModal}
          onClose={toggleFormModalVisibility}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  scroll_view: {
    backgroundColor: colors.BACKGROUND,
    // backgroundColor: colors.WHITE,
    // borderColor: 'red',
    // borderWidth: 5,
  },
  scroll_view_content_wrapper: {
    paddingBottom: 160,
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  top_images_wrapper: {
    //
  },
  vertical_scrollable_top_images_wrapper: {
    //
  },
  top_image: {
    width: 300,
    height: 200,
  },
  line_divider: {
    height: 1,
    marginHorizontal: 16,
    marginVertical: 24,
  },
});

export default PendingPlaceDetailsScreen;
