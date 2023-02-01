import React, { useRef, useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { Label, Text } from '@atoms';
import { BottomButton, ItemInput } from '@molecules';
// import ItemModal from './ItemModal';
import ItemModal from '../../../SearchScreen/FormModal/PlaceForm/PlaceAdditionalInfo/ItemModal'; // todo: fix import route
import { BOTTOM_INSET } from '@constants';
import TempDefaultItemImage from '@images/poopee_button.png';

// todo: fix images/imageUrls error

type AdditionalInfoProps = {
  items: any;
  setPlace: any;
  onPressSubmit: () => void;
};

const AdditionalInfo = ({ items, setPlace, onPressSubmit }: AdditionalInfoProps) => {
  console.log('AdditionalInfo items:', JSON.stringify(items, null, 2));
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);
  const [showItemModal, setShowItemModal] = useState(false);

  // console.log('AdditionalInfo items:', JSON.stringify(items, null, 2));
  const itemsScrollViewRef = useRef(null);

  const toggleItemModalVisibility = () => {
    setShowItemModal((prevState) => !prevState);
  };

  const scrollToEnd = () => {
    itemsScrollViewRef?.current?.scrollToEnd();
  };

  const deleteItem = (itemIndex: number) => {
    setPlace((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const updatedItems = prevInfo.items.filter((item, index) => index !== itemIndex);
      updatedInfo.items = updatedItems;
      return updatedInfo;
    });
  };

  // * edit item
  const onPressItem = (item: any, index: number) => {
    // console.log('AdditionalInfo onPress item', JSON.stringify(item, null, 2));
    toggleItemModalVisibility();
    setSelectedItemIndex(index);
  };

  // * add new item
  const onPressNewItem = () => {
    // console.log('AdditionalInfo onPress NEW item');
    toggleItemModalVisibility();
  };

  const onPressDeleteItem = (itemIndex: number) => {
    Alert.alert('Delete', 'Are you sure you want to delete this item?', [
      { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
      { text: 'Delete', onPress: () => deleteItem(itemIndex) },
    ]);
  };

  const onPressItemModalClose = () => {
    if (selectedItemIndex !== null) setSelectedItemIndex(null);
    toggleItemModalVisibility();
  };

  return (
    <>
      <ScrollView
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        style={styles.vertical_scrollable_wrapper}
      >
        <Label text={'Price List'} wrapperStyle={{ marginHorizontal: 16 }} />
        <Text style={styles.price_list_description_text}>Add purchasable goods/services at this place</Text>

        <ScrollView
          ref={itemsScrollViewRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          onContentSizeChange={scrollToEnd}
          contentContainerStyle={styles.horizontal_scrollable_items_content_wrapper}
          style={styles.horizontal_scrollable_items_wrapper}
        >
          {items.map((item, index) => {
            const { name, price, currencyCode, imageUrls, images } = item;
            return (
              <View key={index} style={styles.item_input_wrapper}>
                <ItemInput
                  name={name}
                  price={price}
                  currencyCode={currencyCode}
                  // imageUri={images[0]?.uri || TempDefaultItemImage}
                  imageUri={imageUrls[0] || images[0]?.uri || TempDefaultItemImage}
                  onPress={() => onPressItem(item, index)}
                  onDelete={() => onPressDeleteItem(index)}
                  //
                />
              </View>
            );
          })}
          <ItemInput
            onPress={onPressNewItem}
            //  onChangeImage={onAddImage}
            // onAddImage={onAddImage}
          />
        </ScrollView>

        {showItemModal && (
          <ItemModal
            selectedItem={selectedItemIndex !== null ? items[selectedItemIndex] : {}}
            selectedItemIndex={selectedItemIndex}
            setPlaceInfo={setPlace}
            isVisible={showItemModal}
            onClose={onPressItemModalClose}
          />
        )}
      </ScrollView>
      <BottomButton text={'Submit'} onPress={onPressSubmit} />
    </>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
  },
  vertical_scrollable_content_wrapper: {
    paddingTop: 24,
    paddingBottom: BOTTOM_INSET + 50 + 24, // 50 is rough estimate of button height
  },

  price_list_description_text: {
    marginTop: 8,
    marginHorizontal: 16,
    marginBottom: 12,
    // borderColor: 'black',
    // borderWidth: 1,
  },
  horizontal_scrollable_items_wrapper: {
    flexDirection: 'row',
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  horizontal_scrollable_items_content_wrapper: {
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    // borderColor: 'red',
    // borderWidth: 5,
  },

  item_input_wrapper: {
    width: 100,
    marginRight: 8,
    // borderColor: 'red',
    // borderWidth: 1,
  },
});

export default AdditionalInfo;
