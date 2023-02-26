import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, ImageInput, Label } from '@atoms';
import { TextField } from '@molecules';
import { OverlayModal } from '@organisms';
import { getCurrencySymbol } from '@utils';
import { colors, defaultStyles, fontColors } from '@constants';

// todo: refactor
// todo: error handle situation where user modifies price to ''

type Item = {
  name: string;
  price: number;
  currencyCode: 'USD' | 'KRW' | '';
  imageUrls: string[];
};

type ItemModalProps = {
  selectedItem: any;
  selectedItemIndex: number; // ! get rid of selectedItemIndex ? (double check)
  setPlace: any;
  isVisible: boolean;
  onClose: () => void;
};

const ItemModal = ({ selectedItem = {}, selectedItemIndex, setPlace, isVisible, onClose }: ItemModalProps) => {
  const [item, setItem] = useState<Item>({
    name: '',
    price: 0,
    currencyCode: 'USD', // 'USD', 'KRW' // ! should bring this value from settings or sth
    imageUrls: [], // only one image
  });
  const [showNameErrorMessage, setShowNameErrorMessage] = useState(false);
  const [showPriceErrorMessage, setShowPriceErrorMessage] = useState(false);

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
    if (selectedItemIndex !== -1) {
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

  const addImage = (imageUrl: string) => {
    setItem((prevInfo) => {
      return { ...prevInfo, imageUrls: [imageUrl] };
    });
  };

  const deleteImage = () => {
    setItem((prevInfo) => {
      return { ...prevInfo, imageUrls: [] };
    });
  };

  const replaceImage = (prevImageUrl: string, newImageUrl: any) => {
    setItem((prevInfo) => {
      return { ...prevInfo, imageUrls: [newImageUrl] };
    });
  };

  // todo: add logic checking if string converted to number form works fine (ex. '34ffj' -> NaN, '34' -> 34)
  const onPressAddOrModify = () => {
    setPlace((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const updatedItems = [...prevInfo.items];
      const isEditingItem = selectedItemIndex !== -1;
      // isEditingItem ? (updatedItems[selectedItemIndex] = item) : updatedItems.push(item);
      isEditingItem
        ? (updatedItems[selectedItemIndex] = { ...item, price: Number(item.price) })
        : updatedItems.push({ ...item, price: Number(item.price) });
      updatedInfo.items = updatedItems;
      return updatedInfo;
    });

    onClose();

    setItem({
      name: '',
      price: 0,
      currencyCode: 'USD', // ! should bring this value from settings or sth
      imageUrls: [],
    });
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
            onAddImages={addImage}
            onDeleteImage={deleteImage}
            onReplaceImage={replaceImage}
          />
        </View>
      </View>

      <Button
        text={selectedItemIndex === -1 ? 'Add' : 'Modify'}
        buttonShapeType={'rounded_corners'}
        isFloating={!isButtonDisabled()}
        isDisabled={isButtonDisabled()}
        showErrorMessageOnPress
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
