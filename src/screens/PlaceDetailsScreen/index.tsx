import React, { useEffect, useState } from 'react';
import { FlatList, Image, ScrollView, StyleSheet, View } from 'react-native';
import { Badge, Divider, Heading, Icon, IconButton, Screen, Text } from '@components';
import { colors, defaultStyles, fontColors } from '@constants';
import GendersAndTypes from './GendersAndTypes';

const PlaceDetailsScreen = ({ navigation, route }) => {
  const { basicPlaceInfo } = route.params;
  // console.log('PlaceDetailsScreen basicPlaceInfo:', JSON.stringify(basicPlaceInfo, null, 2));

  const [detailedPlaceInfo, setDetailedPlaceInfo] = useState({});
  // console.log('detailedPlaceInfo:', JSON.stringify(detailedPlaceInfo?.restroomLocations, null, 2));
  // console.log('detailedPlaceInfo?.restroomLocations.length', detailedPlaceInfo?.restroomLocations?.length);

  const {
    id,
    name,
    locationDescriptor,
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
  } = basicPlaceInfo;

  // useEffect(() => {
  //  fetch(`....${id}`)
  //   .then(res => res.json())
  //   .then(res => {
  //     setState(res.data)
  //   })
  // }, []);

  // useEffect(() => {
  //   setDetailedPlaceInfo();
  // }, []);

  // const renderOpenStatus = (status) => {
  //   switch (status) {
  //     case 'open':
  //       return 'Open';
  //     case 'closes_soon':
  //       return 'Open (closes soon)';
  //     case 'opens_soon':
  //       return 'Closed (opens soon)';
  //     case 'closed':
  //       return 'Closed';
  //     case 'temporarily_closed':
  //       return 'Temporarily closed';
  //     default: // do nothing
  //       break;
  //   }
  // };

  // ! temp -> add more photos probs
  const getImages = () => {
    const mainImage = { gender: null, category: null, floor: null, imageCategory: 'exterior', url: mainImageUrl };
    const cardImages = [mainImage, ...restroomFacilityImages];
    // console.log('cardImages:', JSON.stringify(cardImages, null, 2));
    return cardImages;
  };

  return (
    <ScrollView style={styles.scroll_view} contentContainerStyle={styles.scroll_view_content_wrapper}>
      <View style={styles.top_images_wrapper}>
        <FlatList
          data={getImages()}
          renderItem={({ item }) => <Image source={{ uri: item.url }} resizeMode={'cover'} style={styles.image} />}
          ItemSeparatorComponent={() => <Divider isTransparent isVertical thicknessLevel={'thin'} />}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.image_flat_list}
        />
      </View>

      {/* <View style={styles.keywords_content_wrapper}>
        <View style={styles.keyword_wrapper}>
          <Text type={'button'} excludeFontPadding style={{ color: fontColors.GREEN, fontWeight: 'bold' }}>
            {renderOpenStatus(openStatus)}
          </Text>
        </View>
        <View style={styles.keyword_wrapper}>
          <Text type={'button'} excludeFontPadding style={{ fontWeight: 'bold' }}>
            {pricePoint}
          </Text>
        </View>
        <View style={styles.keyword_wrapper}>
          <Text type={'button'} excludeFontPadding>
            {specificCategory}
          </Text>
        </View>
        <View style={styles.keyword_wrapper}>
          <Text type={'button'} excludeFontPadding>
            New
          </Text>
        </View>
        <View style={styles.keyword_wrapper}>
          <Text type={'button'} excludeFontPadding style={{ fontSize: 13 }}>
            🔑
          </Text>
        </View>
      </View> */}

      <View style={styles.main_info_wrapper}>
        <Heading text={locationDescriptor ? `${name} - ${locationDescriptor}` : name} style={styles.title_text} />
        <View style={styles.badges_wrapper}>
          <Badge text={pricePoint} wrapperStyle={styles.badge} />
          <Badge text={specificCategory} wrapperStyle={styles.badge} />
          <Badge text={`${restroomLocationCount} restroom locations`} />
        </View>

        <View style={styles.opening_hours_wrapper}>
          <Icon icon={'clock'} iconStyle={styles.icon_left} />
          <Badge text={openStatus} wrapperStyle={styles.badge_open_status} />
          <Text>Sun 10AM - 11PM</Text>
          <IconButton icon={'chevron_down'} buttonType={'text'} />
        </View>

        <View style={styles.notice_wrapper}>
          <Icon icon={'megaphone'} iconStyle={styles.icon_left} />
          <Text numberOfLines={2} style={styles.notice_text}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus aperiam distinctio possimus dignissimos
            repudiandae! Aspernatur itaque, ea, alias voluptas expedita recusandae beatae laborum iste voluptatum, autem
            commodi ullam doloremque quasi.
          </Text>
        </View>

        <GendersAndTypes restroomFeatures={restroomFeatures} />
      </View>
      <Divider style={styles.line_divider} />

      {/* <View style={styles.map_wrapper}>
        <Text>
          {coordinatesInfo.latitude}, {coordinatesInfo.longitude}
        </Text>
      </View> */}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll_view: {
    backgroundColor: colors.BACKGROUND,
    // borderColor: 'red',
    // borderWidth: 5,
  },
  scroll_view_content_wrapper: {
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  top_images_wrapper: {
    //
  },
  image_flat_list: {
    //
  },
  image: {
    width: 300,
    height: 200,
  },
  main_info_wrapper: {
    paddingVertical: 24,
    paddingHorizontal: 16,
    // borderColor: 'green',
    // borderWidth: 5,
  },
  title_text: {
    marginBottom: 16,
    paddingHorizontal: 0,
    paddingVertical: 0,
    color: fontColors.DARK_GRAY,
  },
  badges_wrapper: {
    flexDirection: 'row',
    marginBottom: 16,
    borderColor: 'blue',
    borderWidth: 1,
  },
  badge: {
    marginRight: 8,
  },
  opening_hours_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    borderColor: 'orange',
    borderWidth: 1,
  },
  icon_left: {
    marginRight: 16,
  },
  notice_wrapper: {
    flexDirection: 'row',
    marginBottom: 24, // 16
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  notice_text: {
    flex: 1,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  badge_open_status: {
    marginRight: 24,
  },
  line_divider: {
    height: 1,
    marginHorizontal: 16,
  },
  keywords_content_wrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingTop: 20,
    paddingLeft: 20,
    paddingRight: 10,
    borderColor: 'dodgerblue',
    borderWidth: 5,
  },
  keyword_wrapper: {
    alignSelf: 'flex-start', //! temp, need this for ratings_wrapper and temp key emoji
    paddingHorizontal: 7,
    paddingVertical: 2,
    marginRight: 10,
    marginBottom: 10,
    borderRadius: 100, //! should I find actually 1/2 value of width or height?
    backgroundColor: colors.WHITE, // #F6F3F2 , #EAEAEA
    ...defaultStyles.shadow_light,
  },
  map_wrapper: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: 'orange',
    borderWidth: 5,
    backgroundColor: 'lightgreen',
  },
});

export default PlaceDetailsScreen;
