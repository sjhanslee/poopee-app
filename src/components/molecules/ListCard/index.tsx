import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import TopContent from './TopContent';
import BottomContent from './BottomContent';
import { colors, defaultStyles, isIos } from '@constants';
import { getPlaceFullName } from '@utils';

type ListCardProps = {
  place: any;
  distanceText: string;
  onPress: any;
};

const ListCard = ({ place, distanceText, onPress }: ListCardProps) => {
  const {
    // _id, // ! not needed
    name,
    areaName,
    generalCategory,
    specificCategory,
    // coordinates, // ! not needed
    // reviewState, // ! not needed
    mainImageUrl,
    restroomImages, // ! WIP by Josh
    // imageUrls, // ! not needed -> same image as mainImageUrl
    restroomFeatures, // ! WIP by Josh
    locationCount,
    // openingHours, // * not in MVP
    cheapestItem,
    // paymentMethods, // * not in MVP
    // isKeyRequired, // * not in MVP
    // isPasscodeRequired, // * not in MVP
    // rating, // * not in MVP
    // reviewCount, // * not in MVP
    createdAt, // ! WIP by Josh (need to delete previously created places)
    updatedAt,

    // openStatus, // * newly added // ! need to review related code
    // pricePoint, // * newly added // ! need to review related code
    // placeName, // * newly added // ! need to review related code

    // distance, // * newly added in 1/13/2023 -> "200m", "1.5km"
  } = place;

  // todo: replace temp variables when ready

  return (
    <Pressable onPress={onPress} style={styles.card_wrapper}>
      <TopContent
        generalCategory={generalCategory}
        specificCategory={specificCategory}
        mainImageUrl={mainImageUrl}
        restroomImages={restroomImages}
        locationCount={locationCount}
        // openingHours={openingHours} // * not in MVP
        cheapestItem={cheapestItem} // todo: replace
        // paymentMethods={paymentMethods} // * not in MVP
        // isKeyRequired={isKeyRequired} // * not in MVP
        // isPasscodeRequired={isPasscodeRequired} // * not in MVP
        // reviewCount={reviewCount} // * not in MVP
        createdAt={createdAt} // todo
        updatedAt={updatedAt} // todo
        // openStatus={openStatus} // * not in MVP
        // pricePoint={pricePoint} // todo
        onPress={onPress}
      />
      <BottomContent
        // placeName={placeName}
        placeName={getPlaceFullName(name, areaName)}
        // distance={distance}
        distanceText={distanceText}
        // rating={rating}
        restroomFeatures={restroomFeatures}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card_wrapper: {
    backgroundColor: colors.WHITE,
    overflow: isIos ? 'visible' : 'hidden', // ?
    ...defaultStyles.shadow_light, // ?
  },
});

export default ListCard;

// import React from 'react';
// import { Pressable, StyleSheet, View } from 'react-native';
// import TopContent from './TopContent';
// import BottomContent from './BottomContent';
// import { colors, defaultStyles, isIos } from '@constants';

// // todo: change TouchableWithoutFeedback to Pressable

// const ListCard = ({ placeInfo, onPress }) => {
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

// export default ListCard;
