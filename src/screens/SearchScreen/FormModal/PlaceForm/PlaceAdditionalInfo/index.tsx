import React, { useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Label, Text } from '@atoms';
import { ItemInput } from '@molecules';
import { ItemModal } from '@templates';
import { BOTTOM_INSET } from '@constants';

// todo: create template and merge with AdditionalInfo

type PlaceAdditionalInfoProps = {
  items: any;
  setPlaceInfo: any;
};

const PlaceAdditionalInfo = ({ items, setPlaceInfo }: PlaceAdditionalInfoProps) => {
  const [selectedItemIndex, setSelectedItemIndex] = useState<number>(-1);
  const [showItemModal, setShowItemModal] = useState(false);
  // console.log('PlaceAdditionalInfo items:', JSON.stringify(items, null, 2));

  const itemsScrollViewRef = useRef(null);

  const toggleItemModalVisibility = () => {
    setShowItemModal((prevState) => !prevState);
  };

  const scrollToEnd = () => {
    itemsScrollViewRef?.current?.scrollToEnd();
  };

  // * edit item
  const onPressItem = (item: any, index: number) => {
    // console.log('PlaceAdditionalInfo onPress item', JSON.stringify(item, null, 2));
    toggleItemModalVisibility();
    setSelectedItemIndex(index);
  };

  // * add new item
  const onPressNewItem = () => {
    // console.log('PlaceAdditionalInfo onPress NEW item');
    toggleItemModalVisibility();
  };

  const onPressDeleteItem = (itemIndex: number) => {
    // console.log('onPressDeleteItem itemIndex:', itemIndex);
    setPlaceInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const updatedItems = prevInfo.items.filter((item, index) => index !== itemIndex);
      updatedInfo.items = updatedItems;
      return updatedInfo;
    });
  };

  const onPressItemModalClose = () => {
    if (selectedItemIndex !== -1) setSelectedItemIndex(-1);
    toggleItemModalVisibility();
  };

  return (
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
          const { name, price, currencyCode, imageUrls } = item;
          const itemImageUrl = imageUrls[0];
          return (
            <View key={index} style={styles.item_input_wrapper}>
              <ItemInput
                name={name}
                price={price}
                currencyCode={currencyCode}
                imageUrl={itemImageUrl}
                onPress={() => onPressItem(item, index)}
                onDelete={() => onPressDeleteItem(index)}
              />
            </View>
          );
        })}
        <ItemInput onPress={onPressNewItem} />
      </ScrollView>

      {showItemModal && (
        <ItemModal
          selectedItem={items[selectedItemIndex]}
          selectedItemIndex={selectedItemIndex} // ! get rid of selectedItemIndex ? (double check)
          setPlaceInfo={setPlaceInfo}
          isVisible={showItemModal}
          onClose={onPressItemModalClose}
        />
      )}
    </ScrollView>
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
    marginRight: 8,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
});

export default PlaceAdditionalInfo;
