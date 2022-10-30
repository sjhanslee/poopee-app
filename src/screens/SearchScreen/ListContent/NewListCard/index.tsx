import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import TopContent from './TopContent';
import BottomContent from './BottomContent';
import { colors, defaultStyles, isIos } from '@constants';

// todo: change TouchableWithoutFeedback to Pressable

const NewListCard = ({ placeInfo, onPress }) => {
  const {
    id,
    title,
    subtitle,
    generalCategory,
    specificCategory,
    coordinatesInfo,
    mainImageUrl,
    restroomFacilities,
    restroomFacilityImages,
    restroomFeatures,
    restroomLocationCount,
    isOpen,
    isTemporarilyClosed,
    openingHours,
    isFree,
    cheapestItemInfo,
    pricePoint, // * newly added
    paymentMethods,
    items,
    isKeyRequired,
    isPasscodeRequired,
    hasStandardParking,
    hasAccessibleParking,
    rating,
    numberOfReviews,
    createdAt,
    updatedAt,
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
        restroomFacilities={restroomFacilities}
        restroomFacilityImages={restroomFacilityImages}
        restroomLocationCount={restroomLocationCount}
        isOpen={isOpen}
        isTemporarilyClosed={isTemporarilyClosed}
        openingHours={openingHours}
        isFree={isFree}
        cheapestItemInfo={cheapestItemInfo}
        pricePoint={pricePoint}
        paymentMethods={paymentMethods}
        items={items} // ! change name to priceList?
        isKeyRequired={isKeyRequired}
        isPasscodeRequired={isPasscodeRequired}
        hasStandardParking={hasStandardParking}
        hasAccessibleParking={hasAccessibleParking}
        numberOfReviews={numberOfReviews}
        createdAt={createdAt}
        updatedAt={updatedAt}
      />
      <BottomContent
        title={title}
        subtitle={subtitle}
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
