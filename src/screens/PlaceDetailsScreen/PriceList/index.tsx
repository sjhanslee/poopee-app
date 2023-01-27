import React from 'react';
import { ImageBackground, ScrollView, StyleSheet, View } from 'react-native';
import { Badge, Label, Text } from '@components';
import { getCurrencySymbol } from '@utils';
import TempLoadingImage from '@images/gray_rectangle.png';

type PriceListProps = {
  labelText: string;
  items: any[];
};

const PriceList = ({ labelText, items }: PriceListProps) => {
  return (
    <View style={styles.price_list_wrapper}>
      <Label text={labelText} wrapperStyle={styles.label_wrapper} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontal_scrollable_items_content_wrapper}
        style={styles.horizontal_scrollable_items_wrapper}
      >
        {items?.map((item) => {
          const { name, price, currencyCode, imageUrls } = item;
          const imageUrl = imageUrls[0];

          return (
            <View key={name} style={styles.item_wrapper}>
              <ImageBackground
                source={{ uri: imageUrl }}
                defaultSource={TempLoadingImage}
                // source={imageUrl ? { uri: imageUrl } : TempItemImage}
                resizeMode={'cover'}
                imageStyle={styles.item_image}
                style={styles.item_image_wrapper}
              >
                <Badge
                  text={getCurrencySymbol(currencyCode) + price.toFixed(2)}
                  isFloating
                  wrapperStyle={styles.price_badge}
                />
              </ImageBackground>
              <Text numberOfLines={2} style={styles.item_name_text}>
                {name}
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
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
    // height: 100,
    width: 100,
    marginHorizontal: 8,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  item_image: {
    borderRadius: 10,
  },
  item_image_wrapper: {
    justifyContent: 'flex-end',
    height: 100,
    // width: 100,
    marginBottom: 8,
    padding: 8,
  },
  price_badge: {
    alignSelf: 'flex-start',
  },
  item_name_text: {
    textAlign: 'center',
    // borderColor: 'blue',
    // borderWidth: 1,
  },
});

export default PriceList;
