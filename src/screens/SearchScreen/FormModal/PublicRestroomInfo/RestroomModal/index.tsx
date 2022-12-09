import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, FullscreenModal, Text } from '@components';
import SharedRestroomInfo from '../../LocationsInfo/LocationModal/SharedRestroomInfo';
import PrivateRestroomInfo from '../../LocationsInfo/LocationModal/PrivateRestroomInfo';
import { BOTTOM_INSET, defaultStyles } from '@constants';

type RestroomModalProps = {
  restroomsInfo: any;
  setRestroomsInfo: any;
  genderAndType: string;
  // | 'male_shared'
  // | 'male_private'
  // | 'female_shared'
  // | 'female_private'
  // | 'unisex_shared'
  // | 'unisex_private'
  // | '';
  isVisible: boolean;
  onClose: () => void;
};

const RestroomModal = ({ restroomsInfo, setRestroomsInfo, genderAndType, isVisible, onClose }: RestroomModalProps) => {
  const onPressDone = () => {
    console.log('RestroomModal onPressDone');
  };

  const getHeaderTitles = () => {
    switch (genderAndType) {
      case 'male_shared':
        return "Men's Shared Restroom Info";
      case 'male_private':
        return "Men's Private Restroom Info";
      case 'female_shared':
        return "Women's Shared Restroom Info";
      case 'female_private':
        return "Women's Private Restroom Info";
      case 'unisex_shared':
        return 'Unisex Shared Restroom Info';
      case 'unisex_private':
        return 'Unisex Private Restroom Info';
      default: // do nothing
        return 'THIS SHOULDNT SHOW';
    }
  };

  const renderScreen = () => {
    switch (genderAndType) {
      case 'male_shared':
      case 'female_shared':
      case 'unisex_shared':
        return (
          <SharedRestroomInfo
            genderAndType={genderAndType}
            selectedRestroomInfo={restroomsInfo[genderAndType]}
            setRestroomsInfo={setRestroomsInfo}
          />
        );
      case 'male_private':
      case 'female_private':
      case 'unisex_private':
        return (
          <PrivateRestroomInfo
            genderAndType={genderAndType}
            restroomsInfo={restroomsInfo}
            setRestroomsInfo={setRestroomsInfo}
          />
        );
      default: // do nothing
        return <Text>THIS SHOULDNT SHOW</Text>;
    }
  };

  return (
    <FullscreenModal
      headerTitleText={getHeaderTitles()}
      headerRightButtonIcon={'clear'}
      isVisible={isVisible}
      // onPressRightHeaderButton={onPressClose}
      onPressRightHeaderButton={onClose}
      hasMarginTop
    >
      <ScrollView
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        style={styles.vertical_scrollable_wrapper}
      >
        {renderScreen()}
      </ScrollView>

      <Button
        text={'Add'}
        buttonShapeType={'rounded_corners'}
        // isDisabled={isButtonDisabled()}
        onPress={onPressDone}
        // textStyle={isButtonDisabled() && styles.done_button_text_disabled}
        buttonStyle={styles.done_button}
      />
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  wrapper: {},

  vertical_scrollable_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
  },
  vertical_scrollable_content_wrapper: {
    paddingTop: 24,
    paddingBottom: BOTTOM_INSET + 51 + 24,
    // borderColor: 'orange',
    // borderWidth: 5,
  },

  done_button: {
    position: 'absolute',
    right: 0,
    bottom: BOTTOM_INSET,
    left: 0,
    marginHorizontal: 16,
    ...defaultStyles.shadow_dark,
  },
});

export default RestroomModal;
