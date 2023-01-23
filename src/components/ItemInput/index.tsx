import React from 'react';
import { ImageBackground, Pressable, StyleSheet, View } from 'react-native';
import Badge from '../Badge';
import Icon from '../Icon';
import IconButton from '../IconButton';
import Text from '../Text';
import { getCurrencySymbol } from '@utils';
import { colors } from '@constants';

type ItemInputProps = {
  name?: string;
  price?: number;
  currencyCode?: 'USD' | 'KRW';
  imageUri?: string;
  onPress: any;
  onDelete?: any;
};

const ItemInput = ({ name, price, currencyCode, imageUri, onPress, onDelete }: ItemInputProps) => {
  // const onPress = () => {
  //   console.log('ItemInput onPress');
  // };
  return (
    <Pressable key={imageUri} onPress={onPress} style={styles.item_input_wrapper}>
      <View style={styles.square_image_wrapper}>
        {imageUri ? (
          <ImageBackground
            source={typeof imageUri === 'number' ? imageUri : { uri: imageUri }}
            resizeMode={'cover'}
            imageStyle={styles.image}
            style={styles.image_background}
          >
            <IconButton
              icon={'clear'}
              buttonType={'text'}
              onPress={onDelete}
              iconStyle={styles.edit_icon}
              buttonStyle={styles.edit_button}
            />
            <Badge
              text={getCurrencySymbol(currencyCode) + price.toString()}
              isFloating
              wrapperStyle={styles.price_badge}
            />
          </ImageBackground>
        ) : (
          <Icon icon={'add'} />
        )}
      </View>

      {name && (
        <Text numberOfLines={2} style={{ marginTop: 8, textAlign: 'center' }}>
          {name}
        </Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  item_input_wrapper: {
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  square_image_wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 100,
    width: 100,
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
    position: 'absolute',
    top: 0,
    right: 0,
    padding: 4,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  price_badge: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    marginRight: 4, // * for the large, long numbers
  },
});

export default ItemInput;
