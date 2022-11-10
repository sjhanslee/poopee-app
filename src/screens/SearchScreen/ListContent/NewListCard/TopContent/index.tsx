import React from 'react';
import { FlatList, Image, Pressable, StyleSheet, View } from 'react-native';
import { Badge, Divider, IconButton } from '@components';
import { colors, defaultStyles, fontColors } from '@constants';

// todo (stretch): zoom in first & last images when bouncing
// todo: make currentTime a global variable
// todo: liking/favoriting feature
// todo: find out a way to enable scrolling and pressing for TopContent FlatList without passing 'onPress' prop

interface TopContentProps {
  generalCategory: any;
  specificCategory: any;
  mainImageUrl: string;
  // restroomFacilities: any[];
  restroomFacilityImages: any[];
  restroomLocationCount: any;
  // isOpen: boolean;
  // isTemporarilyClosed: boolean;
  // openingHours: any;
  // isFree: boolean;
  // cheapestItemInfo: any;
  paymentMethods: string[];
  // items: any;
  isKeyRequired: boolean;
  isPasscodeRequired: boolean;
  // hasStandardParking: boolean;
  // hasAccessibleParking: boolean;
  numberOfReviews: any;
  createdAt: any;
  updatedAt: any;
  openStatus: 'opens_soon' | 'open' | 'closes_soon' | 'closed' | 'temporarily_closed' | 'permanently_closed';
  pricePoint: string;
  onPress: (basicPlaceInfo: any) => void;
}

const TopContent = ({
  generalCategory, // * might use
  specificCategory,
  mainImageUrl,
  // restroomFacilities,
  restroomFacilityImages,
  restroomLocationCount, // * might use
  // isOpen,
  // isTemporarilyClosed,
  // openingHours,
  // isFree,
  // cheapestItemInfo,
  paymentMethods, // * might use
  // items,
  isKeyRequired,
  isPasscodeRequired, // * might use
  // hasStandardParking,
  // hasAccessibleParking,
  numberOfReviews, // * might use
  createdAt, // * might use
  updatedAt, // * might use
  openStatus,
  pricePoint,
  onPress,
}: TopContentProps) => {
  // console.log('⭐️ TopContent ⭐️ openStatus: ⭐️', openStatus);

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
          <Pressable
            onStartShouldSetResponder={() => {
              return true;
            }}
            onPress={onPress}
          >
            <Image source={{ uri: item.url }} resizeMode={'cover'} style={styles.image} />
          </Pressable>
        )}
        ItemSeparatorComponent={() => (
          <Pressable
            onStartShouldSetResponder={() => {
              return true;
            }}
            onPress={onPress}
          >
            <Divider isTransparent isVertical thicknessLevel={'thin'} />
          </Pressable>
        )}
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
