import React, { useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Label, Text } from '@atoms';
import { BottomButton, ItemInput } from '@molecules';
import ItemModal from '../ItemModal';
import { BOTTOM_INSET } from '@constants';
// import TempDefaultItemImage from '@images/poopee_button.png';

// todo: refactor hasBottomButton & onPressSubmit-related code
// todo: uncomment DraggableFlatlist-related code if you find a suitable key value (make sure to add gestureHandlerRootHOC for android as well)

type AdditionalInfoContentProps = {
  items: any;
  setPlace: any;
  hasBottomButton?: boolean;
  isSubmitting?: boolean; // ! delete if not used
  onPressSubmit?: () => void;
};

const AdditionalInfoContent = ({
  items,
  setPlace,
  hasBottomButton = false,
  isSubmitting = false, // ! delete if not used
  onPressSubmit = undefined,
}: AdditionalInfoContentProps) => {
  const [selectedItemIndex, setSelectedItemIndex] = useState<number>(-1);
  const [showItemModal, setShowItemModal] = useState(false);
  // console.log('AdditionalInfoContent items:', JSON.stringify(items, null, 2));

  const draggableItemsRef = useRef(null);

  const toggleItemModalVisibility = () => {
    setShowItemModal((prevState) => !prevState);
  };

  const scrollToEnd = () => {
    draggableItemsRef?.current?.scrollToEnd();
  };

  // * add new item
  const onPressNewItem = () => {
    // console.log('AdditionalInfoContent onPress NEW item');
    toggleItemModalVisibility();
  };

  // * edit item
  const onPressItem = (item: any, index: number) => {
    // console.log('AdditionalInfoContent onPress item', JSON.stringify(item, null, 2));
    toggleItemModalVisibility();
    setSelectedItemIndex(index);
  };

  // * delete item
  const onPressDeleteItem = (itemIndex: number) => {
    // console.log('AdditionalInfoContent onPressDeleteItem itemIndex:', itemIndex);
    setPlace((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const updatedItems = prevInfo.items.filter((item, index) => index !== itemIndex);
      updatedInfo.items = updatedItems;
      return updatedInfo;
    });
  };

  // const onDragEndItemInput = (updatedItems) => {
  //   console.log('onDragEndItemInput:');
  //   setPlace((prevInfo) => {
  //     return { ...prevInfo, items: updatedItems };
  //   });
  // };

  const onPressItemModalClose = () => {
    if (selectedItemIndex !== -1) setSelectedItemIndex(-1);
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
        {/* <DraggableFlatList
          ref={draggableItemsRef}
          keyExtractor={(item, index) => index} // ! need a suitable key in order to use DraggableFlatlist
          data={items}
          renderItem={({ item, drag, getIndex, isActive }) => {
            const { name, price, currencyCode, imageUrls } = item;
            const index = getIndex();
            console.log(index, 'item:', JSON.stringify(item, null, 2));
            const itemImageUrl = imageUrls[0];
            return (
              <ScaleDecorator>
                <View style={styles.item_input_wrapper}>
                  <ItemInput
                    name={name}
                    price={price}
                    currencyCode={currencyCode}
                    imageUrl={itemImageUrl}
                    isViewOnly={isActive}
                    onPress={() => onPressItem(item, index)}
                    onDelete={() => onPressDeleteItem(index)}
                    onLongPress={drag}
                  />
                </View>
              </ScaleDecorator>
            );
          }}
          ListFooterComponent={() => {
            return <ItemInput onPress={onPressNewItem} />;
          }}
          onDragEnd={({ data }) => onDragEndItemInput(data)}
          onContentSizeChange={scrollToEnd}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontal_scrollable_items_content_wrapper}
          containerStyle={styles.horizontal_scrollable_items_wrapper}
        /> */}

        <ScrollView
          ref={draggableItemsRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          onContentSizeChange={scrollToEnd} // todo: change scrolling logic (only scroll to end when size is increased)
          contentContainerStyle={styles.horizontal_scrollable_items_content_wrapper}
          style={styles.horizontal_scrollable_items_wrapper}
        >
          {items.map((item, index) => {
            const { name, price, currencyCode, imageUrls } = item;
            console.log(index, 'item:', JSON.stringify(item, null, 2));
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
            setPlace={setPlace}
            isVisible={showItemModal}
            onClose={onPressItemModalClose}
          />
        )}
      </ScrollView>
      {hasBottomButton && onPressSubmit != null && (
        <BottomButton
          // text={'Submit'}
          text={isSubmitting ? 'Submitting' : 'Submit'} // ! delete if not used
          isDisabled={isSubmitting} // ! delete if not used
          onPress={onPressSubmit}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
  },
  vertical_scrollable_content_wrapper: {
    paddingVertical: 24,
    // paddingTop: 24, // ! delete if TwoButtons is not "position: 'absolute'"
    // paddingBottom: BOTTOM_INSET + 50 + 24, // 50 is rough estimate of button height // ! delete if TwoButtons is not "position: 'absolute'"
  },

  price_list_description_text: {
    marginTop: 8,
    marginHorizontal: 16,
    marginBottom: 12,
    // borderColor: 'black',
    // borderWidth: 1,
  },
  horizontal_scrollable_items_wrapper: {
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  horizontal_scrollable_items_content_wrapper: {
    alignItems: 'flex-start', // ! delete if DraggableFlatlist is used
    paddingHorizontal: 16,
    // borderColor: 'red',
    // borderWidth: 5,
  },

  item_input_wrapper: {
    marginRight: 8,
    // borderColor: 'green',
    // borderWidth: 1,
  },
});

export default AdditionalInfoContent;
