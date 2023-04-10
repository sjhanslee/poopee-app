import React from 'react';
import { Alert, FlatList, Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Badge, Divider, Heading, Label } from '@atoms';
import { ItemInput } from '@molecules';
import { FloorItemList } from '@organisms';
import routes from '@routes';
import { colors, fontColors } from '@constants';
import { getPlaceFullName, getPricePoint } from '@utils';
import TempLoadingImage from '@images/gray_rectangle.png';
import TempNoImage from '@images/no_image.png';

// TODO: work on component

interface PlaceDetailsContentProps {
  // route: any;
  place: any;
  children?: JSX.Element | JSX.Element[];
}

const PlaceDetailsContent = ({ place, children }: PlaceDetailsContentProps) => {
  const navigation = useNavigation();
  // console.log('🅰️🅰️🅰️ PlaceDetailsContent:', JSON.stringify(place, null, 2));

  const tempPricePoint = getPricePoint(place.cheapestItem);

  const onPressImage = (imageUrl: string) => {
    if (!imageUrl) {
      return Alert.alert('No imageUrl');
    }
    navigation.navigate(routes.VIEW_IMAGE, { imageUrl });
  };

  return (
    <>
      <ScrollView
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        style={styles.vertical_scrollable_wrapper}
      >
        {/* <Heading text={'PlaceDetailsContent'} /> */}
        <View style={styles.top_images_wrapper}>
          {place.restroomImages.length > 0 ? (
            <FlatList
              data={[{ gender: '', type: '', floorCode: '', url: place.mainImageUrl }, ...place.restroomImages]} // imageCategory: 'exterior'
              renderItem={({ item }) => (
                <Pressable onPress={() => onPressImage(item.url)}>
                  <Image
                    source={item.url ? { uri: item.url } : TempNoImage}
                    defaultSource={TempLoadingImage}
                    resizeMode={'cover'}
                    style={styles.top_image}
                  />
                </Pressable>
              )}
              ItemSeparatorComponent={() => <Divider isTransparent isVertical thicknessLevel={'thin'} />}
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.horizontal_scrollable_top_images_wrapper}
            />
          ) : (
            <Pressable disabled={!place.mainImageUrl} onPress={() => onPressImage(place.mainImageUrl)}>
              <Image
                source={place.mainImageUrl ? { uri: place.mainImageUrl } : TempNoImage}
                defaultSource={TempLoadingImage}
                resizeMode={'cover'}
                style={styles.full_width_image}
              />
            </Pressable>
          )}
        </View>

        <View style={styles.main_info_wrapper}>
          <Heading text={getPlaceFullName(place.name, place.areaName)} style={styles.title_text} />
          <View style={styles.badges_wrapper}>
            <Badge text={tempPricePoint} isFloating wrapperStyle={styles.badge} />
            <Badge
              text={place.specificCategory || `${place.generalCategory} (specific category missing)`}
              isFloating
              wrapperStyle={styles.badge}
            />
            {place.locationCount > 1 && <Badge text={`${place.locationCount} locations`} isFloating />}
          </View>

          {/* <OpeningHours openStatus={openStatus} openingHours={openingHours} /> */}

          {/* <View style={styles.tip_section_wrapper}>
        <Icon icon={'megaphone'} iconStyle={styles.icon_left} />
        <Text style={styles.tip_text}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus aperiam distinctio possimus dignissimos
          repudiandae! Aspernatur itaque,
        </Text>
      </View> */}

          {/* <GendersAndFeatures restroomFeatures={restroomFeatures} /> */}
        </View>

        <Divider style={styles.line_divider} />

        <FloorItemList
          placeId={place._id}
          floors={place.floors}
          // notes={notes}
        />

        <Divider style={styles.line_divider} />

        <View style={styles.price_list_wrapper}>
          <Label text={'Price List'} wrapperStyle={styles.label_wrapper} />
          <ScrollView
            // todo: create ItemInputList organism
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontal_scrollable_items_content_wrapper}
            style={styles.horizontal_scrollable_items_wrapper}
          >
            {place.items?.map((item, index) => {
              const { name, price, currencyCode, imageUrls } = item;
              const imageUrl = imageUrls[0];
              return (
                <View key={index} style={styles.item_wrapper}>
                  <ItemInput name={name} price={price} currencyCode={currencyCode} imageUrl={imageUrl} isViewOnly />
                </View>
              );
            })}
          </ScrollView>
        </View>
      </ScrollView>

      {children}
    </>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {
    backgroundColor: colors.BACKGROUND,
    // backgroundColor: colors.WHITE,
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  vertical_scrollable_content_wrapper: {
    paddingBottom: 160, // ! don't remember why I added this
    // borderColor: 'red',
    // borderWidth: 5,
  },
  top_images_wrapper: {
    // borderColor: 'red',
    // borderWidth: 1,
  },
  horizontal_scrollable_top_images_wrapper: {
    //
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  top_image: {
    width: 300,
    height: 200,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  full_width_image: {
    width: '100%',
    height: 200,
    // borderColor: 'purple',
    // borderWidth: 1,
  },

  // * MAIN INFO
  main_info_wrapper: {
    paddingTop: 24,
    paddingHorizontal: 16,
    // borderColor: 'green',
    // borderWidth: 5,
  },
  title_text: {
    marginBottom: 16,
    color: fontColors.DARK_GRAY,
  },
  badges_wrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
    // borderColor: 'blue',not
    // borderWidth: 1,
  },
  badge: {
    marginRight: 8,
  },
  icon_left: {
    marginRight: 16,
  },
  tip_section_wrapper: {
    flexDirection: 'row',
    marginBottom: 24, // 16
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  tip_text: {
    flex: 1,
    lineHeight: 21,
    borderColor: 'red',
    borderWidth: 1,
  },

  // * PRICE LIST
  price_list_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
  },
  label_wrapper: {
    marginLeft: 16,
    // borderColor: 'orange',
    // borderWidth: 5,
  },
  horizontal_scrollable_items_content_wrapper: {
    paddingHorizontal: 8,
    // borderColor: 'yellow',
    // borderWidth: 5,
  },
  horizontal_scrollable_items_wrapper: {
    paddingTop: 12,
    // borderColor: 'green',
    // borderWidth: 5,
  },
  item_wrapper: {
    marginHorizontal: 8,
    // borderColor: 'blue',
    // borderWidth: 1,
  },

  line_divider: {
    height: 1,
    marginHorizontal: 16,
    marginVertical: 24,
  },
});

export default PlaceDetailsContent;
