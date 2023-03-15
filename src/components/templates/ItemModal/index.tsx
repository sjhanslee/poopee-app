import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, ImageInput, Label } from '@atoms';
import { TextField } from '@molecules';
import { OverlayModal } from '@organisms';
import { ItemInput } from '@types';
import { colors, fontColors } from '@constants';
import { getCurrencySymbol } from '@utils';

// todo: refactor
// todo: fix typescript error for onDone (can take either one or two params)
// todo: error handle situation where user modifies price to ''

interface ItemModalProps {
  initialItem: ItemInput | undefined;
  itemIndex: number;
  isVisible: boolean;
  onClose: () => void;
  onDone: ((itemIndex: number, item: ItemInput) => void) | ((item: ItemInput) => void);
}

const ItemModal = ({
  initialItem = {
    name: '',
    price: 0,
    currencyCode: 'USD', // 'USD', 'KRW' // ! should bring this value from settings or sth
    imageUrls: [], // only one image
  },
  itemIndex,
  isVisible,
  onClose,
  onDone,
}: ItemModalProps) => {
  const [item, setItem] = useState<ItemInput>(initialItem);
  const [showNameErrorMessage, setShowNameErrorMessage] = useState<boolean>(false);
  const [showPriceErrorMessage, setShowPriceErrorMessage] = useState<boolean>(false);

  const isEditing = itemIndex !== -1;

  // console.log('1️⃣ ItemModal INIT_ITEM:', JSON.stringify(initialItem, null, 2));
  // console.log('2️⃣ ItemModal ITEM:', JSON.stringify(item, null, 2));
  // console.log('ItemModal itemIndex:', itemIndex);

  const isButtonDisabled = () => {
    if (isEditing) {
      // * if modifying old item, disable button if no info has changed
      // console.log('initialItem.NAME', initialItem.name);
      // console.log('item.NAME:', item.name);
      // console.log('initialItem.PRICE:', initialItem.price);
      // console.log('item.PRICE:', item.price);
      return (
        (initialItem.name === item.name || !item.name) &&
        (initialItem.price === item.price || !item.price || isNaN(item.price)) &&
        initialItem.imageUrls[0] === item.imageUrls[0]
      );
    } else {
      // * if adding a new item, disable button if name or price is left blank
      return !item.name || !item.price || isNaN(item.price);
    }
  };

  // * single image
  const onAddImages = (imageUrls: string[]) => {
    setItem((prevInfo) => {
      return { ...prevInfo, imageUrls };
    });
  };

  const onDeleteImage = () => {
    setItem((prevInfo) => {
      return { ...prevInfo, imageUrls: [] };
    });
  };

  const onReplaceImage = (prevImageUrl: string, newImageUrl: string) => {
    setItem((prevInfo) => {
      return { ...prevInfo, imageUrls: [newImageUrl] };
    });
  };

  const onPressAddOrModify = () => {
    console.log('onPressAddOrModify isEditing:', isEditing);
    if (isEditing) {
      onDone(itemIndex, item);
    } else {
      onDone(item);
    }
    onClose(); // * close ItemModal
  };

  const onPressAddOrModifyDisabled = () => {
    console.log('onPressAddOrModifyDisabled:');
    !item.name && setShowNameErrorMessage(true);
    (!item.price || isNaN(item.price)) && setShowPriceErrorMessage(true);
  };

  return (
    <OverlayModal title={'Good/Service Info'} isVisible={isVisible} onClose={onClose}>
      <TextField
        labelText={'Good/Service name'}
        placeholder={'Hot dog'}
        value={item.name} // todo: autocapitalize first letter of each word
        isRequiredField
        showErrorMessage={showNameErrorMessage}
        errorMessage={'Please write the name of the good or service'}
        onChangeText={(text: string) => setItem((prevItem) => ({ ...prevItem, name: text }))}
        // onBlur={onBlurNameField}
        // labelType={}
        // name={'name'}
      />

      <View style={styles.price_and_photos_sections_wrapper}>
        <View style={styles.price_section_wrapper}>
          <TextField
            labelText={'Price'}
            placeholder={'1.00'}
            value={item.price === 0 ? '' : item.price.toString()} // todo: autocapitalize first letter of each word
            currencySymbol={getCurrencySymbol(item.currencyCode)}
            isRequiredField
            showErrorMessage={showPriceErrorMessage}
            errorMessage={'Please include the price'}
            onChangeText={(text: string) => setItem((prevItem) => ({ ...prevItem, price: text }))} // ! change to number, up to two decimal places
            onBlur={() => {
              console.log('onBlur');
              setItem((prevItem) => ({ ...prevItem, price: prevItem.price }));
              // setItem((prevItem) => ({ ...prevItem, price: Number(prevItem.price) }));
            }}
            // onBlur={onBlurNameField}
            // labelType={}
            // name={'name'}
            keyboardType={'decimal-pad'}
          />
        </View>

        <View style={styles.photos_section_wrapper}>
          <Label text={'Photo'} wrapperStyle={styles.photos_section_label_wrapper} />
          <ImageInput
            imageUrl={item.imageUrls[0]}
            onAddImages={onAddImages}
            onDeleteImage={onDeleteImage}
            onReplaceImage={onReplaceImage}
          />
        </View>
      </View>

      <Button
        text={isEditing ? 'Modify' : 'Add'}
        buttonShapeType={'rounded_corners'}
        isFloating={!isButtonDisabled()}
        isDisabled={isButtonDisabled()}
        showErrorMessageOnPress
        onPress={isButtonDisabled() ? onPressAddOrModifyDisabled : onPressAddOrModify}
        buttonStyle={styles.done_button}
      />
    </OverlayModal>
  );
};

const styles = StyleSheet.create({
  price_and_photos_sections_wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // borderColor: 'orange',
    // borderWidth: 5,
  },
  price_section_wrapper: {
    flex: 1,
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  photos_section_wrapper: {
    flex: 1,
    // marginHorizontal: 16,
    // marginRight: 16,
    marginBottom: 24,
    // borderColor: 'purple',
    // borderWidth: 1,
  },
  photos_section_label_wrapper: {
    marginBottom: 12,
  },

  done_button: {
    marginHorizontal: 16,
    marginBottom: 16, // 24
  },
});

export default ItemModal;
