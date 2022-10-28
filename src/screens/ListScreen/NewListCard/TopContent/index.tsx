import React, { useEffect, useState } from 'react';
import { FlatList, Image, ScrollView, StyleSheet, View } from 'react-native';
import { Divider, IconButton, Text } from '@components';
import Keyword from './Keyword';
import { colors, defaultStyles, fontColors } from '@constants';
import { getCurrencySymbol, isOpeningOrClosingSoon } from '@utils';

// todo (stretch): zoom in first & last images when bouncing
// todo: make currentTime a global variable
// todo: liking/favoriting feature

const FIFTEEN_MINUTES = '0:15';
const FIFTEEN_MINUTES_BEFORE_MIDNIGHT = '23:45';
const ONE_MINUTE_BEFORE_MIDNIGHT = '23:59';
const MIDNIGHT = '00:00';
const now = new Date();
const currentHours = String(now.getHours()).padStart(2, '0');
// console.log('now:', now);
const currentMinutes = String(now.getMinutes()).padStart(2, '0');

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
  hasStandardParking: boolean;
  hasAccessibleParking: boolean;
  numberOfReviews: any;
  createdAt: any;
  updatedAt: any;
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
  hasStandardParking,
  hasAccessibleParking,
  numberOfReviews,
  createdAt,
  updatedAt,
}: TopContentProps) => {
  const [currentTime, setCurrentTime] = useState(`${currentHours}:${currentMinutes}`);
  // const [currentTime, setCurrentTime] = useState('20:20');
  // const [currentTime, setCurrentTime] = useState(MIDNIGHT);
  const [openStatus2, setOpenStatus2] = useState('');
  // const [currentTime, setCurrentTime] = useState('HH:mm');
  console.log('⭐️currentTime:', currentTime, '⭐️placeOpenStatus:', openStatus2);

  useEffect(() => {
    // const now = new Date();
    // const currentHours = now.getHours();
    // // console.log('now:', now);
    // const currentMinutes = now.getMinutes() < 10 ? `0${now.getMinutes()}` : now.getMinutes();
    // setCurrentTime(`${currentHours}:${currentMinutes}`);
    if (isTemporarilyClosed) {
      setOpenStatus2('temporarily_closed');
      return;
    }
    getOpenStatus();
  }, []);

  const getPricePoint = () => {
    if (isFree) return 'Free'; // todo: need to make this code dynamic using resources -> strings
    const { currencyCode, price } = cheapestItemInfo;
    const budget = Math.ceil(price);
    const currencySymbol = getCurrencySymbol(currencyCode);
    return `${currencySymbol}${budget}`;
  };

  // * temp function until resources -> strings is used
  const getOpenStatusText = () => {
    switch (openStatus2) {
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
  const getCategoryText = () => {
    switch (specificCategory) {
      case 'library':
        return 'Library';
      default: // do nothing
        return 'CATEGORY';
    }
  };

  // todo: refactor
  const getOpenStatus = () => {
    let openStatus = '';
    const todaysIndex = 0;
    const tomorrowsIndex = 1;
    const todaysTimeRanges = openingHours[todaysIndex].timeRanges;
    const tomorrowsTimeRanges = openingHours[tomorrowsIndex].timeRanges;

    todaysTimeRanges.some((timeRange, index, array) => {
      const { openTime, closeTime } = timeRange;
      console.log('openTime:', openTime);
      console.log('currentTime:', currentTime);
      console.log('closeTime:', closeTime);
      const isWithinTimeRange = openTime <= currentTime && currentTime < closeTime; // ! delete isWithinTimeRange-related code?
      console.log('==================');
      console.log(index, 'isWithinTimeRange:', isWithinTimeRange);
      // * OPEN
      if (isWithinTimeRange) {
        const isClosingSoon = isOpeningOrClosingSoon(currentTime, closeTime);
        console.log('🔥 isClosingSoon:', isClosingSoon);
        // * closes soon
        if (isClosingSoon) {
          console.log('currentTime >= 23:45', currentTime >= FIFTEEN_MINUTES_BEFORE_MIDNIGHT);
          // * current time is 11:45pm or later
          if (currentTime >= FIFTEEN_MINUTES_BEFORE_MIDNIGHT) {
            const isOpenUntilMidnight = array[array.length - 1].closeTime === ONE_MINUTE_BEFORE_MIDNIGHT;
            const isOpenTomorrowAtMidnight = tomorrowsTimeRanges[0].openTime === MIDNIGHT;
            const isOpenPastMidnight = isOpenUntilMidnight && isOpenTomorrowAtMidnight; // ! need better name since places closing at midnight also count
            console.log('🔥 isOpenPastMidnight:', isOpenPastMidnight);
            // * place is open past midnight (or closes at 00:00)
            if (isOpenPastMidnight) {
              const tomorrowsCloseTime = tomorrowsTimeRanges[0].closeTime;
              const isClosingSoonAfterMidnight = isOpeningOrClosingSoon(currentTime, tomorrowsCloseTime);
              console.log('🔥 isClosingSoonAfterMidnight:', isClosingSoonAfterMidnight);
              if (isClosingSoonAfterMidnight) {
                console.log(index, '✅ PAST 11:45 AND OPEN BUT CLOSES IN 15 MINUTES');
                openStatus = 'closes_soon';
                setOpenStatus2('closes_soon');
                return true;
              } else {
                console.log(index, '✅ PAST 11:45 AND OPEN !!!!!');
                openStatus = 'open';
                setOpenStatus2('open');
                return true;
              }
            } else {
              console.log(index, '✅ PAST 11:45 AND CLOSES BEFORE MIDNIGHT'); // ! delete else statement, don't need this
            }
          }
          console.log(index, '✅ OPEN BUT CLOSES IN 15 MINUTES');
          openStatus = 'closes_soon';
          setOpenStatus2('closes_soon');
          console.log('openStatus:', openStatus);
          return true; // !
        }
        // * open
        else {
          console.log(index, '✅ 그냥 OPEN !!!!!');
          openStatus = 'open';
          setOpenStatus2('open');
          console.log('openStatus:', openStatus);
          return true; // !
        }
      }
      // * CLOSED
      else {
        // * rare case when it's 00:00 and the place closes at 00:00
        // ! messy
        if (currentTime === MIDNIGHT && openTime === closeTime) {
          console.log('ITS MIDNIGHT AND THE PLACE CLOSES AT MIDNIGHT');
          openStatus = 'closed';
          setOpenStatus2('closed');
          return true;
        }
        // * opens soon
        const isOpeningSoon = isOpeningOrClosingSoon(currentTime, openTime);
        console.log('🔥 isOpeningSoon:', isOpeningSoon, currentTime, openTime);
        if (isOpeningSoon) {
          console.log(index, '✅ CLOSED BUT OPENS IN 15 MINUTES');
          openStatus = 'opens_soon';
          setOpenStatus2('opens_soon');
          console.log('openStatus:', openStatus);
          return true; // !
        }
        // * closed
        else {
          console.log(index, '✅ 그냥 CLOSED !!!!!');
          openStatus = 'closed';
          setOpenStatus2('closed');
          console.log('openStatus:', openStatus);
          // return true; // !
        }
      }
    });
    console.log('✅✅✅ openStatus:', openStatus);
    return openStatus;
  };
  // // todo: refactor
  // const getOpenStatus = () => {
  //   let openStatus = '';
  //   const todaysIndex = 0;
  //   const tomorrowsIndex = 1;
  //   const todaysTimeRanges = openingHours[todaysIndex].timeRanges;
  //   const tomorrowsTimeRanges = openingHours[tomorrowsIndex].timeRanges;

  //   todaysTimeRanges.some((timeRange, index, array) => {
  //     const { openTime, closeTime } = timeRange;
  //     const isWithinTimeRange = openTime <= currentTime && currentTime < closeTime; // ! delete isWithinTimeRange-related code?
  //     console.log('==================');
  //     console.log(index, 'isWithinTimeRange:', isWithinTimeRange);
  //     // * OPEN
  //     if (isWithinTimeRange) {
  //       const isClosingSoon = isOpeningOrClosingSoon(currentTime, closeTime);
  //       console.log('🔥 isClosingSoon:', isClosingSoon);
  //       // * closes soon
  //       if (isClosingSoon) {
  //         console.log('currentTime >= 23:45', currentTime >= FIFTEEN_MINUTES_BEFORE_MIDNIGHT);
  //         // * current time is 11:45pm or later
  //         if (currentTime >= FIFTEEN_MINUTES_BEFORE_MIDNIGHT) {
  //           const isOpenUntilMidnight = array[array.length - 1].closeTime === ONE_MINUTE_BEFORE_MIDNIGHT;
  //           const isOpenTomorrowAtMidnight = tomorrowsTimeRanges[0].openTime === MIDNIGHT;
  //           const isOpenPastMidnight = isOpenUntilMidnight && isOpenTomorrowAtMidnight; // ! need better name since places closing at midnight also count
  //           console.log('🔥 isOpenPastMidnight:', isOpenPastMidnight);
  //           // * place is open past midnight (or closes at 00:00)
  //           if (isOpenPastMidnight) {
  //             const tomorrowsCloseTime = tomorrowsTimeRanges[0].closeTime;
  //             const isClosingSoonAfterMidnight = isOpeningOrClosingSoon(currentTime, tomorrowsCloseTime);
  //             console.log('🔥 isClosingSoonAfterMidnight:', isClosingSoonAfterMidnight);
  //             if (isClosingSoonAfterMidnight) {
  //               console.log(index, '✅ PAST 11:45 AND OPEN BUT CLOSES IN 15 MINUTES');
  //               openStatus = 'closes_soon';
  //               return true;
  //             } else {
  //               console.log(index, '✅ PAST 11:45 AND OPEN !!!!!');
  //               openStatus = 'open';
  //               return true;
  //             }
  //           } else {
  //             console.log(index, '✅ PAST 11:45 AND CLOSES BEFORE MIDNIGHT'); // ! delete else statement, don't need this
  //           }
  //         }
  //         console.log(index, '✅ OPEN BUT CLOSES IN 15 MINUTES');
  //         openStatus = 'closes_soon';
  //         console.log('openStatus:', openStatus);
  //         return true; // !
  //       }
  //       // * open
  //       else {
  //         console.log(index, '✅ 그냥 OPEN !!!!!');
  //         openStatus = 'open';
  //         console.log('openStatus:', openStatus);
  //         return true; // !
  //       }
  //     }
  //     // * CLOSED
  //     else {
  //       // * rare case when it's 00:00 and the place closes at 00:00
  //       // ! messy
  //       if (currentTime === MIDNIGHT && openTime === closeTime) {
  //         console.log('ITS MIDNIGHT AND THE PLACE CLOSES AT MIDNIGHT');
  //         openStatus = 'closed';
  //         return true;
  //       }
  //       // * opens soon
  //       const isOpeningSoon = isOpeningOrClosingSoon(currentTime, openTime);
  //       console.log('🔥 isOpeningSoon:', isOpeningSoon, currentTime, openTime);
  //       if (isOpeningSoon) {
  //         console.log(index, '✅ CLOSED BUT OPENS IN 15 MINUTES');
  //         openStatus = 'opens_soon';
  //         console.log('openStatus:', openStatus);
  //         // return true; // !
  //       }
  //       // * closed
  //       else {
  //         console.log(index, '✅ 그냥 CLOSED !!!!!');
  //         openStatus = 'closed';
  //         console.log('openStatus:', openStatus);
  //         // return true; // !
  //       }
  //     }
  //   });
  //   console.log('✅✅✅ openStatus:', openStatus);
  //   return openStatus;
  // };

  // getOpenStatus();
  // console.log('✅✅✅ getOpenStatus', getOpenStatus());

  // const getImages = () => {
  //   const mainImage = { floor: null, category: 'main', url: mainImageUrl };
  //   let result = [mainImage];
  //   restroomFacilities.forEach((facility) => {
  //     facility.images.forEach((image) => {
  //       result.push(image);
  //     });
  //   });
  //   console.log('result:', JSON.stringify(result, null, 2));
  // };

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

      <View pointerEvents={'none'} style={styles.floating_keywords_wrapper}>
        <Keyword
          text={getOpenStatusText()}
          // text={openStatus2}
          // text={getOpenStatus()}
          isBoldText
          isFloating
          // textStyle={{
          //   color: status === 'open' ? fontColors.GREEN : status === 'closed' ? fontColors.RED : fontColors.ORANGE,
          // }}
          textStyle={{
            color:
              openStatus2 === 'open'
                ? fontColors.GREEN
                : openStatus2 === 'closed' || openStatus2 === 'temporarily_closed'
                ? fontColors.RED
                : fontColors.ORANGE,
          }}
          wrapperStyle={styles.floating_keyword}
        />
        <Keyword text={getPricePoint()} isBoldText isFloating wrapperStyle={styles.floating_keyword} />
        {/* <Keyword text={'New'} isFloating wrapperStyle={styles.floating_keyword} /> */}
        <Keyword text={getCategoryText()} isFloating wrapperStyle={styles.floating_keyword} />
        {isKeyRequired && <Keyword text={'🔑'} isFloating textStyle={{ fontSize: 13 }} />}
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
  floating_keywords_wrapper: {
    position: 'absolute',
    bottom: 8,
    flexDirection: 'row',
    paddingLeft: 8,
    // borderColor: 'black',
    // borderWidth: 1,
  },
  floating_keyword: {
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
