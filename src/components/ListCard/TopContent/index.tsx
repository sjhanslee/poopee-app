import React, { useEffect, useState } from 'react';
import { FlatList, Image, ImageBackground, Pressable, StyleSheet, View } from 'react-native';
import { Badge, Divider, IconButton, Text } from '@components';
import { colors, defaultStyles, fontColors } from '@constants';
import { getPricePoint } from '@utils';
import TempLoadingImage from '@images/gray_rectangle.png';

// todo (stretch): zoom in first & last images when bouncing
// todo: make currentTime a global variable
// todo: liking/favoriting feature
// todo: find out a way to enable scrolling and pressing for TopContent FlatList without passing 'onPress' prop

// todo: uncomment openStatus and pricePoint-related code when ready (after MVP?)
// todo: uncomment heart icon button-related code when ready (after MVP)

interface TopContentProps {
  generalCategory: any;
  specificCategory: any;
  mainImageUrl: string;
  restroomImages: any[];
  locationCount: any;
  // openingHours: any;
  cheapestItem: { price: number; currencyCode: any };
  // paymentMethods: string[];
  // isKeyRequired: boolean;
  // isPasscodeRequired: boolean;
  // reviewCount: any;
  createdAt: any;
  updatedAt: any;
  // openStatus: 'opens_soon' | 'open' | 'closes_soon' | 'closed' | 'temporarily_closed' | 'permanently_closed';
  // pricePoint: string;
  onPress: (basicPlaceInfo: any) => void;
}

const TopContent = ({
  generalCategory, // * might use
  specificCategory,
  mainImageUrl,
  restroomImages,
  locationCount, // * might use
  // openingHours,
  cheapestItem,
  // paymentMethods, // * might use
  // isKeyRequired,
  // isPasscodeRequired, // * might use
  // reviewCount, // * might use
  createdAt, // * might use
  updatedAt, // * might use
  // openStatus,
  // pricePoint,
  onPress,
}: TopContentProps) => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    const mainImage = { gender: '', floorCode: '', url: mainImageUrl };
    const cardImages = [mainImage, ...restroomImages];
    console.log('cardImages:', JSON.stringify(cardImages, null, 2));
    console.log(createdAt, updatedAt);
    setImages(cardImages);
  }, []);

  // * temp function until resources -> strings is used
  // const renderOpenStatusText = () => {
  //   switch (openStatus) {
  //     case 'open':
  //       return 'Open';
  //     case 'opens_soon':
  //       return 'Opens soon';
  //     case 'closed':
  //       return 'Closed';
  //     case 'closes_soon':
  //       return 'Closes soon';
  //     case 'temporarily_closed':
  //       return 'Temporarily closed';
  //     default: // do nothing
  //       break;
  //   }
  // };

  return (
    <View style={styles.top_content_wrapper}>
      {images.length === 1 ? (
        <Image
          source={{ uri: images[0].url }}
          defaultSource={TempLoadingImage}
          resizeMode={'cover'}
          style={styles.single_image}
        />
      ) : (
        <FlatList
          data={images}
          renderItem={({ item }) => {
            const { gender, floorCode, url } = item;
            return (
              <Pressable
                onStartShouldSetResponder={() => true}
                onPress={onPress}
                // style={{ borderColor: 'yellow', borderWidth: 5 }}
              >
                <ImageBackground
                  source={{ uri: url }}
                  defaultSource={TempLoadingImage}
                  resizeMode={'cover'}
                  imageStyle={styles.image}
                  style={styles.image_wrapper}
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
            <Pressable
              onStartShouldSetResponder={() => true}
              onPress={onPress}
              // style={{ borderColor: 'black', borderWidth: 5 }}
            >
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

      <View pointerEvents={'none'} style={styles.floating_badges_wrapper}>
        {/* <Badge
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
        /> */}
        {/* <Badge text={pricePoint} isBoldText isFloating wrapperStyle={styles.floating_badge} /> */}
        <Badge text={getPricePoint(cheapestItem)} isBoldText isFloating wrapperStyle={styles.floating_badge} />
        {/* <Badge text={'Newly added'} isFloating wrapperStyle={styles.floating_badge} /> */}
        <Badge text={specificCategory} isFloating wrapperStyle={styles.floating_badge} />
        {locationCount > 1 && (
          <Badge text={`${locationCount} locations`} isFloating wrapperStyle={styles.floating_badge} />
        )}
        {/* {isKeyRequired && <Badge text={'🔑'} isFloating textStyle={{ fontSize: 13 }} />} */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  top_content_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
  },
  single_image: {
    height: 200,
    // borderColor: 'yellow',
    // borderWidth: 5,
  },
  horizontal_scrollable_images_wrapper: {
    // borderColor: 'orange',
    // borderWidth: 5,
  },
  image_wrapper: {
    width: 300,
    height: 200,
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
});

export default TopContent;
