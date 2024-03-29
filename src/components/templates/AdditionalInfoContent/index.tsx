import React, { useRef, useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ItemModal from '../ItemModal';
import { Button, Divider, IconButton, Label, Text } from '@atoms';
import { ImageInputList, ItemInput, TextField, TwoButtons } from '@molecules';
import { useToggle, useTranslation } from '@hooks';
import { AccessMethod, DayNumber, ItemInput as ItemInputType, Menu, OpeningHours, PaymentOption } from '@types';
import { colors } from '@constants';
// import TempDefaultItemImage from '@images/poopee_button.png';

// todo: refactor hasBottomButton & onPressSubmit-related code
// ㄴ remove them if deciding to use a single BottomButton in FormModal/ReviewFormModal component
// todo: uncomment DraggableFlatlist-related code if you find a suitable key value (make sure to add gestureHandlerRootHOC for android as well)
// todo: fix scroll problem where the ScrollView is not scrollable when touching the ImageInputList part - 3/5/2024

interface AdditionalInfoContentProps {
  openingHours?: OpeningHours;
  isFree: boolean | null;
  menu: Menu;
  items: ItemInputType[];
  paymentOption: PaymentOption;
  accessMethods: AccessMethod[];
  onAddOpeningHours: (dayNumber: DayNumber) => void;
  onDeleteOpeningHours: (dayNumber: DayNumber, timeRangeIndex: number) => void;
  onEditOpeningHours: (
    dayNumber: DayNumber,
    timeRangeIndex: number,
    timeType: 'openTime' | 'closeTime',
    timeInput: string,
  ) => void;
  onToggleOpeningHoursOpenAllDayState: (dayNum: DayNumber) => void;
  onToggleOpeningHoursClosedState: (dayNum: DayNumber) => void;
  onUpdateFreeState: (pressedButton: boolean) => void;
  onUpdateTaxState: (pressedButton: boolean) => void;
  onUpdateCashOnlyState: (pressedButton: boolean) => void;
  onAddImages: (imageUrls: string[]) => void;
  onDeleteImage: (selectedImageUrl: string) => void;
  onReplaceImage: (prevImageUrl: string, newImageUrl: string) => void;
  onDragEndImageInput: (updatedImageUrls: string[]) => void;
  onAddItem: (item: ItemInputType) => void;
  onDeleteItem: (itemIndex: number) => void;
  onEditItem: (itemIndex: number, item: ItemInputType) => void;
  onChangeAccessMethod: (accessMethod: AccessMethod | 'n_a') => void;
  //
  hasBottomButton?: boolean; // !
  isSubmitting?: boolean; // ! delete if not used
  onPressSave?: () => void; // !
  onPressSubmit?: () => void; // !
}

const AdditionalInfoContent = ({
  openingHours,
  isFree,
  menu,
  items,
  paymentOption,
  accessMethods,
  onAddOpeningHours,
  onDeleteOpeningHours,
  onEditOpeningHours,
  onToggleOpeningHoursOpenAllDayState,
  onToggleOpeningHoursClosedState,
  onUpdateFreeState,
  onUpdateTaxState,
  onUpdateCashOnlyState,
  onAddImages,
  onDeleteImage,
  onReplaceImage,
  onDragEndImageInput,
  onAddItem,
  onDeleteItem,
  onEditItem,
  onChangeAccessMethod,
  //
  hasBottomButton = false, // !
  isSubmitting = false, // ! delete if not used
  onPressSave = undefined, // !
  onPressSubmit = undefined, // !
}: AdditionalInfoContentProps) => {
  const [showItemModal, toggleItemModal] = useToggle();
  const { t } = useTranslation();
  const { top: topInset } = useSafeAreaInsets();

  const [selectedItemIndex, setSelectedItemIndex] = useState<number>(-1);
  // console.log('AdditionalInfoContent openingHours:', JSON.stringify(openingHours, null, 2));
  // console.log('AdditionalInfoContent items:', JSON.stringify(items, null, 2));
  // console.log('AdditionalInfoContent menu:', JSON.stringify(menu, null, 2));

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
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={'padding'}
        keyboardVerticalOffset={57 + topInset} // 12 + headerHeight
      >
        <ScrollView
          contentContainerStyle={styles.vertical_scrollable_content_wrapper}
          style={styles.vertical_scrollable_wrapper}
        >
          <Label text={t('additional_info_content.opening_hours')} wrapperStyle={styles.section_label} />
          <View style={styles.opening_hours_wrapper}>
            {openingHours?.days?.map((day, dayIndex) => {
              const { dayNumber, timeRanges } = day;
              const isTimeRangeNull = timeRanges === null;
              const isClosed = !isTimeRangeNull && timeRanges.length === 0;
              const hasTimeRanges = !isTimeRangeNull && timeRanges.length > 0;
              const isOpenAllDay =
                !isTimeRangeNull && timeRanges[0]?.openTime === '00:00' && timeRanges[0]?.closeTime === '24:00';
              return (
                <View key={dayNumber}>
                  <View style={styles.day_wrapper}>
                    <Text style={styles.day_text}>{t(`opening_hours.days.${dayNumber}`)}</Text>
                    {/* <Text style={styles.day_text}>{t(`opening_hours.days_abbreviated.${dayNumber}`)}</Text> */}
                    <View style={styles.day_time_ranges_wrapper}>
                      {!isOpenAllDay &&
                        timeRanges?.map((timeRange, timeRangeIndex: number) => {
                          const { openTime, closeTime } = timeRange;
                          return (
                            <View key={timeRangeIndex} style={styles.time_range_wrapper}>
                              <TextField
                                // labelText="Open time"
                                // labelType="label_small"
                                value={openTime}
                                placeholder="00:00"
                                onChangeText={(timeText: string) => {
                                  onEditOpeningHours(
                                    dayNumber,
                                    timeRangeIndex,
                                    'openTime',
                                    openTime.length === 1 && timeText.length === 2 // if entering the second digit, automatically add the ':' after it
                                      ? timeText + ':'
                                      : openTime.length === 3 && timeText.length === 2 // if deleting the ':', automatically delete the second digit as well
                                      ? timeText[0] // timeText.substring(0, 1)
                                      : timeText,
                                  );
                                }}
                                autoFocus={openTime.length === 0}
                                keyboardType="number-pad"
                                wrapperStyle={styles.time_text_field_wrapper}
                              />
                              <TextField
                                // labelText="Close time"
                                // labelType="label_small"
                                value={closeTime}
                                placeholder="00:00"
                                onChangeText={(timeText: string) => {
                                  onEditOpeningHours(
                                    dayNumber,
                                    timeRangeIndex,
                                    'closeTime',
                                    closeTime.length === 1 && timeText.length === 2 // if entering the second digit, automatically add the ':' after it
                                      ? timeText + ':'
                                      : closeTime.length === 3 && timeText.length === 2 // if deleting the ':', automatically delete the second digit as well
                                      ? timeText[0] // timeText.substring(0, 1)
                                      : timeText,
                                  );
                                }}
                                autoFocus={openTime.length === 5 && closeTime !== '24:00'}
                                keyboardType="number-pad"
                                wrapperStyle={styles.time_text_field_wrapper}
                              />
                              <IconButton
                                icon="remove"
                                buttonType="outlined"
                                // theme="secondary"
                                onPress={() => onDeleteOpeningHours(dayNumber, timeRangeIndex)}
                              />
                            </View>
                          );
                        })}
                      <View style={styles.all_day_button_closed_button_and_add_button_wrapper}>
                        {(!hasTimeRanges || isOpenAllDay) && (
                          <Button
                            text={t('opening_hours.all_day')}
                            theme="secondary"
                            buttonType={isOpenAllDay ? 'contained' : 'outlined'}
                            onPress={() => onToggleOpeningHoursOpenAllDayState(dayNumber)}
                            buttonStyle={styles.all_day_or_closed_button}
                          />
                        )}
                        {(!hasTimeRanges || isOpenAllDay) && (
                          <Button
                            text={t('opening_hours.closed')}
                            theme="secondary"
                            buttonType={isClosed ? 'contained' : 'outlined'}
                            onPress={() => onToggleOpeningHoursClosedState(dayNumber)}
                            buttonStyle={styles.all_day_or_closed_button}
                          />
                        )}
                        <IconButton
                          icon="add"
                          isDisabled={(!isTimeRangeNull && timeRanges.length === 3) || isClosed || isOpenAllDay}
                          onPress={() => onAddOpeningHours(dayNumber)}
                        />
                      </View>
                    </View>
                  </View>
                  <Divider thicknessLevel="line" style={styles.divider} />
                </View>
              );
            })}
          </View>

          <Label text={t('additional_info_content.is_free')} wrapperStyle={styles.section_label} />
          <View style={[styles.yes_and_no_buttons_wrapper, { marginHorizontal: 16 }]}>
            <Button
              text={t('common.yes')}
              buttonType={isFree ? 'contained' : 'outlined'}
              theme="secondary"
              onPress={() => onUpdateFreeState(true)}
              buttonStyle={[styles.yes_button, { borderColor: colors.SECONDARY, borderWidth: 1 }]}
            />
            <Button
              text={t('common.no')}
              buttonType={isFree === false ? 'contained' : 'outlined'}
              theme="secondary"
              onPress={() => onUpdateFreeState(false)}
              buttonStyle={{ borderColor: colors.SECONDARY, borderWidth: 1 }}
            />
          </View>

          <Label
            text={t('additional_info_content.menu_photos')}
            wrapperStyle={[styles.section_label, { marginTop: 24 }]}
          />
          <Text style={styles.section_description}>{t('additional_info_content.menu_photos_description')}</Text>
          <ImageInputList
            imageUrls={menu.imageUrls}
            maxNumberOfSelectableImages={10}
            onAddImages={onAddImages}
            onDeleteImage={onDeleteImage}
            onReplaceImage={onReplaceImage}
            onDragEndImageInput={onDragEndImageInput}
          />

          <Label
            text={t('additional_info_content.things_to_buy')}
            wrapperStyle={[styles.section_label, { marginTop: 12 }]}
          />
          <Text style={styles.section_description}>{t('additional_info_content.things_to_buy_description')}</Text>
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
                    requiresTax={paymentOption.requiresTax}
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

          <View style={{ flexDirection: 'row', marginTop: 12, marginBottom: 24 }}>
            <View style={{ flex: 1, marginHorizontal: 16 }}>
              <Label text={t('additional_info_content.requires_tax')} wrapperStyle={{ marginBottom: 12 }} />
              <View style={styles.yes_and_no_buttons_wrapper}>
                <Button
                  text={t('common.yes')}
                  buttonType={paymentOption.requiresTax ? 'contained' : 'outlined'}
                  theme="secondary"
                  onPress={() => onUpdateTaxState(true)}
                  buttonStyle={[styles.yes_button, { borderColor: colors.SECONDARY, borderWidth: 1 }]}
                />
                <Button
                  text={t('common.no')}
                  buttonType={paymentOption.requiresTax === false ? 'contained' : 'outlined'}
                  theme="secondary"
                  onPress={() => onUpdateTaxState(false)}
                  buttonStyle={{ borderColor: colors.SECONDARY, borderWidth: 1 }}
                />
              </View>
            </View>
            <View style={{ flex: 1, marginHorizontal: 16 }}>
              <Label text={t('additional_info_content.is_cash_only')} wrapperStyle={{ marginBottom: 12 }} />
              <View style={styles.yes_and_no_buttons_wrapper}>
                <Button
                  text={t('common.yes')}
                  buttonType={paymentOption.isCashOnly ? 'contained' : 'outlined'}
                  theme="secondary"
                  onPress={() => onUpdateCashOnlyState(true)}
                  buttonStyle={[styles.yes_button, { borderColor: colors.SECONDARY, borderWidth: 1 }]}
                />
                <Button
                  text={t('common.no')}
                  buttonType={paymentOption.isCashOnly === false ? 'contained' : 'outlined'}
                  theme="secondary"
                  onPress={() => onUpdateCashOnlyState(false)}
                  buttonStyle={{ borderColor: colors.SECONDARY, borderWidth: 1 }}
                />
              </View>
            </View>
          </View>

          <View
          // style={{ borderColor: 'blue', borderWidth: 5 }}
          >
            <Label
              text={t('additional_info_content.access_method')}
              wrapperStyle={{ marginHorizontal: 16, marginBottom: 12 }}
            />
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                marginHorizontal: 12,
                // borderColor: 'red', borderWidth: 1
              }}
            >
              <Button
                text={t('additional_info_content.n_a')}
                theme={accessMethods.length === 0 ? 'secondary' : 'white'}
                // isFloating
                onPress={() => onChangeAccessMethod('n_a')}
                buttonStyle={styles.access_method_button}
              />
              <Button
                text={t('additional_info_content.ask_for_key')}
                theme={accessMethods.includes('ask_for_key') ? 'secondary' : 'white'}
                // isFloating
                onPress={() => onChangeAccessMethod('ask_for_key')}
                buttonStyle={styles.access_method_button}
              />
              <Button
                text={t('additional_info_content.ask_for_passcode')}
                theme={accessMethods.includes('ask_for_passcode') ? 'secondary' : 'white'}
                // isFloating
                onPress={() => onChangeAccessMethod('ask_for_passcode')}
                buttonStyle={styles.access_method_button}
              />
              <Button
                text={t('additional_info_content.passcode_on_receipt')}
                theme={accessMethods.includes('passcode_on_receipt') ? 'secondary' : 'white'}
                // isFloating
                onPress={() => onChangeAccessMethod('passcode_on_receipt')}
                buttonStyle={styles.access_method_button}
              />
              {/* <Button text={t('additional_info_content.passcode_is_on_wall')} buttonStyle={styles.access_method_button} /> */}
              <Button
                text={t('additional_info_content.ask_to_buzz_you_in')}
                theme={accessMethods.includes('ask_to_buzz_you_in') ? 'secondary' : 'white'}
                // isFloating
                onPress={() => onChangeAccessMethod('ask_to_buzz_you_in')}
                buttonStyle={styles.access_method_button}
              />
              <Button
                text={t('additional_info_content.ask_to_open_door')}
                theme={accessMethods.includes('ask_to_open_door') ? 'secondary' : 'white'}
                // isFloating
                onPress={() => onChangeAccessMethod('ask_to_open_door')}
                buttonStyle={styles.access_method_button}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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

  opening_hours_wrapper: {
    marginTop: 8,
    marginHorizontal: 16,
    marginBottom: 24,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  day_wrapper: {
    flexDirection: 'row',
    // borderColor: 'orange',
    // borderWidth: 5,
  },
  day_text: {
    flex: 1,
    marginTop: 12,
    fontWeight: 800,
  },
  day_time_ranges_wrapper: {
    flex: 2,
    // borderColor: 'purple',
    // borderWidth: 1,
  },
  time_range_wrapper: {
    flexDirection: 'row',
    marginBottom: 8,
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  time_text_field_wrapper: {
    flex: 1,
    marginRight: 16,
    marginBottom: 0,
    marginLeft: 0,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  all_day_button_closed_button_and_add_button_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  all_day_or_closed_button: {
    marginRight: 8,
  },
  divider: {
    marginVertical: 12,
  },

  yes_and_no_buttons_wrapper: {
    flexDirection: 'row',
    marginTop: 8,
    // marginHorizontal: 16,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  yes_button: {
    marginRight: 8,
  },

  section_label: {
    marginHorizontal: 16,
  },
  section_description: {
    marginTop: 8,
    marginHorizontal: 16,
    // marginBottom: 12,
    // borderColor: 'black',
    // borderWidth: 1,
  },
  horizontal_scrollable_items_wrapper: {
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  horizontal_scrollable_items_content_wrapper: {
    alignItems: 'flex-start', // ! delete if DraggableFlatlist is used
    paddingVertical: 12, // ! temp value
    paddingHorizontal: 16,
    // borderColor: 'red',
    // borderWidth: 5,
  },

  item_input_wrapper: {
    marginRight: 8,
    // borderColor: 'green',
    // borderWidth: 1,
  },

  access_method_button: {
    margin: 4,
  },
});

export default AdditionalInfoContent;
