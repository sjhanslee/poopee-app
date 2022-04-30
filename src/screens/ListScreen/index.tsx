import React from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { Screen, Text } from '@components';
import { colors, defaultStyles, isIOS, STATUS_BAR_HEIGHT } from '@constants';
import routes from '@routes';

const TEMP_FILTER_LIST = [
  {
    id: 1,
    name: 'Open',
    onPress: () => console.log('Open pressed'),
  },
  {
    id: 2,
    name: 'Opens soon',
    onPress: () => console.log('Opens soon pressed'),
  },
  {
    id: 3,
    name: 'Under $5',
    onPress: () => console.log('Under $5'),
  },
  {
    id: 4,
    name: 'Text 1',
    onPress: () => console.log('Text 1'),
  },
  {
    id: 5,
    name: 'Text 2',
    onPress: () => console.log('Text 2'),
  },
  {
    id: 6,
    name: 'Text 3',
    onPress: () => console.log('Text 3'),
  },
];

const TEMP_IMAGE_LIST = [
  {
    albumId: 1,
    id: 1,
    title: 'accusamus beatae ad facilis cum similique qui sunt',
    url: 'https://via.placeholder.com/600/92c952',
    thumbnailUrl: 'https://via.placeholder.com/150/92c952',
  },
  {
    albumId: 1,
    id: 2,
    title: 'reprehenderit est deserunt velit ipsam',
    url: 'https://via.placeholder.com/600/771796',
    thumbnailUrl: 'https://via.placeholder.com/150/771796',
  },
  {
    albumId: 1,
    id: 3,
    title: 'officia porro iure quia iusto qui ipsa ut modi',
    url: 'https://via.placeholder.com/600/24f355',
    thumbnailUrl: 'https://via.placeholder.com/150/24f355',
  },
  {
    albumId: 1,
    id: 4,
    title: 'culpa odio esse rerum omnis laboriosam voluptate repudiandae',
    url: 'https://via.placeholder.com/600/d32776',
    thumbnailUrl: 'https://via.placeholder.com/150/d32776',
  },
];

const TEMP_PLACE_LIST = [
  {
    id: 1,
    title: 'New York Public Library',
    subtitle: 'Bryant Park',
    generalCategory: 'Public', //should make objects/arrays for categories, types
    specificCategory: 'Department store',
    coordinates: {
      latitude: 40.75318,
      longitude: -73.98225,
    },
    imageList: TEMP_IMAGE_LIST, // ???
    createdAt: '2022-04-30', // or isNew (boolean)
    //! hours
    hours: [
      'Open 24 hours',
      'Open 24 hours',
      'Open 24 hours',
      'Open 24 hours',
      'Open 24 hours',
      'Open 24 hours',
      'Open 24 hours',
    ],
    restroomFeatures: [
      { gender: 'female', type: 'standard' },
      { gender: 'female', type: 'accessibility' },
      { gender: 'female', type: 'family' },
      { gender: 'male', type: 'standard' },
      { gender: 'male', type: 'accessibility' },
      { gender: 'male', type: 'family' },
      { gender: 'unisex', type: 'standard' },
      { gender: 'unisex', type: 'accessibility' },
      { gender: 'unisex', type: 'family' },
    ],
    numberOfRestroomLocations: 4, // in place of restroomLocations
    isFree: true, // need this because of places like Starbucks
    items: [
      {
        id: 1,
        name: 'Water Bottle w/ Cheese Curly Fries',
        type: 'cheapest',
        price: 4.5,
        currency: 'USD',
        imageUrl: '',
      },
      {
        id: 2,
        name: 'Grilled Cheese Swag Platter w/ Extra Cheese ',
        type: 'popular',
        price: 8.05,
        currency: 'USD',
        imageUrl: '',
      },
    ],
    hasPasscode: false, // true if every restroom location requires a passcode? not sure
    rating: 3.2,
    numberOfReviews: 24,
  },
  {
    id: 2,
    title: "Scarr's Pizza",
    subtitle: '',
    generalCategory: 'Food spot', // restaurant?
    specificCategory: 'Pizza place',
    coordinates: {
      latitude: 40.75029,
      longitude: -73.99332,
    },
    imageList: TEMP_IMAGE_LIST,
    createdAt: '2022-04-30',
    hours: [
      { day: 'Sun', open: 12, close: 22 },
      { day: 'Mon', open: 16.5, close: 22 },
      { day: 'Tues', open: 12, close: 22.5 },
      { day: 'Wed', open: 0.1, close: 22 },
      { day: 'Thurs', open: 15, close: 22 },
      { day: 'Fri', open: 12, close: 22 },
      { day: 'Sat', open: 12, close: 22 },
    ],
    restroomFeatures: [{ gender: 'unisex', type: 'standard' }],
    numberOfRestroomLocations: 1,
    isFree: false,
    items: [
      {
        id: 1,
        name: 'Original slice',
        type: 'cheapest',
        price: 2.0,
        currency: 'USD',
        imageUrl: '',
      },
      {
        id: 2,
        name: 'Grandma slice',
        type: 'popular',
        price: 3.5,
        currency: 'USD',
        imageUrl: '',
      },
    ],
    hasPasscode: false,
    rating: 2.5,
    numberOfReviews: 11,
  },
  {
    id: 3,
    title: 'Washington Square Park Public Restroom',
    subtitle: '',
    generalCategory: 'Public',
    specificCategory: 'Park',
    coordinates: {
      latitude: 40.76145,
      longitude: -73.98937,
    },
    imageList: TEMP_IMAGE_LIST,
    createdAt: '2022-04-30',
    hours: [
      { day: 'Sun', open: 11, close: 19 },
      { day: 'Mon', open: 10, close: 20 },
      { day: 'Tues', open: 10, close: 29 },
      { day: 'Wed', open: 14, close: 22 },
      { day: 'Thurs', open: 10, close: 19 },
      { day: 'Fri', open: 10, close: 19 },
      { day: 'Sat', open: 10, close: 20 },
    ],
    restroomFeatures: [
      { gender: 'female', type: 'standard' },
      { gender: 'male', type: 'standard' },
    ],
    numberOfRestroomLocations: 1,
    isFree: true,
    items: [],
    hasPasscode: true,
    rating: 2.3,
    numberOfReviews: 328,
  },
  {
    id: 4,
    title: 'The Plaza Food Hall',
    subtitle: '',
    generalCategory: 'Public',
    specificCategory: 'Food court',
    coordinates: {
      latitude: 40.76457,
      longitude: -73.97403,
    },
    imageList: TEMP_IMAGE_LIST,
    createdAt: '2022-04-30',
    hours: [
      { day: 'Sun', open: 11, close: 19 },
      { day: 'Mon', open: 11, close: 19 },
      { day: 'Tues', open: 11, close: 19 },
      { day: 'Wed', open: 10, close: 14 },
      { day: 'Thurs', open: 11, close: 19 },
      { day: 'Fri', open: 11, close: 19 },
      { day: 'Sat', open: 11, close: 19 },
    ],
    restroomFeatures: [
      { gender: 'female', type: 'standard' },
      { gender: 'female', type: 'accessibility' },
      { gender: 'male', type: 'standard' },
      { gender: 'male', type: 'accessibility' },
    ],
    numberOfRestroomLocations: 1,
    isFree: false,
    items: [
      {
        id: 1,
        name: 'Red velvet cupcake',
        type: 'cheapest',
        price: 4.5,
        currency: 'USD',
        imageUrl: '',
      },
      {
        id: 2,
        name: 'Banana pudding',
        type: 'popular',
        price: 7.0,
        currency: 'USD',
        imageUrl: '',
      },
    ],
    hasPasscode: false,
    rating: 4.4,
    numberOfReviews: 328,
  },
];

const Button = ({
  title,
  backgroundColor,
  borderRadius,
  paddingVertical,
  color,
  fontWeight,
  onPress,
  onPressIn,
  onPressOut,
  style,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          // backgroundColor,
          // borderRadius,
          paddingVertical,
        },
        style,
      ]}
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
    >
      <Text style={[styles.text, { color, fontWeight }]}>{title}</Text>
    </TouchableOpacity>
  );
};

const ListCard = ({ placeInfo, onPress }) => {
  const {
    title,
    subtitle,
    specificCategory,
    imageList,
    numberOfRestroomLocations,
    restroomFeatures,
    isFree,
    items,
    rating,
  } = placeInfo;

  const getPricePoint = () => {
    if (isFree) return 'FREE';
    const cheapestItemIndex = items.findIndex((item) => item.type === 'cheapest');
    const budget = Math.ceil(items[cheapestItemIndex].price);
    return `$${budget}`;
  };

  return (
    <View style={styles.card_wrapper}>
      <FlatList
        data={imageList}
        renderItem={({ item }) => (
          <Image source={{ uri: item.thumbnailUrl }} resizeMode={'cover'} style={{ width: 300, height: 150 }} />
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.image_flat_list}
        // contentContainerStyle={{
        //   borderColor: 'blue',
        //   borderWidth: 5,
        //   borderTopLeftRadius: 20,
        //   borderTopRightRadius: 20,
        // }}
      />
      <TouchableWithoutFeedback onPress={onPress}>
        <View style={styles.card_content_wrapper}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 3,
              // borderColor: 'black',
              // borderWidth: 2,
            }}
          >
            <View
              style={{
                flex: 1,
                marginRight: 10,
                // borderColor: 'red',
                // borderWidth: 2,
              }}
            >
              <Text
                type={'h2'}
                numberOfLines={1}
                style={
                  {
                    // borderColor: 'blue',
                    // borderWidth: 2,
                  }
                }
              >
                {title}
                {subtitle && <Text type={'sh2'}> ({subtitle})</Text>}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  // borderColor: 'purple',
                  // borderWidth: 2,
                }}
              >
                <Text>{getPricePoint()}</Text>
                <Text style={{ marginHorizontal: 5 }}>&#183;</Text>
                <Text type={'b1'}>{specificCategory}</Text>
                {numberOfRestroomLocations > 1 && (
                  <>
                    <Text style={{ marginHorizontal: 5 }}>&#183;</Text>
                    <Text>{numberOfRestroomLocations} locations</Text>
                  </>
                )}
              </View>
            </View>
            <View
              style={
                {
                  // borderColor: 'green',
                  // borderWidth: 2,
                }
              }
            >
              <Text>😀</Text>
              <Text>{rating}</Text>
            </View>
          </View>
          {/* <Text style={{ borderColor: 'purple', borderWidth: 1 }}>
            Closed<Text> (opens soon)</Text>
          </Text> */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              // borderColor: 'red',
              // borderWidth: 2,
            }}
          >
            <View
              style={
                {
                  // borderColor: 'black',
                  // borderWidth: 1,
                }
              }
            >
              <View style={styles.restroom_features_wrapper}>
                {restroomFeatures.map((feature) => {
                  const { gender, type } = feature;
                  return (
                    <Text
                      key={`${gender}${type}`}
                      style={{
                        marginRight: 5,
                        fontWeight: '800',
                        color: gender === 'female' ? 'red' : gender === 'male' ? 'blue' : 'purple',
                      }}
                    >
                      {gender[0].toUpperCase()}
                      {type[0]}
                    </Text>
                  );
                })}
              </View>
              <Text
                style={
                  {
                    // borderColor: 'purple',
                    // borderWidth: 1,
                  }
                }
              >
                Closed<Text> (opens soon)</Text>
              </Text>
            </View>
            <Text
              type={'h2'}
              style={{
                alignSelf: 'flex-end',
                // borderColor: 'blue',
                // borderWidth: 1,
              }}
            >
              132m
            </Text>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

const ListScreen = ({ navigation }) => {
  const onCardPress = (placeBasicInfo) => {
    navigation.navigate(routes.PLACE_DETAILS, { placeBasicInfo });
  };
  return (
    <Screen style={styles.screen_wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.top_buttons_scroll_view}
        contentContainerStyle={styles.top_buttons_scroll_view_content_wrapper}
      >
        {TEMP_FILTER_LIST.map((filter) => {
          return <Button key={filter.id} title={filter.name} onPress={filter.onPress} />;
        })}
      </ScrollView>

      <FlatList
        data={TEMP_PLACE_LIST}
        renderItem={({ item }) => <ListCard placeInfo={item} onPress={() => onCardPress(item)} />}
        ItemSeparatorComponent={() => <View style={{ height: 20 }} />}
        style={styles.flat_list_wrapper}
        contentContainerStyle={styles.flat_list_content_wrapper}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  //! Button
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 5,
    borderRadius: 20,
    borderColor: colors.SECONDARY,
    borderWidth: 1,
    backgroundColor: 'white',
  },
  text: {
    includeFontPadding: false,
    height: 20, // temp
    marginVertical: 7.5,
    paddingHorizontal: 10,
    textAlign: 'center',
    textAlignVertical: 'center',
    // borderColor: 'blue',
    // borderWidth: 1,
  },

  //! ListCard
  card_wrapper: {
    // alignSelf: 'stretch',
    marginHorizontal: 20,
    borderRadius: 10, // temp value
    backgroundColor: colors.WHITE,
    overflow: isIOS ? 'visible' : 'hidden',
    ...defaultStyles.shadow_light,
  },
  image_flat_list: {
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  card_content_wrapper: {
    padding: 20,
    // borderColor: 'blue',
    // borderWidth: 2,
  },
  restroom_features_wrapper: {
    flexDirection: 'row',
    // alignSelf: 'flex-start',
    // borderColor: 'orange',
    // borderWidth: 1,
  },

  //! ListScreen
  screen_wrapper: {
    paddingTop: STATUS_BAR_HEIGHT,
    backgroundColor: colors.PRIMARY,
  },
  top_buttons_scroll_view: {
    // borderColor: 'purple',
    // borderWidth: 1,
  },
  top_buttons_scroll_view_content_wrapper: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  flat_list_wrapper: {
    backgroundColor: colors.BACKGROUND,
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  flat_list_content_wrapper: {
    paddingVertical: 20,
    // borderColor: 'orange',
    // borderWidth: 5,
  },
});

export default ListScreen;
