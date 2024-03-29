import React from 'react';
import { Alert, ImageBackground, Pressable, StyleSheet, View } from 'react-native';
import { Badge, Icon, IconButton, Text } from '@atoms';
import { CurrencyCode } from '@types';
import { getCurrencySymbol } from '@utils';
import { colors } from '@constants';
import TempLoadingImage from '@images/rectangle_gray.png';
import TempNoImage from '@images/poopee_logo.png';
// import TempNoImage from '@images/no_image.png';

interface ItemInputProps {
  name?: string;
  price?: number;
  currencyCode?: CurrencyCode;
  requiresTax?: boolean;
  imageUrl?: string | undefined;
  isViewOnly?: boolean;
  onPress?: any;
  onDelete?: any;
}

const ItemInput = ({
  name = '',
  price = 0,
  currencyCode = 'USD',
  requiresTax = false,
  imageUrl,
  isViewOnly = false,
  onPress,
  onDelete,
}: ItemInputProps) => {
  const isAddedItem = name.length > 0 && price > 0;

  const onPressDelete = () => {
    Alert.alert('Delete', 'Are you sure you want to delete this item?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', onPress: onDelete },
    ]);
  };

  return (
    <Pressable
      disabled={isViewOnly && !imageUrl}
      onPress={onPress}
      style={({ pressed }) => [
        styles.item_input_wrapper,
        {
          flexDirection: isViewOnly ? 'row' : 'column',
          width: isViewOnly ? '100%' : 100,
          paddingHorizontal: isViewOnly ? 16 : 0,
          paddingVertical: isViewOnly ? 8 : 0,
          // opacity: isViewOnly && pressed ? 0.7 : 1,
          backgroundColor: isViewOnly && pressed ? colors.LIGHTEST_GRAY : null,
        },
      ]}
    >
      <View style={styles.square_image_wrapper}>
        {isAddedItem ? (
          <ImageBackground
            source={imageUrl ? { uri: imageUrl } : TempNoImage}
            defaultSource={TempLoadingImage}
            resizeMode={'cover'}
            imageStyle={styles.image}
            style={styles.image_background}
          >
            {!isViewOnly && (
              <IconButton
                icon={'clear'}
                buttonType={'text'}
                hitSlop={{ top: 0, right: 0, bottom: 10, left: 10 }}
                onPress={onPressDelete}
                iconStyle={styles.edit_icon}
                buttonStyle={styles.edit_button}
                pressableStyle={styles.edit_button_pressable}
              />
            )}
            {!isViewOnly && (
              <Badge
                text={getCurrencySymbol(currencyCode) + price.toFixed(2)}
                isFloating
                wrapperStyle={styles.price_badge}
              />
            )}
          </ImageBackground>
        ) : (
          <Icon icon={'add'} iconStyle={styles.add_icon} />
        )}
      </View>

      {isViewOnly ? (
        <View style={styles.view_only_text_content_wrapper}>
          {name.length > 0 && (
            <Text numberOfLines={5} style={styles.name_text}>
              {name}
            </Text>
          )}
          <View style={styles.view_only_price_content_wrapper}>
            <Text type={'label_small'} style={styles.view_only_price}>
              {getCurrencySymbol(currencyCode) + price.toFixed(2)}
            </Text>
            {requiresTax && <Text style={styles.tax_text}>+ tax</Text>}
          </View>
        </View>
      ) : (
        <>
          {requiresTax && (
            <Text type={'label_small'} style={styles.tax_text}>
              + tax
            </Text>
          )}

          {name.length > 0 && (
            <Text numberOfLines={5} style={[styles.name_text, { marginTop: 8 }]}>
              {name}
            </Text>
          )}
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  item_input_wrapper: {},
  square_image_wrapper: {
    justifyContent: 'center',
    height: 100,
    width: 100,
    backgroundColor: colors.LIGHTEST_GRAY,
    borderRadius: 15,
    overflow: 'hidden',
  },
  image_background: {
    height: '100%',
    width: '100%',
  },
  image: {
    // height: '100%',
    // width: '100%',
    // borderRadius: 10,
  },
  add_icon: {
    alignSelf: 'center',
  },
  edit_icon: {},
  edit_button: {
    padding: 4,
  },
  edit_button_pressable: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
  price_badge: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    marginRight: 4, // * for the large, long numbers
  },

  view_only_text_content_wrapper: {
    flex: 1,
    alignItems: 'flex-start',
    marginLeft: 8,
    marginVertical: 8,
  },
  view_only_price_content_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  view_only_price: {
    marginRight: 8,
  },

  name_text: {
    textAlign: 'center',
  },
  tax_text: {
    textAlign: 'center',
  },
});

export default ItemInput;
