import React from 'react';
import { FlatList, Image, ImageBackground, Pressable, StyleSheet, View } from 'react-native';
import { Badge, Divider, Heading, Icon, Text } from '@atoms';
import { colors, defaultStyles, DEVICE_WIDTH, isIos } from '@constants';
import { getPlaceFullName, getPricePoint } from '@utils';
import TempLoadingImage from '@images/gray_rectangle.png';
import TempDefaultImage from '@images/poopee_button.png';

// todo (stretch): zoom in first & last images when bouncing
// todo: make currentTime a global variable
// todo: liking/favoriting feature
// todo: find out a way to enable scrolling and pressing for TopContent FlatList without passing 'onPress' prop
// todo: uncomment openStatus and pricePoint-related code when ready (after MVP?)
// todo: uncomment heart icon button-related code when ready (after MVP)
// todo: uncomment ratings-related code and work on implementing ratings
// todo: translate createdAt into text form (sec, min, hour, day, week, year ago)
// todo: add type prop to images

type ListCard2Props = {
  place: any;
  distanceText: string;
  isPendingSubmission?: boolean;
  onPress: any;
};

const ListCard2 = ({ place, distanceText, isPendingSubmission = false, onPress }: ListCard2Props) => {
  const {
    // _id, // ! not needed
    // reviewState, // ! not needed
    name,
    areaName,
    generalCategory,
    specificCategory,
    // coordinates, // ! not needed
    // imageUrls, // ! not needed -> same image as mainImageUrl
    mainImageUrl,
    restroomImages, // ! WIP by Josh
    imageCount, // ! only in Submissions Screen ListContent
    restroomFeatures, // ! WIP by Josh
    locationCount,
    itemCount, // ! only in Submissions Screen ListContent
    // openStatus, // * not in MVP
    // openingHours, // ! delete (replaced with openStatus) * not in MVP
    cheapestItem, // ! only in Search Screen ListContent
    // paymentMethods, // * not in MVP
    // isKeyRequired, // * not in MVP
    // isPasscodeRequired, // * not in MVP
    // rating, // * not in MVP
    // reviewCount, // * not in MVP
    createdAt, // ! WIP by Josh (need to delete previously created places)
    updatedAt,
    // openStatus, // ! delete * newly added // ! need to review related code
    // pricePoint, // ! delete * newly added // ! need to review related code
    // placeName, // ! delete * newly added // ! need to review related code
    // distance, // * newly added in 1/13/2023 -> "200m", "1.5km"
  } = place;

  // todo: replace temp variables when ready

  // console.log(
  //   'ListCard2',
  //   name,
  //   'imageCount:',
  //   imageCount,
  //   'locationCount',
  //   locationCount,
  //   locationCount > 0,
  //   'itemCount',
  //   itemCount,
  //   'createdAt:',
  //   createdAt,
  //   'updatedAt',
  //   updatedAt,
  // );

  const images = [{ gender: '', floorCode: '', url: mainImageUrl }, ...restroomImages];
  // console.log('images.length:', images.length);
  // console.log('📸 images:', JSON.stringify(images, null, 2));

  const renderBadges = (
    <View pointerEvents={'none'} style={styles.floating_badges_wrapper}>
      {isPendingSubmission ? (
        <>
          <Badge text={`${locationCount} locations`} isFloating wrapperStyle={styles.floating_badge} />
          <Badge text={`${imageCount} photos`} isFloating wrapperStyle={styles.floating_badge} />
          <Badge text={`${itemCount} items`} isFloating wrapperStyle={styles.floating_badge} />
        </>
      ) : (
        <>
          <Badge text={getPricePoint(cheapestItem)} isBoldText isFloating wrapperStyle={styles.floating_badge} />
          <Badge text={specificCategory} isFloating wrapperStyle={styles.floating_badge} />
          {locationCount > 1 && (
            <Badge text={`${locationCount} locations`} isFloating wrapperStyle={styles.floating_badge} />
          )}
        </>
      )}
    </View>
  );

  return (
    <Pressable onPress={onPress} style={styles.card_wrapper}>
      <View style={styles.top_content_wrapper}>
        {images.length <= 1 ? (
          // todo: create atom component
          <Image
            source={mainImageUrl ? { uri: mainImageUrl } : TempDefaultImage}
            // source={{ uri: mainImageUrl }}
            defaultSource={TempLoadingImage}
            resizeMode={'cover'}
            style={[styles.single_image, { height: isPendingSubmission ? 150 : 200 }]}
            // style={styles.single_image}
          />
        ) : (
          <FlatList
            // todo: create molecule component
            data={images}
            renderItem={({ item }) => {
              const { gender, floorCode, url } = item;
              return (
                <Pressable onStartShouldSetResponder={() => true} onPress={onPress}>
                  <ImageBackground
                    source={{ uri: url }}
                    defaultSource={TempLoadingImage}
                    resizeMode={'cover'}
                    imageStyle={styles.image}
                    style={[styles.image_wrapper, { height: isPendingSubmission ? 150 : 200 }]}
                    // style={styles.image_wrapper}
                  >
                    {gender.length > 0 && (
                      <View style={styles.restroom_image_text_wrapper}>
                        <Text>
                          {gender} shared/private restroom ({floorCode})
                        </Text>
                      </View>
                    )}
                  </ImageBackground>
                </Pressable>
              );
            }}
            ItemSeparatorComponent={() => (
              <Pressable onStartShouldSetResponder={() => true} onPress={onPress}>
                <Divider isTransparent isVertical thicknessLevel={'thin'} />
              </Pressable>
            )}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontal_scrollable_images_wrapper}
          />
        )}

        {/* <IconButton
          icon={'heart_empty'}
          iconStyle={{ tintColor: colors.GRAY_LINE_1, ...defaultStyles.shadow_dark }}
          // icon={'heart_filled'}
          // iconStyle={{ tintColor: colors.DANGER, ...defaultStyles.shadow_dark }}
          buttonType={'text'}
          iconSize={32}
          buttonStyle={styles.heart_icon_button}
        /> */}

        {renderBadges}
      </View>

      <View style={styles.bottom_content_wrapper}>
        <View style={styles.title_and_ratings_wrapper}>
          <Heading text={getPlaceFullName(name, areaName)} textType={'heading_small'} />
          {/* <View style={styles.ratings_outer_wrapper}>
          <View style={styles.ratings_inner_wrapper}>
            <Image source={icons[`rating_${getRatingIconAndColor()[0]}`]} style={styles.rating_icon} />
            <Text style={[styles.rating_number, { color: fontColors[getRatingIconAndColor()[1]] }]}>
              {rating?.toFixed(1)}
            </Text>
          </View>
        </View> */}
        </View>

        <View style={styles.restroom_features_and_distance_wrapper}>
          <View style={styles.restroom_features_wrapper}>
            {restroomFeatures.map((restroomFeature, index, array) => {
              // todo: create molecule component
              const { gender, feature } = restroomFeature;
              const iconName = feature === 'accessible' ? `${gender}_${feature}` : gender;
              const prevFeature = array[index - 1];
              const isFirstFeature = index === 0;
              const isNewGender = gender !== prevFeature?.gender;
              return (
                <Icon
                  key={`${gender}${feature}`}
                  icon={`gender_${iconName}_min_width`}
                  isSquare={false}
                  iconStyle={[styles.gender_icon, !isFirstFeature && isNewGender && styles.new_gender_icon]}
                />
              );
            })}
          </View>
          <Text type={'body'} style={styles.distance_text}>
            {distanceText}
          </Text>
        </View>

        {isPendingSubmission && <Text style={styles.created_date_text}>{updatedAt}</Text>}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card_wrapper: {
    backgroundColor: colors.WHITE,
    overflow: isIos ? 'visible' : 'hidden', // ?
    ...defaultStyles.shadow_light, // ?
    // borderColor: 'red',
    // borderWidth: 1,
  },

  // * TOP CONTENT
  top_content_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
  },
  single_image: {
    width: DEVICE_WIDTH,
    // height: 200, // ! temp
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  horizontal_scrollable_images_wrapper: {
    // borderColor: 'orange',
    // borderWidth: 5,
  },
  image_wrapper: {
    width: 300,
    // height: 200, // ! temp
    padding: 8,
    // borderColor: 'green',
    // borderWidth: 5,
  },
  image: {
    // borderColor: 'green',
    // borderWidth: 5,
  },
  restroom_image_text_wrapper: {
    alignSelf: 'flex-start',
    paddingVertical: 2,
    paddingHorizontal: 4,
    backgroundColor: colors.WHITE,
  },
  heart_icon_button: {
    position: 'absolute',
    top: 0,
    right: 0,
    padding: 8,
  },
  floating_badges_wrapper: {
    position: 'absolute',
    bottom: 8,
    flexDirection: 'row',
    paddingLeft: 8,
    // borderColor: 'black',
    // borderWidth: 1,
  },
  floating_badge: {
    marginRight: 10,
  },

  // * BOTTOM CONTENT
  bottom_content_wrapper: {
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  title_and_ratings_wrapper: {
    flexDirection: 'row',
  },
  // * need ratings_outer_wrapper for cases where the place full name is two lines long (need to align ratings to top)
  // ratings_outer_wrapper: {
  //   marginLeft: 8,
  // },
  // ratings_inner_wrapper: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  // },
  // rating_icon: {
  //   marginRight: 4,
  // },
  // rating_number: {
  //   fontWeight: 'bold',
  // },
  restroom_features_and_distance_wrapper: {
    flexDirection: 'row',
    marginTop: 12,
  },
  restroom_features_wrapper: {
    flex: 1,
    flexDirection: 'row',
    marginRight: 8,
  },
  gender_icon: {
    // height: 20,
    marginRight: 4,
  },
  new_gender_icon: {
    marginLeft: 4,
  },
  distance_text: {
    alignSelf: 'flex-end',
  },

  created_date_text: {
    marginTop: 12,
    // borderColor: 'black',
    // borderWidth: 1,
  },
});

export default ListCard2;

{
  /* <Badge
          text={openStatus.toUsersLanguage()}
          isBoldText
          isFloating
          textStyle={{ color: openStatus === 'open' ? fontColors.GREEN : openStatus === 'closed' || openStatus === 'temporarily_closed' ? fontColors.RED : fontColors.ORANGE }}
          wrapperStyle={styles.floating_badge}
          /> */
}
{
  /* <Badge text={pricePoint} isBoldText isFloating wrapperStyle={styles.floating_badge} /> */
}
{
  /* <Badge text={getPricePoint(cheapestItem)} isBoldText isFloating wrapperStyle={styles.floating_badge} /> */
}
{
  /* <Badge text={'Newly added'} isFloating wrapperStyle={styles.floating_badge} /> */
}
{
  /* {isKeyRequired && <Badge text={'🔑'} isFloating textStyle={{ fontSize: 13 }} />} */
}

// import React from 'react';
// import { Pressable, StyleSheet, View } from 'react-native';
// import TopContent from './TopContent';
// import BottomContent from './BottomContent';
// import { colors, defaultStyles, isIos } from '@constants';

// // todo: change TouchableWithoutFeedback to Pressable

// const ListCard2 = ({ placeInfo, onPress }) => {
//   const {
//     // id,
//     // name,
//     // locationDescriptor,
//     generalCategory,
//     specificCategory,
//     coordinatesInfo,
//     mainImageUrl,
//     // restroomFacilities,
//     restroomFacilityImages,
//     restroomFeatures,
//     restroomLocationCount,
//     // isOpen,
//     // isTemporarilyClosed,
//     // openingHours,
//     // isFree,
//     // cheapestItemInfo,
//     paymentMethods,
//     // items,
//     isKeyRequired,
//     isPasscodeRequired,
//     // hasStandardParking,
//     // hasAccessibleParking,
//     rating,
//     numberOfReviews,
//     createdAt,
//     updatedAt,
//     openStatus, // * newly added
//     pricePoint, // * newly added
//     placeName,
//   } = placeInfo;

//   // const getRestroomIcons = () => {
//   //
//   // };

//   return (
//     <Pressable onPress={onPress} style={styles.card_wrapper}>
//       <TopContent
//         generalCategory={generalCategory}
//         specificCategory={specificCategory}
//         mainImageUrl={mainImageUrl}
//         // restroomFacilities={restroomFacilities}
//         restroomFacilityImages={restroomFacilityImages}
//         restroomLocationCount={restroomLocationCount}
//         // isOpen={isOpen}
//         // isTemporarilyClosed={isTemporarilyClosed}
//         // openingHours={openingHours}
//         // isFree={isFree}
//         // cheapestItemInfo={cheapestItemInfo}
//         paymentMethods={paymentMethods}
//         // items={items} // ! change name to priceList?
//         isKeyRequired={isKeyRequired}
//         isPasscodeRequired={isPasscodeRequired}
//         // hasStandardParking={hasStandardParking}
//         // hasAccessibleParking={hasAccessibleParking}
//         numberOfReviews={numberOfReviews}
//         createdAt={createdAt}
//         updatedAt={updatedAt}
//         openStatus={openStatus}
//         pricePoint={pricePoint}
//         onPress={onPress}
//       />
//       <BottomContent
//         placeName={placeName}
//         // placeName={name}
//         // locationDescriptor={locationDescriptor}
//         coordinatesInfo={coordinatesInfo}
//         rating={rating}
//         restroomFeatures={restroomFeatures}
//       />
//     </Pressable>
//   );
// };

// const styles = StyleSheet.create({
//   card_wrapper: {
//     backgroundColor: colors.WHITE,
//     overflow: isIos ? 'visible' : 'hidden', // ?
//     ...defaultStyles.shadow_light, // ?
//   },
// });

// export default ListCard2;
