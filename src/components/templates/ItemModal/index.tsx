import React, { useEffect, useState } from 'react';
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
  selectedItem: any;
  itemIndex: number;
  isVisible: boolean;
  onClose: () => void;
  onDone: ((itemIndex: number, item: ItemInput) => void) | ((item: ItemInput) => void);
}

const ItemModal = ({ selectedItem = {}, itemIndex, isVisible, onClose, onDone }: ItemModalProps) => {
  const [item, setItem] = useState<ItemInput>({
    name: '',
    price: 0,
    currencyCode: 'USD', // 'USD', 'KRW' // ! should bring this value from settings or sth
    imageUrls: [], // only one image
  });
  const [showNameErrorMessage, setShowNameErrorMessage] = useState(false);
  const [showPriceErrorMessage, setShowPriceErrorMessage] = useState(false);

  const isEditing = itemIndex !== -1;

  // console.log('ItemModal item:', JSON.stringify(item, null, 2));
  // console.log('ItemModal selectedItemIndex:', selectedItemIndex);

  useEffect(() => {
    if (Object.keys(selectedItem).length === 0) return;
    setItem(selectedItem);
  }, []);

  const isButtonDisabled = () => {
    // * if modifying old item, disable button if no info has changed
    // ! get rid of selectedItemIndex and just use Object.keys(selectedItem).length thing
    // if (selectedItemIndex !== null) {
    if (isEditing) {
      // console.log('selectedItem.NAME', selectedItem.name);
      // console.log('item.NAME:', item.name);
      // console.log('selectedItem.PRICE:', selectedItem.price);
      // console.log('item.PRICE:', item.price);
      return (
        selectedItem.name === item.name &&
        selectedItem.price === item.price &&
        selectedItem.imageUrls[0] === item.imageUrls[0]
      );
    }
    // * if adding a new item, disable button if name or price is left blank
    else {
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
        onChangeText={(text: string) =>
          setItem((prevItem) => {
            return { ...prevItem, name: text };
          })
        }
        // onBlur={onBlurNameField}
        // labelType={}
        // name={'name'}
      />

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          // borderColor: 'orange',
          // borderWidth: 5,
        }}
      >
        <View
          style={{
            flex: 1,
            // borderColor: 'orange',
            // borderWidth: 1,
          }}
        >
          <TextField
            labelText={'Price'}
            placeholder={'1.00'}
            value={item.price === 0 ? '' : item.price.toString()} // todo: autocapitalize first letter of each word
            currencySymbol={getCurrencySymbol(item.currencyCode)}
            isRequiredField
            showErrorMessage={showPriceErrorMessage}
            errorMessage={'Please include the price'}
            onChangeText={(text: string) =>
              setItem((prevItem) => {
                return { ...prevItem, price: text }; // ! change to number, up to two decimal places
              })
            }
            onBlur={() => {
              console.log('onBlur');
              setItem((prevItem) => {
                return { ...prevItem, price: prevItem.price };
                // return { ...prevItem, price: Number(prevItem.price) };
              });
            }}
            // onBlur={onBlurNameField}
            // labelType={}
            // name={'name'}
            keyboardType={'decimal-pad'}
          />
        </View>

        <View style={styles.photos_section_wrapper}>
          <Label text={'Photo'} wrapperStyle={{ marginBottom: 12 }} />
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
        // onPress={isButtonDisabled() ? onPressAddOrModifyDisabled : onPressAddOrModify} // ! delete
        onPress={isButtonDisabled() ? onPressAddOrModifyDisabled : onPressAddOrModify}
        textStyle={isButtonDisabled() && styles.done_button_text_disabled}
        buttonStyle={[styles.done_button, isButtonDisabled() && styles.done_button_disabled]}
      />
    </OverlayModal>
  );
};

const styles = StyleSheet.create({
  photos_section_wrapper: {
    flex: 1,
    // marginHorizontal: 16,
    // marginRight: 16,
    marginBottom: 24,
    // borderColor: 'purple',
    // borderWidth: 1,
  },
  // photos_section_label_wrapper: {},

  done_button: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  done_button_disabled: {
    backgroundColor: colors.GRAY_LINE_1,
  },
  done_button_text_disabled: {
    color: fontColors.LIGHT_GRAY,
  },
});

export default ItemModal;
