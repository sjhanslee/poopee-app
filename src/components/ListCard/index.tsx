import React from 'react';
import { FlatList, Image, StyleSheet, TouchableWithoutFeedback, View } from 'react-native';
import Text from '../Text';
import { colors, defaultStyles, fontColors, isIOS } from '@constants';

const ListCard = ({ placeInfo, onPress }) => {
  const {
    title,
    subtitle,
    specificCategory,
    imageList,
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

  const getRestroomIcons = () => {
    //
  };

  const renderOpenStatus = (status) => {
    switch (status) {
      case 'A':
        return (
          <Text type={'sh2'} excludeFontPadding style={[styles.open_closed_status_text, { color: fontColors.GREEN }]}>
            Open
          </Text>
        );
      case 'B':
        return (
          <Text type={'sh2'} excludeFontPadding style={[styles.open_closed_status_text, { color: fontColors.GREEN }]}>
            Open <Text style={{ color: fontColors.ORANGE }}>(closes soon)</Text>
          </Text>
        );
      case 'C':
        return (
          <Text type={'sh2'} excludeFontPadding style={[styles.open_closed_status_text, { color: fontColors.RED }]}>
            Closed <Text style={{ color: fontColors.ORANGE }}>(opens soon)</Text>
          </Text>
        );
      case 'D':
        return (
          <Text type={'sh2'} excludeFontPadding style={[styles.open_closed_status_text, { color: fontColors.RED }]}>
            Closed
          </Text>
        );
      default:
        break;
    }
  };

  const renderKeywords = () => {
    return (
      <View style={styles.keywords_wrapper}>
        <View style={styles.keyword_wrapper}>{renderOpenStatus('A')}</View>
        <View style={styles.keyword_wrapper}>
          <Text type={'sh2'} excludeFontPadding>
            {getPricePoint()}
          </Text>
        </View>
        {/* <View style={styles.keyword_wrapper}>
          <Text type={'sh2'} excludeFontPadding>
            🔑
          </Text>
        </View> */}
      </View>
    );
  };

  return (
    <View style={styles.card_wrapper}>
      <>
        <FlatList
          data={imageList}
          renderItem={({ item }) => (
            <Image source={{ uri: item.thumbnailUrl }} resizeMode={'cover'} style={styles.image} />
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.image_flat_list}
        />
        {renderKeywords()}
      </>
      <TouchableWithoutFeedback onPress={onPress}>
        <View style={styles.card_content_wrapper}>
          <View style={styles.top_content_wrapper}>
            <View style={styles.title_and_basic_info_wrapper}>
              <Text type={'h2'} numberOfLines={1} style={styles.title_text}>
                {title}
                {subtitle && <Text type={'sh2'}> ({subtitle})</Text>}
              </Text>
              <View style={styles.basic_info_wrapper}>
                {/* <Text>{getPricePoint()}</Text>
                <Text style={styles.middle_dot}>&#183;</Text> */}
                <Text type={'sh2'}>{specificCategory}</Text>
                {/* {numberOfRestroomLocations > 1 && (
                  <>
                    <Text style={{ marginHorizontal: 5 }}>&#183;</Text>
                    <Text>{numberOfRestroomLocations} locations</Text>
                  </>
                )} */}
                {/* {numberOfReviews > 0 && (
                  <>
                    <Text style={{ marginHorizontal: 5 }}>&#183;</Text>
                    <Text>{numberOfReviews} reviews</Text>
                  </>
                )} */}
              </View>
            </View>
            <View style={styles.ratings_wrapper}>
              <Text>😀</Text>
              <Text>{rating}</Text>
            </View>
          </View>
          <View style={styles.bottom_content_wrapper}>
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
            <Text type={'sh1'} style={styles.distance_wrapper}>
              23234km
            </Text>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

const styles = StyleSheet.create({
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
    // borderColor: 'red',
    // borderWidth: 5,
  },
  image: {
    width: 300,
    height: 150,
  },
  keywords_wrapper: {
    position: 'absolute',
    top: 10,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    // borderColor: 'red',
    // borderWidth: 2,
  },
  keyword_wrapper: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    marginRight: 5,
    borderRadius: 100,
    // borderColor: 'green',
    // borderWidth: 2,
    backgroundColor: colors.WHITE,
    ...defaultStyles.shadow_light,
  },
  open_closed_status_text: {
    // backgroundColor: colors.WHITE,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  card_content_wrapper: {
    padding: 20,
    // borderColor: 'blue',
    // borderWidth: 2,
  },
  top_content_wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
    // borderColor: 'black',
    // borderWidth: 2,
  },
  title_and_basic_info_wrapper: {
    flex: 1,
    marginRight: 10,
    // borderColor: 'red',
    // borderWidth: 2,
  },
  title_text: {
    // borderColor: 'blue',
    // borderWidth: 2,
  },
  basic_info_wrapper: {
    flexDirection: 'row',
    marginTop: 5,
    // borderColor: 'purple',
    // borderWidth: 2,
  },
  middle_dot: {
    marginHorizontal: 5,
  },
  ratings_wrapper: {
    // borderColor: 'green',
    // borderWidth: 2,
  },
  bottom_content_wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // borderColor: 'red',
    // borderWidth: 2,
  },
  restroom_features_wrapper: {
    flexDirection: 'row',
    // alignSelf: 'flex-end',
    // borderColor: 'orange',
    // borderWidth: 1,
  },
  distance_wrapper: {
    alignSelf: 'flex-end',
    // borderColor: 'blue',
    // borderWidth: 1,
  },
});

export default ListCard;
