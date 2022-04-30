import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '@components';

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
    mainImageList: TEMP_IMAGE_LIST, // ???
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
    restroomLocations: [
      {
        id: 1,
        generalLocation: 'GF',
        specificLocation: null, // 'South', 'Far end', etc.
        nearbyPlace: 'Bartos Forum',
        // detailsVersion2: {
        //   male: {
        //     standard: { numberOfStalls: { toilet: 3, urinal: 0 }, imageList: [{ imageUrl: '', description: '' }] },
        //     family: { numberOfStalls: { toilet: 1, urinal: 0 }, imageList: [{ imageUrl: '', description: '' }] },
        //     accessibility: { numberOfStalls: { toilet: 1, urinal: 0 }, imageList: [{ imageUrl: '', description: '' }] },
        //   },
        //   female: {
        //     standard: { numberOfStalls: { toilet: 3 }, imageList: [{ imageUrl: '', description: '' }] },
        //     family: { numberOfStalls: { toilet: 1 }, imageList: [{ imageUrl: '', description: '' }] },
        //     accessibility: { numberOfStalls: { toilet: 1 }, imageList: [{ imageUrl: '', description: '' }] },
        //   },
        //   unisex: {
        //     standard: { numberOfStalls: { toilet: 3, urinal: 0 }, imageList: [{ imageUrl: '', description: '' }] },
        //     family: { numberOfStalls: { toilet: 1, urinal: 0 }, imageList: [{ imageUrl: '', description: '' }] },
        //     accessibility: { numberOfStalls: { toilet: 1, urinal: 0 }, imageList: [{ imageUrl: '', description: '' }] },
        //   },
        // },
        details: [
          {
            gender: 'female',
            type: 'standard',
            numberOfStalls: { urinal: 0, toilet: 3 },
            imageList: [{ imageUrl: '', description: '' }],
            // reviews: [],
          },
          {
            gender: 'female',
            type: 'accessibility',
            numberOfStalls: { urinal: 0, toilet: 1 },
            imageList: [{ imageUrl: '', description: '' }],
            // reviews: [],
          },
          {
            gender: 'female',
            type: 'family',
            numberOfStalls: { urinal: 0, toilet: 1 },
            imageList: [{ imageUrl: '', description: '' }],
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
            imageList: [{ imageUrl: '', description: '' }],
            // reviews: [],
          },
          {
            gender: 'female',
            type: 'accessibility',
            numberOfStalls: { urinal: 0, toilet: 1 },
            imageList: [{ imageUrl: '', description: '' }],
            // reviews: [],
          },
          {
            gender: 'male',
            type: 'standard',
            numberOfStalls: { urinal: 3, toilet: 3 },
            imageList: [{ imageUrl: '', description: '' }],
            // reviews: [],
          },
          {
            gender: 'male',
            type: 'accessibility',
            numberOfStalls: { urinal: 1, toilet: 1 },
            imageList: [{ imageUrl: '', description: '' }],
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
            imageList: [{ imageUrl: '', description: '' }],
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
            imageList: [{ imageUrl: '', description: '' }],
            // reviews: [],
          },
          {
            gender: 'male',
            type: 'accessibility',
            numberOfStalls: { urinal: 1, toilet: 1 },
            imageList: [{ imageUrl: '', description: '' }],
            // reviews: [],
          },
          {
            gender: 'male',
            type: 'family',
            numberOfStalls: { urinal: 0, toilet: 1 },
            imageList: [{ imageUrl: '', description: '' }],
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
    restroomLocations: [
      {
        id: 1,
        generalLocation: '1F',
        specificLocation: 'Far end',
        nearbyPlace: null,
        details: [
          {
            gender: 'unisex',
            type: 'standard',
            numberOfStalls: { urinal: 0, toilet: 1 },
            imageList: [{ imageUrl: '', description: '' }],
            // reviews: [],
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
    restroomLocations: [
      {
        id: 1,
        generalLocation: null,
        specificLocation: null,
        nearbyPlace: null,
        details: [
          {
            gender: 'female',
            type: 'standard',
            numberOfStalls: { urinal: 0, toilet: 6 },
            imageList: [{ imageUrl: '', description: '' }],
            // reviews: [],
          },
          {
            gender: 'male',
            type: 'standard',
            numberOfStalls: { urinal: 4, toilet: 5 },
            imageList: [{ imageUrl: '', description: '' }],
            // reviews: [],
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
    restroomLocations: [
      {
        id: 1,
        generalLocation: 'B1',
        specificLocation: null,
        nearbyPlace: 'Magnolia Bakery',
        details: [
          {
            gender: 'female',
            type: 'standard',
            numberOfStalls: { urinal: 0, toilet: 4 },
            imageList: [{ imageUrl: '', description: '' }],
            // reviews: [],
          },
          {
            gender: 'male',
            type: 'standard',
            numberOfStalls: { urinal: 3, toilet: 3 },
            imageList: [{ imageUrl: '', description: '' }],
            // reviews: [],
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

const DetailsScreen = ({ navigation, route }) => {
  const { placeBasicInfo } = route.params;
  console.log('DetailsScreen placeBasicInfo:', JSON.stringify(placeBasicInfo, null, 2));
  const { title, subtitle, specificCategory, tip } = placeBasicInfo;

  return (
    <Screen style={styles.screen_wrapper}>
      <Text>title: {title}</Text>
      <Text>subtitle: {subtitle}</Text>
      <Text>specificCategory: {specificCategory}</Text>
      {/* {placeBasicInfo.items.map((item) => {
        return <Text key={item.id}>{item.name}</Text>;
      })} */}
      <Text>{tip}</Text>
      <Text>{title}</Text>
    </Screen>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    borderColor: 'red',
    borderWidth: 5,
  },
});

export default DetailsScreen;
