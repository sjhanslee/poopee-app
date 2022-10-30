import React, { useEffect, useState } from 'react';
import { FlatList, Image, ScrollView, StyleSheet, View } from 'react-native';
import { Screen, Text } from '@components';
import { colors, defaultStyles, fontColors } from '@constants';

const TEMP_PLACE_DETAILS = {
  // id: 1,
  // title: 'New York Public Library',
  // subtitle: 'Stephen A. Schwartzman Building',
  // generalCategory: 'Public',
  // specificCategory: 'Library',
  // isFree: true,
  // coordinates: {
  //   latitude: 40.75318,
  //   longitude: -73.98225,
  // },
  mainImages: [
    {
      albumId: 1,
      id: 1,
      title: 'accusamus beatae ad facilis cum similique qui sunt',
      url: 'https://via.placeholder.com/600/92c952',
      // thumbnailUrl: 'https://via.placeholder.com/150/92c952',
    },
    {
      albumId: 1,
      id: 2,
      title: 'reprehenderit est deserunt velit ipsam',
      url: 'https://via.placeholder.com/600/771796',
      // thumbnailUrl: 'https://via.placeholder.com/150/771796',
    },
    {
      albumId: 1,
      id: 3,
      title: 'officia porro iure quia iusto qui ipsa ut modi',
      url: 'https://via.placeholder.com/600/24f355',
      // thumbnailUrl: 'https://via.placeholder.com/150/24f355',
    },
    {
      albumId: 1,
      id: 4,
      title: 'culpa odio esse rerum omnis laboriosam voluptate repudiandae',
      url: 'https://via.placeholder.com/600/d32776',
      // thumbnailUrl: 'https://via.placeholder.com/150/d32776',
    },
  ], // ???
  tip: 'The 3rd floor restrooms are the cleanest of them all.',
  createdAt: null,
  updatedAt: null,
  hours: [
    { day: 'Sun', open: 12, close: 22 },
    { day: 'Mon', open: 16.5, close: 22 },
    { day: 'Tues', open: 12, close: 22.5 },
    { day: 'Wed', open: 0.1, close: 22 },
    { day: 'Thurs', open: 15, close: 22 },
    { day: 'Fri', open: 12, close: 22 },
    { day: 'Sat', open: 12, close: 22 },
  ],
  restroomLocations: [
    {
      id: 1,
      generalLocation: 'GF',
      specificLocation: null, // 'South', 'Far end', etc.
      nearbyPlace: 'Bartos Forum',
      // detailsVersion2: {
      //   male: {
      //     standard: { numberOfStalls: { toilet: 3, urinal: 0 }, images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }] },
      //     family: { numberOfStalls: { toilet: 1, urinal: 0 }, images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }] },
      //     accessible: { numberOfStalls: { toilet: 1, urinal: 0 }, images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }] },
      //   },
      //   female: {
      //     standard: { numberOfStalls: { toilet: 3 }, images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }] },
      //     family: { numberOfStalls: { toilet: 1 }, images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }] },
      //     accessible: { numberOfStalls: { toilet: 1 }, images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }] },
      //   },
      //   unisex: {
      //     standard: { numberOfStalls: { toilet: 3, urinal: 0 }, images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }] },
      //     family: { numberOfStalls: { toilet: 1, urinal: 0 }, images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }] },
      //     accessible: { numberOfStalls: { toilet: 1, urinal: 0 }, images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }] },
      //   },
      // },
      details: [
        {
          gender: 'female',
          type: 'standard',
          numberOfStalls: { urinal: 0, toilet: 3 },
          images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }],
          // reviews: [],
        },
        {
          gender: 'female',
          type: 'accessible',
          numberOfStalls: { urinal: 0, toilet: 1 },
          images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }],
          // reviews: [],
        },
        {
          gender: 'female',
          type: 'family',
          numberOfStalls: { urinal: 0, toilet: 1 },
          images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }],
          // reviews: [],
        },
      ],
    },
    {
      id: 2,
      generalLocation: '2F',
      specificLocation: null,
      nearbyPlace: 'Wertheim Study',
      details: [
        {
          gender: 'female',
          type: 'standard',
          numberOfStalls: { urinal: 0, toilet: 4 },
          images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }],
          // reviews: [],
        },
        {
          gender: 'female',
          type: 'accessible',
          numberOfStalls: { urinal: 0, toilet: 1 },
          images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }],
          // reviews: [],
        },
        {
          gender: 'male',
          type: 'standard',
          numberOfStalls: { urinal: 3, toilet: 3 },
          images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }],
          // reviews: [],
        },
        {
          gender: 'male',
          type: 'accessible',
          numberOfStalls: { urinal: 1, toilet: 1 },
          images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }],
          // reviews: [],
        },
      ],
    },
    {
      id: 3,
      generalLocation: '3F',
      specificLocation: 'south',
      nearbyPlace: 'Wallach Division',
      details: [
        {
          gender: 'female',
          type: 'standard',
          numberOfStalls: { urinal: 0, toilet: 5 },
          images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }],
          // reviews: [],
        },
      ],
    },
    {
      id: 4,
      generalLocation: '3F',
      specificLocation: 'north',
      nearbyPlace: 'Berg Collection',
      details: [
        {
          gender: 'male',
          type: 'standard',
          numberOfStalls: { urinal: 4, toilet: 4 },
          images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }],
          // reviews: [],
        },
        {
          gender: 'male',
          type: 'accessible',
          numberOfStalls: { urinal: 1, toilet: 1 },
          images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }],
          // reviews: [],
        },
        {
          gender: 'male',
          type: 'family',
          numberOfStalls: { urinal: 0, toilet: 1 },
          images: [{ imageUrl: 'https://picsum.photos/200/300', description: '' }],
          // reviews: [],
        },
      ],
    },
  ],
  items: [
    {
      id: 1,
      name: 'Water Bottle w/ Cheese Curly Fries',
      type: 'cheapest',
      price: 4.5,
      currency: 'USD',
      imageUrl: 'https://picsum.photos/200/300',
    },
    {
      id: 2,
      name: 'Grilled Cheese Swag Platter w/ Extra Cheese ',
      type: 'popular',
      price: 8.05,
      currency: 'USD',
      imageUrl: 'https://picsum.photos/200/300',
    },
  ],
  // hasPasscode: false,
  info: [
    {
      location: 'GF',
      features: {
        men: 0,
        women: 2,
        accessible: 1,
        family: 1,
        unisex: 1,
      },
      passcode: '4341',
    },
    {
      location: '2F',
      features: {
        men: 4,
        women: 4,
        accessible: 1,
        family: 1,
        unisex: 1,
      },
    },
    {
      location: '3F',
      features: {
        men: 3,
        women: 2,
        accessible: 1,
        family: 1,
        unisex: 1,
      },
    },
  ],
  notes: ['GF = Ground Floor'],
  rating: 3.2,
  doors: [
    { id: 1, entranceName: 'Fifth Avenue Entrance', coordinates: { latitude: 40.753727, longitude: -73.981876 } },
    { id: 2, entranceName: '42nd Street Entrance', coordinates: { latitude: 40.753011, longitude: -73.981844 } },
  ],
  indoorDirections: [
    {
      id: 1,
      imageUrl:
        'https://nypost.com/wp-content/uploads/sites/2/2020/06/200327_Yang_NYP_Features___Covid___NYPL_3.jpg?quality=90&strip=all&w=1236&h=820&crop=1',
      directionText: 'Enter building from main entrance.',
    },
    {
      id: 2,
      imageUrl: 'https://media.timeout.com/images/100451541/630/472/image.jpg',
      directionText: 'Walk up the stairs on the right.',
    },
    {
      id: 3,
      imageUrl:
        'http://www.mountainsoftravelphotos.com/USA%20-%20New%20York%20City/18%20Public%20Library/slides/13%20Hallway%20To%20The%20Map%20Division%20New%20York%20City%20Public%20Library%20Main%20Branch.jpg',
      directionText: 'Go straight down the hall and take a left.',
    },
  ],
};

const PlaceDetailsScreen = ({ navigation, route }) => {
  const [detailedPlaceInfo, setDetailedPlaceInfo] = useState({});
  // console.log('detailedPlaceInfo:', JSON.stringify(detailedPlaceInfo?.restroomLocations, null, 2));

  const { basicPlaceInfo } = route.params;
  // console.log('PlaceDetailsScreen basicPlaceInfo:', JSON.stringify(basicPlaceInfo, null, 2));
  const {
    id,
    title,
    subtitle,
    specificCategory,
    coordinatesInfo,
    restroomFacilityImages,
    restroomLocationCount,
    isFree,
    cheapestItemInfo,
  } = basicPlaceInfo;
  // console.log('isFree:', isFree);
  // console.log('restroomFacilityImages:', restroomFacilityImages);

  console.log('detailedPlaceInfo?.restroomLocations.length', detailedPlaceInfo?.restroomLocations?.length);

  // useEffect(() => {
  //  fetch(`....${id}`)
  //   .then(res => res.json())
  //   .then(res => {
  //     setState(res.data)
  //   })
  // }, []);

  useEffect(() => {
    setDetailedPlaceInfo(TEMP_PLACE_DETAILS);
  }, []);

  // const getPricePoint = () => {
  //   if (isFree) return 'Free';
  //   const cheapestItemIndex = items.findIndex((item) => item.type === 'cheapest');
  //   const budget = Math.ceil(items[cheapestItemIndex].price);
  //   return `$${budget}`;
  // };

  const renderOpenStatus = (status) => {
    switch (status) {
      case 'A':
        return (
          <Text type={'button'} excludeFontPadding style={{ color: fontColors.GREEN, fontWeight: 'bold' }}>
            Open
          </Text>
        );
      case 'B':
        return (
          <Text type={'button'} excludeFontPadding style={{ color: fontColors.GREEN, fontWeight: 'bold' }}>
            Open <Text style={{ color: fontColors.ORANGE }}>(closes soon)</Text>
          </Text>
        );
      case 'C':
        return (
          <Text type={'button'} excludeFontPadding style={{ color: fontColors.RED, fontWeight: 'bold' }}>
            Closed <Text style={{ color: fontColors.ORANGE }}>(opens soon)</Text>
          </Text>
        );
      case 'D':
        return (
          <Text type={'button'} excludeFontPadding style={{ color: fontColors.RED, fontWeight: 'bold' }}>
            Closed
          </Text>
        );
      default:
        break;
    }
  };

  return (
    <ScrollView style={styles.scroll_view} contentContainerStyle={styles.scroll_view_content_wrapper}>
      <View style={styles.top_images_wrapper}>
        <FlatList
          data={restroomFacilityImages}
          renderItem={({ item }) => (
            <Image source={{ uri: item.thumbnailUrl }} resizeMode={'cover'} style={styles.image} />
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.image_flat_list}
        />
      </View>

      {/* <View style={styles.keywords_content_wrapper}>
        <View style={styles.keyword_wrapper}>{renderOpenStatus('B')}</View>
        <View style={styles.keyword_wrapper}>
          <Text type={'button'} excludeFontPadding style={{ fontWeight: 'bold' }}>
            {getPricePoint()}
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

      <View style={styles.basic_info_wrapper}>
        <Text type={'heading'} numberOfLines={2} style={styles.title_text}>
          {title}
          {subtitle && <Text type={'button'}> ({subtitle})</Text>}
        </Text>
        <Text>specificCategory: {specificCategory}</Text>
        {/* {items.map((item) => {
          return <Text key={item.id}>{item.name}</Text>;
        })} */}
        {/* <Text>{tip}</Text> */}
        <Text>number of restroom locations: {restroomLocationCount}</Text>
        <Text>isFree: {isFree ? 'true' : 'false'}</Text>
        <Text>{title}</Text>
      </View>

      <View style={styles.detailed_info_wrapper}>
        <Text>DETAILS</Text>
        <View style={styles.table}>
          <View style={styles.table_row}>
            <Text style={styles.table_cell_location}>Locations</Text>
            <Text style={styles.table_cell_feature}>Features</Text>
            <Text style={styles.table_cell_image}>Images</Text>
            <Text style={styles.table_cell_floor_map}>Floor map</Text>
          </View>
          {detailedPlaceInfo?.restroomLocations?.length > 0 &&
            detailedPlaceInfo?.restroomLocations.map((location) => {
              const { id, generalLocation, specificLocation } = location;
              return (
                <View key={id} style={styles.table_row}>
                  <Text style={styles.table_cell_location}>
                    {generalLocation}
                    {specificLocation && <Text> ({specificLocation})</Text>}
                  </Text>
                  <View style={styles.table_cell_feature}>
                    <View style={styles.table_cell_feature_gender_row}>
                      <Text>Ms</Text>
                      <Text>Ma</Text>
                      <Text>Mf</Text>
                    </View>
                    <View style={styles.table_cell_feature_gender_row}>
                      <Text>Fs</Text>
                      <Text>Fa</Text>
                      <Text>Ff</Text>
                    </View>
                    <View style={styles.table_cell_feature_gender_row}>
                      <Text>Us</Text>
                      <Text>Ua</Text>
                      <Text>Uf</Text>
                    </View>
                  </View>
                  <View style={styles.table_cell_image}>
                    <Image source={{ uri: 'https://picsum.photos/50/50' }} style={styles.some_image} />
                  </View>
                  <View style={styles.table_cell_floor_map}>
                    <Image source={{ uri: 'https://picsum.photos/50/50' }} style={styles.some_image} />
                  </View>
                </View>
              );
            })}
        </View>
      </View>

      <View style={styles.map_wrapper}>
        <Text>
          {coordinatesInfo.latitude}, {coordinatesInfo.longitude}
        </Text>
      </View>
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
    height: 150,
  },
  basic_info_wrapper: {
    padding: 20,
    borderColor: 'green',
    borderWidth: 5,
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
  detailed_info_wrapper: {
    borderColor: 'blue',
    borderWidth: 5,
  },
  table: {
    // marginHorizontal: 20,
    borderColor: 'red',
    borderWidth: 5,
  },
  table_row: {
    flexDirection: 'row',
    borderColor: 'orange',
    borderWidth: 5,
  },
  table_cell_location: {
    flex: 1,
    backgroundColor: 'yellow',
  },
  table_cell_feature: {
    flex: 1,
    backgroundColor: 'green',
  },
  table_cell_feature_gender_row: {
    flexDirection: 'row',
    alignItems: 'center', //? height가 없으면 필요없을 듯
    borderColor: 'red',
    borderWidth: 5,
  },
  table_cell_image: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'blue',
  },
  some_image: {
    width: 50,
    height: 50,
  },
  table_cell_floor_map: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'purple',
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
