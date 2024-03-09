import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, ImageInput, Label, Text } from '@atoms';
import { TextField } from '@molecules';
import { OverlayModal } from '@organisms';
import { CurrencyCode, ItemInput } from '@types';
import { getCurrencySymbol } from '@utils';
import { useTranslation } from '@hooks';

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
  const { t } = useTranslation();

  const [item, setItem] = useState<ItemInput>(initialItem);
  const [showNameErrorMessage, setShowNameErrorMessage] = useState<boolean>(false);
  const [showPriceErrorMessage, setShowPriceErrorMessage] = useState<boolean>(false);
  // const [showPhotoErrorMessage, setShowPhotoErrorMessage] = useState<boolean>(false);

  const isEditing: boolean = itemIndex !== -1;

  // console.log('1️⃣ ItemModal INIT_ITEM:', JSON.stringify(initialItem, null, 2));
  // console.log('2️⃣ ItemModal ITEM:', JSON.stringify(item, null, 2));
  // console.log('ItemModal itemIndex:', itemIndex);

  const isButtonDisabled = () => {
    const isMissingRequiredInfo: boolean = !item.name || !item.price || isNaN(item.price); //  || !item.imageUrls[0];
    if (isEditing) {
      // * if modifying old item, disable button if no info has changed or is missing required info
      const isSameName: boolean = initialItem.name === item.name;
      const isSamePrice: boolean = initialItem.price === item.price;
      const isSameCurrency: boolean = initialItem.currencyCode === item.currencyCode;
      const isSameImage: boolean = initialItem.imageUrls[0] === item.imageUrls[0];
      const isSameInfo: boolean = isSameName && isSamePrice && isSameCurrency && isSameImage; // && initialItem.imageUrls[0] === item.imageUrls[0];
      return isSameInfo || isMissingRequiredInfo;
    } else {
      // * if adding a new item, disable button if name, price, or imageUrl is left blank
      return isMissingRequiredInfo;
    }
  };

  const onPressCurrencyButton = (currencyCode: CurrencyCode) => {
    if (currencyCode === item.currencyCode) return; // * if already the selected currencyCode, return
    setItem((prevInfo) => {
      return { ...prevInfo, currencyCode };
    });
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
    // console.log('onPressAddOrModify isEditing:', isEditing);
    if (isEditing) {
      onDone(itemIndex, item);
    } else {
      onDone(item);
    }
    onClose(); // * close ItemModal
  };

  const onPressAddOrModifyDisabled = () => {
    // console.log('onPressAddOrModifyDisabled:');
    !item.name && setShowNameErrorMessage(true);
    (!item.price || isNaN(item.price)) && setShowPriceErrorMessage(true);
    // !item.imageUrls[0] && setShowPhotoErrorMessage(true);
  };

  return (
    <OverlayModal title={t('item_modal.modal_title')} isVisible={isVisible} onClose={onClose}>
      <TextField
        labelText={t('item_modal.name_label')}
        placeholder={t('item_modal.name_placeholder')}
        value={item.name} // todo: autocapitalize first letter of each word
        isRequiredField
        showErrorMessage={showNameErrorMessage}
        errorMessage={t('item_modal.name_error_message')}
        onChangeText={(text: string) => setItem((prevItem) => ({ ...prevItem, name: text }))}
        // onBlur={onBlurNameField}
        // labelType={}
        // name={'name'}
        autoCapitalize={'words'}
        autoFocus={item.name.length === 0}
      />

      <Label text={t('item_modal.currency')} wrapperStyle={styles.currency_section_label} />
      <ScrollView
        horizontal
        scrollEnabled={false}
        contentContainerStyle={styles.horizontal_scrollable_currency_buttons_content_wrapper}
        style={styles.horizontal_scrollable_currency_buttons_wrapper}
      >
        <Button
          text={t('currencies.USD')}
          buttonType={item.currencyCode === 'USD' ? 'contained' : 'outlined'}
          theme={item.currencyCode === 'USD' ? 'secondary' : 'light_gray'}
          onPress={() => onPressCurrencyButton('USD')}
          buttonStyle={styles.currency_button}
        />
        {/* <Button
          text={t('currencies.KRW')}
          buttonType={item.currencyCode === 'KRW' ? 'contained' : 'outlined'}
          theme={item.currencyCode === 'KRW' ? 'secondary' : 'light_gray'}
          onPress={() => onPressCurrencyButton('KRW')}
          buttonStyle={styles.currency_button}
        /> */}
        <Button
          text={t('currencies.CAD')}
          buttonType={item.currencyCode === 'CAD' ? 'contained' : 'outlined'}
          theme={item.currencyCode === 'CAD' ? 'secondary' : 'light_gray'}
          onPress={() => onPressCurrencyButton('CAD')}
          buttonStyle={styles.currency_button}
        />
      </ScrollView>

      <View style={styles.price_and_photo_sections_wrapper}>
        <View style={styles.price_section_wrapper}>
          <TextField
            labelText={t('item_modal.price')}
            placeholder={t(`item_modal.price_placeholder_${item.currencyCode}`)}
            value={item.price === 0 ? '' : item.price.toString()} // todo: autocapitalize first letter of each word
            currencySymbol={getCurrencySymbol(item.currencyCode)}
            isRequiredField
            showErrorMessage={showPriceErrorMessage}
            errorMessage={t('item_modal.price_error_message')}
            onChangeText={(text: string) => setItem((prevItem) => ({ ...prevItem, price: text }))} // ! change to number, up to two decimal places
            onBlur={() => {
              // console.log('onBlur');
              setItem((prevItem) => ({ ...prevItem, price: prevItem.price }));
              // setItem((prevItem) => ({ ...prevItem, price: Number(prevItem.price) }));
            }}
            // onBlur={onBlurNameField}
            // labelType={}
            // name={'name'}
            keyboardType={'decimal-pad'}
          />
        </View>

        <View style={styles.photo_section_wrapper}>
          <Label
            text={t('item_modal.photo')}
            // isRequiredField
            // isRedText={showPhotoErrorMessage && !item.imageUrls[0]}
            wrapperStyle={styles.photo_section_label_wrapper}
          />
          {/* {showPhotoErrorMessage && !item.imageUrls[0] && (
            <Text style={styles.error_message}>{'You must add at least one main photo'}</Text>
          )} */}
          <View style={styles.image_input}>
            <ImageInput
              imageUrl={item.imageUrls[0]}
              onAddImages={onAddImages}
              onDeleteImage={onDeleteImage}
              onReplaceImage={onReplaceImage}
            />
          </View>
        </View>
      </View>

      <Button
        text={isEditing ? t('common.modify') : t('common.add')}
        buttonShapeType={'rounded_corners'}
        // isFloating={!isButtonDisabled()} // ! delete
        isDisabled={isButtonDisabled()}
        showErrorMessageOnPress
        onPress={isButtonDisabled() ? onPressAddOrModifyDisabled : onPressAddOrModify}
        buttonStyle={styles.done_button}
      />
    </OverlayModal>
  );
};

const styles = StyleSheet.create({
  currency_section_label: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  horizontal_scrollable_currency_buttons_content_wrapper: {
    paddingHorizontal: 8,
  },
  horizontal_scrollable_currency_buttons_wrapper: {
    marginBottom: 24,
  },
  currency_button: {
    marginHorizontal: 8,
  },

  price_and_photo_sections_wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // borderColor: 'orange',
    // borderWidth: 5,
  },
  price_section_wrapper: {
    flex: 1,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  photo_section_wrapper: {
    flex: 1,
    // alignItems: 'center',
    // marginHorizontal: 16,
    // marginRight: 16,
    marginBottom: 24,
    // borderColor: 'purple',
    // borderWidth: 1,
  },
  photo_section_label_wrapper: {
    // marginBottom: 12,
    // borderColor: 'red',
    // borderWidth: 5,
  },
  // error_message: {
  //   marginTop: 4,
  //   marginRight: 16,
  //   color: fontColors.RED,
  // },
  image_input: {
    marginTop: 12,
  },

  done_button: {
    marginHorizontal: 16,
    marginBottom: 16, // 24
  },
});

export default ItemModal;
