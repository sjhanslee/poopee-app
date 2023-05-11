import React, { useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import ItemModal from '../ItemModal';
import { Label, Text } from '@atoms';
import { BottomButton, ItemInput, TwoButtons } from '@molecules';
import { useToggle, useTranslation } from '@hooks';
import { ItemInput as ItemInputType } from '@types';
// import TempDefaultItemImage from '@images/poopee_button.png';

// todo: refactor hasBottomButton & onPressSubmit-related code
// ㄴ remove them if deciding to use a single BottomButton in FormModal/ReviewFormModal component
// todo: uncomment DraggableFlatlist-related code if you find a suitable key value (make sure to add gestureHandlerRootHOC for android as well)

interface AdditionalInfoContentProps {
  items: ItemInputType[];
  onAddItem: (item: ItemInputType) => void;
  onDeleteItem: (itemIndex: number) => void;
  onEditItem: (itemIndex: number, item: ItemInputType) => void;
  //
  hasBottomButton?: boolean; // !
  isSubmitting?: boolean; // ! delete if not used
  onPressSave?: () => void; // !
  onPressSubmit?: () => void; // !
}

const AdditionalInfoContent = ({
  items,
  onAddItem,
  onDeleteItem,
  onEditItem,
  //
  hasBottomButton = false, // !
  isSubmitting = false, // ! delete if not used
  onPressSave = undefined, // !
  onPressSubmit = undefined, // !
}: AdditionalInfoContentProps) => {
  const [showItemModal, toggleItemModal] = useToggle();
  const { t } = useTranslation();

  const [selectedItemIndex, setSelectedItemIndex] = useState<number>(-1);
  // console.log('AdditionalInfoContent items:', JSON.stringify(items, null, 2));

  const draggableItemsRef = useRef(null);

  const scrollToEnd = () => {
    draggableItemsRef?.current?.scrollToEnd();
  };

  // * add new item
  const onPressNewItem = () => {
    // console.log('AdditionalInfoContent onPress NEW item');
    toggleItemModal(); // * open item modal
  };

  // * edit item
  // todo: delete item param (unused)
  const onPressItem = (item: any, index: number) => {
    // console.log('AdditionalInfoContent onPress item', JSON.stringify(item, null, 2));
    toggleItemModal(); // * open item modal
    setSelectedItemIndex(index);
  };

  const onPressItemModalClose = () => {
    if (selectedItemIndex !== -1) setSelectedItemIndex(-1);
    toggleItemModal(); // * close item modal
  };

  return (
    <>
      <ScrollView
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        style={styles.vertical_scrollable_wrapper}
      >
        <Label text={t('additional_info_content.things_to_buy')} wrapperStyle={{ marginHorizontal: 16 }} />
        <Text style={styles.things_to_buy_description_text}>
          {t('additional_info_content.things_to_buy_description')}
        </Text>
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
                    onDelete={() => onDeleteItem(index)}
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
            // console.log(index, 'item:', JSON.stringify(item, null, 2));
            const itemImageUrl = imageUrls[0];
            return (
              <View key={index} style={styles.item_input_wrapper}>
                <ItemInput
                  name={name}
                  price={price}
                  currencyCode={currencyCode}
                  imageUrl={itemImageUrl}
                  onPress={() => onPressItem(item, index)}
                  onDelete={() => onDeleteItem(index)}
                />
              </View>
            );
          })}
          <ItemInput onPress={onPressNewItem} />
        </ScrollView>

        {showItemModal && (
          <ItemModal
            initialItem={items[selectedItemIndex]}
            itemIndex={selectedItemIndex}
            isVisible={showItemModal}
            onClose={onPressItemModalClose}
            onDone={selectedItemIndex === -1 ? onAddItem : onEditItem}
          />
        )}
      </ScrollView>
      {hasBottomButton && onPressSubmit != null && (
        <TwoButtons
          leftButtonText={t('common.save')}
          rightButtonText={t('common.submit')}
          leftButtonType={'outlined'}
          leftButtonTheme={'secondary'}
          isRightButtonDisabled={isSubmitting} // ! delete if not used
          onPressLeftButton={onPressSave}
          onPressRightButton={onPressSubmit}
        />
        // <BottomButton
        //   // text={t('common.submit')}
        //   text={isSubmitting ? t('additional_info_content.submitting') : t('common.submit')} // ! delete if not used
        //   isDisabled={isSubmitting} // ! delete if not used
        //   onPress={onPressSubmit}
        // />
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
  },

  things_to_buy_description_text: {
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
