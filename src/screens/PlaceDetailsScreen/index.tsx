import React, { useEffect, useState } from 'react';
import { FlatList, Image, ImageBackground, ScrollView, StyleSheet, View } from 'react-native';
import { Badge, Divider, Icon, Label, Text } from '@components';
import MainInfo from './MainInfo';
import PriceList from './PriceList';
import TEMP_PLACE_DETAILS from './TEMP_PLACE_DETAILS.json';
import { colors, fontColors } from '@constants';
import { getCurrencySymbol } from '@utils';
import RestroomInfo from './RestroomInfo';

// * for 11/4 Friday ~
// todo: Overview

type DetailedPlaceInfo = {
  id: number;
  address: string;
  phoneNumber: string;
  images: any[]; // !
  mediaUrls: any[]; // !
  facilities: string[];
  amenities: string[];
  accessibilityFeatures: string[];
  other: any;
  reports: any[];
  floors: any[];
  restroomLocations: any[];
  openingHours: any[];
  items: any[];
  tipInfo: any;
  notes: any;
  hasStandardParking: boolean;
  hasAccessibleParking: boolean;
  hasMultipleEntrances: boolean;
  entrances: any[];
  ratings: any[];
  reviews: any[];
  reviewTags: string[];
  rating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
};

type PlaceDetailsScreenProps = {
  //
};

const PlaceDetailsScreen = ({ navigation, route }) => {
  const { basicPlaceInfo } = route.params;
  // console.log('PlaceDetailsScreen basicPlaceInfo:', JSON.stringify(basicPlaceInfo, null, 2));
  const {
    // id,
    // name,
    // locationDescriptor,
    generalCategory,
    specificCategory,
    coordinatesInfo,
    mainImageUrl,
    restroomFacilityImages,
    restroomFeatures,
    restroomLocationCount,
    isOpen,
    isTemporarilyClosed,
    // openingHours,
    isFree,
    cheapestItemInfo,
    paymentMethods,
    isKeyRequired,
    isPasscodeRequired,
    // hasStandardParking,
    // hasAccessibleParking,
    rating,
    numberOfReviews,
    createdAt,
    updatedAt,
    openStatus,
    pricePoint, // ! rename to costStatus?
    placeName,
  } = basicPlaceInfo;

  const [detailedPlaceInfo, setDetailedPlaceInfo] = useState<DetailedPlaceInfo>({});
  // console.log('detailedPlaceInfo:', JSON.stringify(detailedPlaceInfo, null, 2));
  // console.log('detailedPlaceInfo?.restroomLocations.length', detailedPlaceInfo?.restroomLocations?.length);
  // console.log('detailedPlaceInfo?.restroomLocations', JSON.stringify(detailedPlaceInfo?.restroomLocations, null, 2));
  const { floors, restroomLocations, openingHours, items, notes } = detailedPlaceInfo;
  // console.log('PlaceDetailsScreen floors:', floors);

  // console.log('PlaceDetailsScreen placeName:', placeName, detailedPlaceInfo.id);

  // useEffect(() => {
  //  fetch(`....${id}`)
  //   .then(res => res.json())
  //   .then(res => {
  //     setState(res.data)
  //   })
  // }, []);

  useEffect(() => {
    setDetailedPlaceInfo(TEMP_PLACE_DETAILS.data);
  }, []);

  // ! temp -> add more photos probs
  const getImages = () => {
    const mainImage = { gender: null, category: null, floor: null, imageCategory: 'exterior', url: mainImageUrl };
    const cardImages = [mainImage, ...restroomFacilityImages];
    // console.log('cardImages:', JSON.stringify(cardImages, null, 2));
    return cardImages;
  };

  return (
    // <Screen>
    <ScrollView style={styles.scroll_view} contentContainerStyle={styles.scroll_view_content_wrapper}>
      <View style={styles.top_images_wrapper}>
        <FlatList
          data={getImages()}
          renderItem={({ item }) => <Image source={{ uri: item.url }} resizeMode={'cover'} style={styles.top_image} />}
          ItemSeparatorComponent={() => <Divider isTransparent isVertical thicknessLevel={'thin'} />}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.vertical_scrollable_top_images_wrapper}
        />
      </View>

      <MainInfo
        placeName={placeName}
        pricePoint={pricePoint}
        specificCategory={specificCategory}
        restroomLocationCount={restroomLocationCount}
        openStatus={openStatus}
        openingHours={openingHours}
        restroomFeatures={restroomFeatures}
      />

      <Divider style={styles.line_divider} />

      <RestroomInfo floors={floors} notes={notes} />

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

export default PlaceDetailsScreen;
