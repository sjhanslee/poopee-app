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
    <Pressable disabled={isViewOnly} onPress={onPress} style={styles.item_input_wrapper}>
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
            <Badge
              // text={getCurrencySymbol(currencyCode) + price.toString()}
              text={getCurrencySymbol(currencyCode) + price.toFixed(2)}
              // text={getCurrencySymbol(currencyCode) + price.toFixed(2) + (requiresTax ? ' + tax' : '')}
              isFloating
              wrapperStyle={styles.price_badge}
            />
          </ImageBackground>
        ) : (
          <Icon icon={'add'} />
        )}
      </View>

      {requiresTax && (
        <Text type={'label_small'} style={{ textAlign: 'center' }}>
          + tax
        </Text>
      )}

      {name.length > 0 && (
        <Text
          // numberOfLines={2}
          style={styles.name_text}
        >
          {name}
        </Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  item_input_wrapper: {
    width: 100,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  square_image_wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 100,
    // width: 100,
    backgroundColor: colors.GRAY_LINE_1,
    borderRadius: 15,
    // borderColor: 'red',
    // borderWidth: 1,
    overflow: 'hidden',
  },
  image_background: {
    height: '100%',
    width: '100%',
    // marginHorizontal: 8,
  },
  image: {
    // borderRadius: 10,
  },
  edit_icon: {
    // borderColor: 'red',
    // borderWidth: 1,
    // ...defaultStyles.shadow_dark,
  },
  edit_button: {
    padding: 4,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  edit_button_pressable: {
    position: 'absolute',
    top: 0,
    right: 0,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  price_badge: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    marginRight: 4, // * for the large, long numbers
  },
  name_text: {
    marginTop: 8,
    textAlign: 'center',
  },
});

export default ItemInput;
