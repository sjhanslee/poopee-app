import React from 'react';
import { FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Screen } from '@components';
import { colors, STATUS_BAR_HEIGHT } from '@constants';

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
    subtitle: 'Stephen A. Schwartzman Building',
    generalCategory: 'Public', //should make objects/arrays for categories, types
    specificCategory: 'Library',
    isFree: true, // need this because of places like Starbucks
    coordinates: {
      latitude: 40.75318,
      longitude: -73.98225,
    },
    mainImageList: TEMP_IMAGE_LIST,
    tip: 'The 3rd floor restrooms are the cleanest of them all.', // ???
    createdAt: null, // or isNew (boolean)
    updatedAt: null,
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
    restrooms: [
      {
        id: 1,
        generalLocation: 'GF',
        specificLocation: null,
        nearbyPlace: 'Bartos Forum',
        details: [
          {
            gender: 'female',
            type: 'standard',
            stalls: { urinal: 0, toilet: 3 },
          },
          {
            gender: 'female',
            type: 'accessibility',
            stalls: { urinal: 0, toilet: 1 },
          },
          {
            gender: 'female',
            type: 'family',
            stalls: { urinal: 0, toilet: 1 },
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
            stalls: { urinal: 0, toilet: 4 },
          },
          {
            gender: 'female',
            type: 'accessibility',
            stalls: { urinal: 0, toilet: 1 },
          },
          {
            gender: 'male',
            type: 'standard',
            stalls: { urinal: 3, toilet: 3 },
          },
          {
            gender: 'male',
            type: 'accessibility',
            stalls: { urinal: 1, toilet: 1 },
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
            stalls: { urinal: 0, toilet: 5 },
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
            stalls: { urinal: 4, toilet: 4 },
          },
          {
            gender: 'male',
            type: 'accessibility',
            stalls: { urinal: 1, toilet: 1 },
          },
          {
            gender: 'male',
            type: 'family',
            stalls: { urinal: 0, toilet: 1 },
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
    // items: {
    //   // value: '$1', // free, $1, $3, $5, $10
    //   cheapest: {
    //     name: 'water bottle w/ cheese curly fries',
    //     price: 0.9,
    //   },
    //   popular: {
    //     name: 'grilled cheese w/ extra cheese ',
    //     price: 7.5,
    //   },
    // },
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
    // image: 'https://via.placeholder.com/600/92c952',
    indoorGuide: [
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
  },
  {
    id: 2,
    title: "Scarr's Pizza",
    subtitle: '',
    generalCategory: 'Food spot', // restaurant?
    specificCategory: 'Pizza place',
    isFree: false,
    coordinates: {
      latitude: 40.75029,
      longitude: -73.99332,
    },
    mainImageList: TEMP_IMAGE_LIST,
    tip: "If you don't wanna pay, tell the workers that you're going to the bar section in the back.",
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
    restrooms: [
      {
        id: 1,
        generalLocation: '1F',
        specificLocation: 'Far end',
        nearbyPlace: null,
        details: [
          {
            gender: 'unisex',
            type: 'standard',
            stalls: { urinal: 0, toilet: 1 },
          },
        ],
      },
    ],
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
    cost: {
      value: '$3',
      cheapest: {
        name: 'Original slice',
        price: 2,
      },
      popular: {
        name: 'Grandma slice',
        price: 3.5,
      },
    },
    hasPasscode: false,
    info: [
      {
        location: 'Far end',
        features: {
          unisex: 1,
        },
      },
    ],
    rating: 2.5,
    // doors: "",
    image: 'https://via.placeholder.com/600/771796',
    indoorGuide: [
      {
        image: 'https://s3-media0.fl.yelpcdn.com/bphoto/w29w315BedmZ4s6htNp-ww/o.jpg',
        direction: "Casually walk past pizza ordering spot as if you're headed to the bar section in the back.",
      },
      {
        image: 'https://s3-media0.fl.yelpcdn.com/bphoto/jtljitUzWp_B9Ua88DKtYg/o.jpg',
        direction: 'The restroom is on the left.',
      },
    ],
  },
  {
    id: 3,
    title: 'Washington Square Park Public Restroom',
    subtitle: '',
    generalCategory: 'Public',
    specificCategory: 'Park',
    isFree: true,
    coordinates: {
      latitude: 40.76145,
      longitude: -73.98937,
    },
    mainImageList: TEMP_IMAGE_LIST,
    tip: 'Decent public park restroom',
    createdAt: null,
    updatedAt: null,
    hours: [
      { day: 'Sun', open: 11, close: 19 },
      { day: 'Mon', open: 10, close: 20 },
      { day: 'Tues', open: 10, close: 29 },
      { day: 'Wed', open: 14, close: 22 },
      { day: 'Thurs', open: 10, close: 19 },
      { day: 'Fri', open: 10, close: 19 },
      { day: 'Sat', open: 10, close: 20 },
    ],
    restrooms: [
      {
        id: 1,
        generalLocation: null,
        specificLocation: null,
        nearbyPlace: null,
        details: [
          {
            gender: 'female',
            type: 'standard',
            stalls: { urinal: 0, toilet: 6 },
          },
          {
            gender: 'male',
            type: 'standard',
            stalls: { urinal: 4, toilet: 5 },
          },
        ],
      },
    ],
    cost: {
      value: 'free',
    },
    hasPasscode: true,
    info: [
      {
        features: {
          men: 5,
          women: 6,
          accessible: 1,
        },
        passcode: '1234',
      },
    ],
    rating: 2.3,
    doors: [{ latitude: 40.730771, longitude: -73.998304 }],
    image: 'https://via.placeholder.com/600/24f355',
    // indoorGuide: []
  },
  {
    id: 4,
    title: 'The Plaza Food Hall',
    subtitle: '',
    generalCategory: 'Public',
    specificCategory: 'Food court',
    isFree: false,
    coordinates: {
      latitude: 40.76457,
      longitude: -73.97403,
    },
    mainImageList: TEMP_IMAGE_LIST,
    tip: 'One of the best restrooms in Manhattan',
    createdAt: null,
    updatedAt: null,
    hours: [
      { day: 'Sun', open: 11, close: 19 },
      { day: 'Mon', open: 11, close: 19 },
      { day: 'Tues', open: 11, close: 19 },
      { day: 'Wed', open: 10, close: 14 },
      { day: 'Thurs', open: 11, close: 19 },
      { day: 'Fri', open: 11, close: 19 },
      { day: 'Sat', open: 11, close: 19 },
    ],
    restrooms: [
      {
        id: 1,
        generalLocation: 'B1',
        specificLocation: null,
        nearbyPlace: 'Magnolia Bakery',
        details: [
          {
            gender: 'female',
            type: 'standard',
            stalls: { urinal: 0, toilet: 4 },
          },
          {
            gender: 'male',
            type: 'standard',
            stalls: { urinal: 3, toilet: 3 },
          },
        ],
      },
    ],
    cost: {
      value: '$5',
      cheapest: {
        name: 'Red velvet cupcake',
        price: 4.5,
      },
      popular: {
        name: 'Banana pudding',
        price: 7,
      },
    },
    hasPasscode: false,
    info: [
      {
        location: 'Far end',
        features: {
          men: 3,
          women: 4,
          accessible: 1,
          family: 1,
        },
      },
    ],
    rating: 4.4,
    doors: [
      { latitude: 40.764597, longitude: -73.973985 },
      { latitude: 40.764326, longitude: -73.974823 },
    ],
    image: 'https://via.placeholder.com/600/d32776',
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

const ListCard = ({ placeInfo }) => {
  const { title, specificCategory, mainImageList } = placeInfo;
  return (
    <View style={styles.card_wrapper}>
      <FlatList
        data={mainImageList}
        renderItem={({ item }) => (
          <Image source={{ uri: item.thumbnailUrl }} resizeMode={'cover'} style={{ width: 250, height: 150 }} />
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        // style={{ borderColor: 'orange', borderWidth: 5 }}
        // contentContainerStyle={{ borderColor: 'blue', borderWidth: 5 }}
      />
      <View style={styles.card_content_wrapper}>
        <Text>{title}</Text>
        <Text>{specificCategory}</Text>
        <Text>Hello</Text>
        <Text>Hello</Text>
      </View>
    </View>
  );
};

const ListScreen = () => {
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
        {/* <Text>ListScreen</Text>
        <Text>ListScreen</Text>
        <Text>ListScreen</Text>
        <Text>ListScreen</Text> */}
      </ScrollView>
      <FlatList
        data={TEMP_PLACE_LIST}
        renderItem={({ item }) => <ListCard placeInfo={item} />}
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
    alignSelf: 'stretch',
    marginHorizontal: 20,
    borderRadius: 10, // temp value
    backgroundColor: colors.WHITE,
    overflow: 'hidden',
    // borderColor: 'red',
    // borderWidth: 2,
  },
  card_content_wrapper: {
    padding: 20,
    // borderColor: 'blue',
    // borderWidth: 2,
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
    paddingTop: 10,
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
