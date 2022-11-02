import React from 'react';
import { FlatList, Image, ScrollView, StyleSheet, View } from 'react-native';
import { Badge, Divider, IconButton, Text } from '@components';
import { colors, defaultStyles, fontColors } from '@constants';
import { getOpenStatus, isOpeningOrClosingSoon } from '@utils';

// todo (stretch): zoom in first & last images when bouncing
// todo: make currentTime a global variable
// todo: liking/favoriting feature

interface TopContentProps {
  generalCategory: any;
  specificCategory: any;
  mainImageUrl: string;
  restroomFacilities: any[];
  restroomFacilityImages: any[];
  restroomLocationCount: any;
  isOpen: boolean;
  isTemporarilyClosed: boolean;
  openingHours: any;
  isFree: boolean;
  cheapestItemInfo: any;
  paymentMethods: string[];
  items: any;
  isKeyRequired: boolean;
  isPasscodeRequired: boolean;
  // hasStandardParking: boolean;
  // hasAccessibleParking: boolean;
  numberOfReviews: any;
  createdAt: any;
  updatedAt: any;
  openStatus: 'opens_soon' | 'open' | 'closes_soon' | 'closed' | 'temporarily_closed';
  pricePoint: string;
}

const TopContent = ({
  generalCategory,
  specificCategory,
  mainImageUrl,
  restroomFacilities,
  restroomFacilityImages,
  restroomLocationCount,
  isOpen,
  isTemporarilyClosed,
  openingHours,
  isFree,
  cheapestItemInfo,
  paymentMethods,
  items,
  isKeyRequired,
  isPasscodeRequired,
  // hasStandardParking,
  // hasAccessibleParking,
  numberOfReviews,
  createdAt,
  updatedAt,
  openStatus,
  pricePoint,
}: TopContentProps) => {
  console.log('⭐️ TopContent ⭐️ openStatus: ⭐️', openStatus);

  // * temp function until resources -> strings is used
  const renderOpenStatusText = () => {
    switch (openStatus) {
      case 'open':
        return 'Open';
      case 'opens_soon':
        return 'Opens soon';
      case 'closed':
        return 'Closed';
      case 'closes_soon':
        return 'Closes soon';
      case 'temporarily_closed':
        return 'Temporarily closed';
      default: // do nothing
        break;
    }
  };

  // * temp function until resources -> strings is used
  const renderCategoryText = () => {
    switch (specificCategory) {
      case 'library':
        return 'Library';
      default: // do nothing
        return 'CATEGORY';
    }
  };

  const getImages = () => {
    const mainImage = { gender: null, category: null, floor: null, imageCategory: 'exterior', url: mainImageUrl };
    const cardImages = [mainImage, ...restroomFacilityImages];
    // console.log('cardImages:', JSON.stringify(cardImages, null, 2));
    return cardImages;
  };

  getImages();

  return (
    <View style={styles.top_content_wrapper}>
      <FlatList
        data={getImages()}
        renderItem={({ item }) => (
          <View onStartShouldSetResponder={() => true}>
            <Image source={{ uri: item.url }} resizeMode={'cover'} style={styles.image} />
          </View>
        )}
        ItemSeparatorComponent={() => <Divider isTransparent isVertical thicknessLevel={'thin'} />}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.images_wrapper}
      />
      <IconButton
        icon={'heart_empty'}
        iconStyle={{ tintColor: colors.GRAY_LINE_1, ...defaultStyles.shadow_dark }}
        // icon={'heart_filled'}
        // iconStyle={{ tintColor: colors.DANGER, ...defaultStyles.shadow_dark }}
        buttonType={'text'}
        iconSize={32}
        buttonStyle={styles.heart_icon_button}
      />

      <View pointerEvents={'none'} style={styles.floating_badges_wrapper}>
        <Badge
          text={renderOpenStatusText()}
          // text={openStatus}
          // text={getOpenStatus()}
          isBoldText
          isFloating
          // textStyle={{
          //   color: status === 'open' ? fontColors.GREEN : status === 'closed' ? fontColors.RED : fontColors.ORANGE,
          // }}
          textStyle={{
            color:
              openStatus === 'open'
                ? fontColors.GREEN
                : openStatus === 'closed' || openStatus === 'temporarily_closed'
                ? fontColors.RED
                : fontColors.ORANGE,
          }}
          wrapperStyle={styles.floating_badge}
        />
        <Badge text={pricePoint} isBoldText isFloating wrapperStyle={styles.floating_badge} />
        {/* <Badge text={'New'} isFloating wrapperStyle={styles.floating_badge} /> */}
        <Badge text={renderCategoryText()} isFloating wrapperStyle={styles.floating_badge} />
        {isKeyRequired && <Badge text={'🔑'} isFloating textStyle={{ fontSize: 13 }} />}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  top_content_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
  },
  images_wrapper: {
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  image: {
    width: 300,
    height: 200,
    // borderColor: 'green',
    // borderWidth: 5,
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
});

export default TopContent;
//  const getOpenStatus = () => {
//    const todaysIndex = 0;
//    const tomorrowsIndex = 1;
//    const todaysTimeRanges = openingHours[todaysIndex].timeRanges;
//    const tomorrowsTimeRanges = openingHours[tomorrowsIndex].timeRanges;

//    // * when it's 11:45pm or later
//    if (currentTime >= FIFTEEN_MINUTES_BEFORE_MIDNIGHT) {
//      const isOpenUntilMidnight = todaysTimeRanges[todaysTimeRanges.length - 1].closeTime === ONE_MINUTE_BEFORE_MIDNIGHT;
//      const isOpenTomorrowAtMidnight = tomorrowsTimeRanges[0].openTime === MIDNIGHT;
//      const isOpenPastMidnight = isOpenUntilMidnight && isOpenTomorrowAtMidnight;
//      console.log('isOpenPastMidnight:', isOpenPastMidnight);

//      if (isOpenPastMidnight) {
//        const currentHoursAndMinutes = currentTime.split(':');
//        const closeTime = tomorrowsTimeRanges[0].closeTime;
//        const closingHoursAndMinutes = closeTime.split(':');
//        const d1 = new Date(0, 0, 0, currentHoursAndMinutes[0], currentHoursAndMinutes[1]); // ! naming
//        const d2 = new Date(0, 0, 0, closingHoursAndMinutes[0], closingHoursAndMinutes[1]); // ! naming
//        const difference = new Date(d2 - d1); // ! naming
//        const diffHoursAndMinutes = difference.getUTCHours() + ':' + difference.getUTCMinutes();

//        console.log('🔥 currentTime', currentTime);
//        console.log('🔥 closeTime', closeTime, currentTime < closeTime);
//        console.log('currentHoursAndMinutes:', currentHoursAndMinutes);
//        console.log('closingHoursAndMinutes:', closingHoursAndMinutes);
//        console.log('difference:', diffHoursAndMinutes, diffHoursAndMinutes > '3:55');

//        const closesInFifteenMinutes = diffHoursAndMinutes <= FIFTEEN_MINUTES;
//        if (closesInFifteenMinutes) {
//          console.log('LESS THAN 15 MINUTES LEFT');
//          return 'closes_soon_1';
//        } else {
//          return 'open_1';
//        }
//      }
//    }

//    // * when it's not 11:45pm yet
//    const isCurrentlyOpen = todaysTimeRanges.some((timeRange, index) => {
//      const { openTime, closeTime } = timeRange;
//      const isWithinTimeRange = openTime < currentTime && currentTime < closeTime; // ! delete isWithinTimeRange-related code?
//      // if (!isWithinTimeRange) return;

//      // console.log('💰 isOpeningOrClosingSoon(currentTime, closeTime)', isOpeningOrClosingSoon(currentTime, closeTime));
//      // const currentHoursAndMinutes = currentTime.split(':');
//      // const closingHoursAndMinutes = closeTime.split(':');
//      // const d1 = new Date(0, 0, 0, currentHoursAndMinutes[0], currentHoursAndMinutes[1]); // ! naming
//      // console.log('d1:', d1);
//      // const d2 = new Date(0, 0, 0, closingHoursAndMinutes[0], closingHoursAndMinutes[1]); // ! naming
//      // console.log('d2:', d2);
//      // const difference = new Date(d2 - d1); // ! naming
//      // const diffHoursAndMinutes = difference.getUTCHours() + ':' + difference.getUTCMinutes();

//      // console.log(index, '🔥 openTime', openTime, openTime < currentTime);
//      // console.log(index, '🔥 currentTime', currentTime);
//      // console.log(index, '🔥 closeTime', closeTime, currentTime < closeTime);
//      // console.log('currentHoursAndMinutes:', currentHoursAndMinutes);
//      // console.log('closingHoursAndMinutes:', closingHoursAndMinutes);
//      // console.log('difference:', diffHoursAndMinutes, diffHoursAndMinutes > '3:55');

//      if (isWithinTimeRange) {
//        // const closesInFifteenMinutes = diffHoursAndMinutes <= FIFTEEN_MINUTES;
//        if (isOpeningOrClosingSoon(currentTime, closeTime)) {
//          console.log('LESS THAN 15 MINUTES LEFT');
//          return 'closes_soon_2';
//        } else {
//          return 'open_2';
//        }
//      }
//    });

//    return 'THIS SHOULDN RETURN';

//    // 'closed', 'opens_soon', 'open', 'closes_soon'

//    // const isWithinTimeRange = openingHours[todaysIndex].timeRanges.some((timeRange) => {
//    //   const { openTime, closeTime } = timeRange;
//    //   console.log('🔥 openTime', openTime < currentTime, currentTime - openTime);
//    //   console.log('🔥 closeTime', currentTime < closeTime, closeTime - currentTime);
//    //   return openTime < currentTime && currentTime < closeTime;
//    // });
//    // if (isWithinTimeRange) {
//    //   const currentHoursAndMinutes = currentTime.split(':');
//    //   const closingHoursAndMinutes = closeTime.split(':');
//    //   const d1 = new Date(0, 0, 0, currentHoursAndMinutes[0], currentHoursAndMinutes[1]);
//    //   console.log('d1:', d1);
//    //   const d2 = new Date(0, 0, 0, closingHoursAndMinutes[0], closingHoursAndMinutes[1]);
//    //   console.log('d2:', d2);
//    //   const diff = new Date(d1 - d2);
//    // }
//    // return 'open';
//  };
