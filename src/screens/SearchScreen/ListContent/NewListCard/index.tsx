import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import TopContent from './TopContent';
import BottomContent from './BottomContent';
import { colors, defaultStyles, isIos } from '@constants';

// todo: change TouchableWithoutFeedback to Pressable

const NewListCard = ({ placeInfo, onPress }) => {
  const {
    // id,
    // name,
    // locationDescriptor,
    generalCategory,
    specificCategory,
    coordinatesInfo,
    mainImageUrl,
    // restroomFacilities,
    restroomFacilityImages,
    restroomFeatures,
    restroomLocationCount,
    // isOpen,
    // isTemporarilyClosed,
    // openingHours,
    // isFree,
    // cheapestItemInfo,
    paymentMethods,
    // items,
    isKeyRequired,
    isPasscodeRequired,
    // hasStandardParking,
    // hasAccessibleParking,
    rating,
    numberOfReviews,
    createdAt,
    updatedAt,
    openStatus, // * newly added
    pricePoint, // * newly added
    placeName,
  } = placeInfo;

  // const getRestroomIcons = () => {
  //
  // };

  return (
    <Pressable onPress={onPress} style={styles.card_wrapper}>
      <TopContent
        generalCategory={generalCategory}
        specificCategory={specificCategory}
        mainImageUrl={mainImageUrl}
        // restroomFacilities={restroomFacilities}
        restroomFacilityImages={restroomFacilityImages}
        restroomLocationCount={restroomLocationCount}
        // isOpen={isOpen}
        // isTemporarilyClosed={isTemporarilyClosed}
        // openingHours={openingHours}
        // isFree={isFree}
        // cheapestItemInfo={cheapestItemInfo}
        paymentMethods={paymentMethods}
        // items={items} // ! change name to priceList?
        isKeyRequired={isKeyRequired}
        isPasscodeRequired={isPasscodeRequired}
        // hasStandardParking={hasStandardParking}
        // hasAccessibleParking={hasAccessibleParking}
        numberOfReviews={numberOfReviews}
        createdAt={createdAt}
        updatedAt={updatedAt}
        openStatus={openStatus}
        pricePoint={pricePoint}
        onPress={onPress}
      />
      <BottomContent
        placeName={placeName}
        // placeName={name}
        // locationDescriptor={locationDescriptor}
        coordinatesInfo={coordinatesInfo}
        rating={rating}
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

export default NewListCard;
