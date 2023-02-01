import React from 'react';
import { ActivityIndicator, FlatList, Image, ScrollView, StyleSheet, View } from 'react-native';
import { Divider, Text } from '@atoms';
import { Screen } from '@organisms';
import MainInfo from './MainInfo';
import FloorsOverview from './FloorsOverview';
import PriceList from './PriceList';
import { colors } from '@constants';
import TempLoadingImage from '@images/gray_rectangle.png';
import { getPlaceFullName } from '@utils';

import { useQuery } from '@apollo/client';
import { GET_PLACE } from '@gql';

// todo: work on top images flatlist

type PlaceDetailsScreenProps = {
  //
};

const PlaceDetailsScreen = ({ navigation, route }) => {
  // const { placeId, placeName } = route.params;
  const { placeBasicInfo } = route.params;
  const {
    _id,
    name,
    areaName,
    generalCategory,
    specificCategory,
    coordinates,
    imageUrls,
    mainImageUrl,
    restroomImages,
    restroomFeatures,
    locationCount,
    // createdAt,
    updatedAt,
  } = placeBasicInfo;
  /* stuff I can also pass through route.params
      _id,
      name,
      areaName,
      generalCategory
      specificCategory
      coordinates
      imageUrls
      mainImageUrl
      restroomImages
      restroomFeatures
      locationCount
      createdAt
      updatedAt
  */

  const { loading, error, data } = useQuery(GET_PLACE, {
    // variables: { placeId: placeId },
    variables: { placeId: _id },
    onCompleted: () => {
      console.log('PlaceDetailsScreen onCompleted', JSON.stringify(data, null, 2));
    },
    onError: () => {
      console.log('PlaceDetailsScreen onError:', JSON.stringify(error, null, 2));
    },
  });

  // console.log('1️⃣ PlaceDetailsScreen placeId:', placeId, JSON.stringify(data, null, 2));
  // console.log('1️⃣ PlaceDetailsScreen placeId:', _id, JSON.stringify(data, null, 2));

  // const { id, floors, openStatus, openingHours, items, notes } = detailedPlaceInfo;

  // ! temp -> add more photos probs
  // const getImages = () => {
  //   const mainImage = { gender: null, category: null, floor: null, imageCategory: 'exterior', url: mainImageUrl };
  //   const cardImages = [mainImage, ...restroomFacilityImages];
  //   // console.log('cardImages:', JSON.stringify(cardImages, null, 2));
  //   return cardImages;
  // };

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

  // const { specificCategory, imageUrls, floors, items } = data.place;
  // const mainImageUrl = imageUrls[0];
  const { floors, items } = data.place;

  const tempCheapestItem = { price: 3.5, currencyCode: 'USD' };
  const tempPricePoint = '$999';

  return (
    // <Screen>
    <ScrollView style={styles.scroll_view} contentContainerStyle={styles.scroll_view_content_wrapper}>
      <View style={styles.top_images_wrapper}>
        {/* <FlatList
          data={getImages()}
          renderItem={({ item }) => <Image source={{ uri: item.url }} resizeMode={'cover'} style={styles.top_image} />}
          ItemSeparatorComponent={() => <Divider isTransparent isVertical thicknessLevel={'thin'} />}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.vertical_scrollable_top_images_wrapper}
        /> */}
        <Image
          source={{ uri: mainImageUrl }}
          defaultSource={TempLoadingImage}
          resizeMode={'cover'}
          style={{ height: 200 }}
        />
      </View>

      <MainInfo
        placeName={getPlaceFullName(name, areaName)}
        pricePoint={tempPricePoint}
        specificCategory={specificCategory}
        locationCount={locationCount}
        // openStatus={openStatus} // * not in MVP
        // openingHours={openingHours} // * not in MVP
        restroomFeatures={restroomFeatures}
      />

      <Divider style={styles.line_divider} />

      <FloorsOverview
        // placeId={placeId}
        placeId={_id}
        floors={floors}
        // notes={notes} // * not in MVP
      />

      <Divider style={styles.line_divider} />

      <PriceList labelText={'Price List'} items={items} />
    </ScrollView>
    // </Screen>
  );
};

const styles = StyleSheet.create({
  scroll_view: {
    backgroundColor: colors.BACKGROUND,
    // backgroundColor: colors.WHITE,
    borderColor: 'red',
    borderWidth: 5,
  },
  scroll_view_content_wrapper: {
    paddingBottom: 160,
    borderColor: 'blue',
    borderWidth: 5,
  },
  top_images_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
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

export default PlaceDetailsScreen;
