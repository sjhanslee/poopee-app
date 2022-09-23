import React from 'react';
import { FlatList, Image, ScrollView, StyleSheet, TouchableWithoutFeedback, View } from 'react-native';
import Text from '../Text';
import { colors, defaultStyles, fontColors, isIOS } from '@constants';

const ListCard = ({ placeInfo, onPress }) => {
  const {
    title,
    subtitle,
    specificCategory,
    images,
    hours,
    restroomFeatures,
    numberOfRestroomLocations,
    isFree,
    items,
    rating,
    numberOfReviews,
  } = placeInfo;

  const getPricePoint = () => {
    if (isFree) return 'Free';
    const cheapestItemIndex = items.findIndex((item) => item.type === 'cheapest');
    const budget = Math.ceil(items[cheapestItemIndex].price);
    return `$${budget}`;
  };

  // const getRestroomIcons = () => {
  //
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
          <Text type={'button'} excludeFontPadding style={{ color: fontColors.ORANGE, fontWeight: 'bold' }}>
            Closes soon
          </Text>
        );
      case 'C':
        return (
          <Text type={'button'} excludeFontPadding style={{ color: fontColors.ORANGE, fontWeight: 'bold' }}>
            Opens soon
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

  const renderKeywords = () => {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.keywords_scroll_view}
        contentContainerStyle={styles.keywords_scroll_view_content_wrapper}
      >
        <TouchableWithoutFeedback onPress={onPress}>
          <View style={styles.keywords_content_wrapper}>
            <View style={styles.keyword_wrapper}>{renderOpenStatus('A')}</View>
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
            {/* <View style={styles.keyword_wrapper}>
              <Text type={'button'} excludeFontPadding>
                New
              </Text>
            </View> */}
            <View style={styles.keyword_wrapper}>
              <Text type={'button'} excludeFontPadding style={{ fontSize: 13 }}>
                🔑
              </Text>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </ScrollView>
    );
  };

  return (
    <View style={styles.card_wrapper}>
      <View>
        <FlatList
          data={images}
          renderItem={({ item }) => (
            <Image source={{ uri: item.thumbnailUrl }} resizeMode={'cover'} style={styles.image} />
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.image_flat_list}
        />
      </View>
      <TouchableWithoutFeedback onPress={onPress}>
        <View style={styles.card_content_wrapper}>
          <View style={styles.card_content_line_one_wrapper}>
            <Text type={'heading_small'} numberOfLines={1} style={styles.title_text}>
              {title}
              {subtitle && <Text type={'button'}> ({subtitle})</Text>}
            </Text>
            <View style={styles.ratings_wrapper}>
              <Text style={{ marginRight: 2 }}>😀</Text>
              <Text>{rating}</Text>
            </View>
          </View>
          <View style={styles.card_content_line_two_wrapper}>{renderKeywords()}</View>
          <View style={styles.card_content_line_three_wrapper}>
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
                    {/* {gender === 'female' ? '🚺' : gender === 'male' ? '🚹' : '🚻'} */}
                    {gender[0].toUpperCase()}
                    {type[0]}
                  </Text>
                );
              })}
            </View>
            <Text type={'body'} style={styles.distance_text}>
              87m
            </Text>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

const styles = StyleSheet.create({
  card_wrapper: {
    marginHorizontal: 20,
    borderRadius: 10, //! temp value
    backgroundColor: colors.WHITE,
    overflow: isIOS ? 'visible' : 'hidden',
    ...defaultStyles.shadow_light,
  },
  image_flat_list: {
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  image: {
    width: 300,
    height: 150,
  },
  card_content_wrapper: {
    // borderColor: 'blue',
    // borderWidth: 2,
  },
  card_content_line_one_wrapper: {
    flexDirection: 'row',
    marginTop: 20,
    marginHorizontal: 20,
    // borderColor: 'red',
    // borderWidth: 2,
  },
  title_text: {
    flex: 1,
    marginRight: 10,
    // borderColor: 'blue',
    // borderWidth: 2,
  },
  ratings_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderColor: 'green',
    // borderWidth: 2,
  },
  card_content_line_two_wrapper: {
    // borderColor: 'blue',
    // borderWidth: 2,
  },
  keywords_scroll_view: {
    // borderColor: 'red',
    // borderWidth: 1,
  },
  keywords_scroll_view_content_wrapper: {
    minWidth: '100%',
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  keywords_content_wrapper: {
    flexDirection: 'row',
    width: '100%',
    paddingVertical: 10,
    paddingLeft: 20,
    paddingRight: 10,
    // borderColor: 'dodgerblue',
    // borderWidth: 1,
  },
  keyword_wrapper: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    marginRight: 10,
    borderRadius: 100, //! should I find actually 1/2 value of width or height?
    backgroundColor: '#EAEAEA', // #F6F3F2 , #EAEAEA
  },
  card_content_line_three_wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginBottom: 20,
    // borderColor: 'red',
    // borderWidth: 2,
  },
  restroom_features_wrapper: {
    flexDirection: 'row',
    alignSelf: 'flex-end', //! temp
    // borderColor: 'orange',
    // borderWidth: 1,
  },
  distance_text: {
    // borderColor: 'blue',
    // borderWidth: 1,
  },
});

export default ListCard;

{
  /* <View style={styles.middle_content_wrapper}>
  <View style={styles.title_and_basic_info_wrapper}>
    <Text type={'heading_small'} numberOfLines={1} style={styles.title_text}>
      {title}
      {subtitle && <Text type={'button'}> ({subtitle})</Text>}
    </Text>
    <View style={styles.basic_info_wrapper}>
      <Text>{getPricePoint()}</Text>
      <Text style={styles.middle_dot}>&#183;</Text>
      <Text type={'button'}>{specificCategory}</Text>
      {numberOfRestroomLocations > 1 && (
        <>
          <Text style={{ marginHorizontal: 5 }}>&#183;</Text>
          <Text>{numberOfRestroomLocations} locations</Text>
        </>
      )}
      {numberOfReviews > 0 && (
        <>
          <Text style={{ marginHorizontal: 5 }}>&#183;</Text>
          <Text>{numberOfReviews} reviews</Text>
        </>
      )}
    </View>
  </View>
  <View style={styles.ratings_wrapper}>
    <Text>😀</Text>
    <Text>{rating}</Text>
  </View>
</View>; */
}

// middle_content_wrapper: {
//   flexDirection: 'row',
//   justifyContent: 'space-between',
//   marginBottom: 5,
//   // borderColor: 'black',
//   // borderWidth: 2,
// },
// title_and_basic_info_wrapper: {
//   flex: 1,
//   marginRight: 10,
//   // borderColor: 'red',
//   // borderWidth: 2,
// },
// title_text: {
//   // borderColor: 'blue',
//   // borderWidth: 2,
// },
// basic_info_wrapper: {
//   flexDirection: 'row',
//   marginTop: 5,
//   // borderColor: 'purple',
//   // borderWidth: 2,
// },
// middle_dot: {
//   marginHorizontal: 5,
// },
// ratings_wrapper: {
//   // borderColor: 'green',
//   // borderWidth: 2,
// },
