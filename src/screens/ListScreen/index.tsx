import React from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { Screen } from '@components';
import { STATUS_BAR_HEIGHT } from '@constants';

const TEMP_PLACE_LIST = [
  {
    id: 1,
    title: 'New York Public Library',
    subTitle: 'Stephen A. Schwartzman Building',
    coordinates: {
      latitude: 40.75318,
      longitude: -73.98225,
    },
    category: 'Public', //should make objects/arrays for categories, types
    type: 'Library',
    hours: [
      'Open 24 hours',
      'Open 24 hours',
      'Open 24 hours',
      'Open 24 hours',
      'Open 24 hours',
      'Open 24 hours',
      'Open 24 hours',
    ],
    cost: {
      value: '$1', // free, $1, $3, $5, $10
      cheapest: {
        name: 'water bottle w/ cheese curly fries',
        // name: "water bottle",
        price: 0.9,
      },
      popular: {
        name: 'grilled cheese w/ extra cheese ',
        // name: "cheese",
        price: 7.5,
      },
    },
    hasPasscode: false,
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
    tip: 'The 3rd floor restrooms are the cleanest of them all.',
    rating: 3.2,
    doors: [
      { latitude: 40.753727, longitude: -73.981876 },
      { latitude: 40.753011, longitude: -73.981844 },
    ],
    image: 'https://via.placeholder.com/600/92c952',
    indoorGuide: [
      {
        image:
          'https://nypost.com/wp-content/uploads/sites/2/2020/06/200327_Yang_NYP_Features___Covid___NYPL_3.jpg?quality=90&strip=all&w=1236&h=820&crop=1',
        direction: 'Enter building from main entrance.',
      },
      {
        image: 'https://media.timeout.com/images/100451541/630/472/image.jpg',
        direction: 'Walk up the stairs on the right.',
      },
      {
        image:
          'http://www.mountainsoftravelphotos.com/USA%20-%20New%20York%20City/18%20Public%20Library/slides/13%20Hallway%20To%20The%20Map%20Division%20New%20York%20City%20Public%20Library%20Main%20Branch.jpg',
        direction: 'Go straight down the hall and take a left.',
      },
    ],
  },
  {
    id: 2,
    title: "Scarr's Pizza",
    subtitle: '',
    coordinates: {
      latitude: 40.75029,
      longitude: -73.99332,
    },
    category: 'Food spot', // restaurant?
    type: 'Pizza place',
    hours: [
      { day: 'Sun', open: 12, close: 22 },
      { day: 'Mon', open: 16.5, close: 22 },
      { day: 'Tues', open: 12, close: 22.5 },
      { day: 'Wed', open: 0.1, close: 22 },
      { day: 'Thurs', open: 15, close: 22 },
      { day: 'Fri', open: 12, close: 22 },
      { day: 'Sat', open: 12, close: 22 },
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
    tip: "If you don't wanna pay, tell the workers that you're going to the bar section in the back.",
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
    latitude: 40.76145,
    longitude: -73.98937,
    title: 'Washington Square Park Public Restroom',
    category: 'Public',
    type: 'Park',
    hours: [
      { day: 'Sun', open: 11, close: 19 },
      { day: 'Mon', open: 10, close: 20 },
      { day: 'Tues', open: 10, close: 29 },
      { day: 'Wed', open: 14, close: 22 },
      { day: 'Thurs', open: 10, close: 19 },
      { day: 'Fri', open: 10, close: 19 },
      { day: 'Sat', open: 10, close: 20 },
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
    tip: 'Decent public park restroom',
    rating: 2.3,
    doors: [{ latitude: 40.730771, longitude: -73.998304 }],
    image: 'https://via.placeholder.com/600/24f355',
    // indoorGuide: []
  },
  {
    id: 4,
    latitude: 40.76457,
    longitude: -73.97403,
    title: 'The Plaza Food Hall',
    category: 'Public',
    type: 'Food court',
    hours: [
      { day: 'Sun', open: 11, close: 19 },
      { day: 'Mon', open: 11, close: 19 },
      { day: 'Tues', open: 11, close: 19 },
      { day: 'Wed', open: 10, close: 14 },
      { day: 'Thurs', open: 11, close: 19 },
      { day: 'Fri', open: 11, close: 19 },
      { day: 'Sat', open: 11, close: 19 },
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
    tip: 'One of the best restrooms in Manhattan',
    rating: 4.4,
    doors: [
      { latitude: 40.764597, longitude: -73.973985 },
      { latitude: 40.764326, longitude: -73.974823 },
    ],
    image: 'https://via.placeholder.com/600/d32776',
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

const ListScreen = () => {
  return (
    <Screen style={styles.screen_wrapper}>
      <Text>ListScreen</Text>
      <View style={styles.card_wrapper}>
        <FlatList
          data={TEMP_IMAGE_LIST}
          renderItem={({ item }) => (
            <Image source={{ uri: item.thumbnailUrl }} resizeMode={'cover'} style={{ width: 300, height: 150 }} />
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
          // style={{ borderColor: 'orange', borderWidth: 5 }}
          // contentContainerStyle={{ borderColor: 'blue', borderWidth: 5 }}
        />
        <View style={styles.card_content_wrapper}>
          <Text>New York Public Library</Text>
          <Text>Hello</Text>
          <Text>Hello</Text>
          <Text>Hello</Text>
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    paddingTop: STATUS_BAR_HEIGHT,
  },
  card_wrapper: {
    alignSelf: 'stretch',
    marginHorizontal: 20,
    borderColor: 'red',
    borderWidth: 2,
  },
  card_content_wrapper: {
    borderColor: 'blue',
    borderWidth: 2,
  },
});

export default ListScreen;
