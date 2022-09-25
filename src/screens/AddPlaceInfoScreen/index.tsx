import React, { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { TextField, Screen, Text } from '@components';
import { colors, fontColors } from '@constants';

const AddPlaceInfoScreen = ({ navigation }) => {
  const [placeNameInput, setPlaceNameInput] = useState('');
  const [showErrorMessage, setShowErrorMessage] = useState(false);

  const onChangePlaceNameInput = (text: string) => {
    setPlaceNameInput(text);
    // if (showErrorMessage && !placeNameInput) {
    //   setShowErrorMessage(false);
    // }
  };

  const onBlurPlaceNameField = () => {
    if (!placeNameInput) {
      setShowErrorMessage(true);
    } else {
      setShowErrorMessage(false);
    }
  };

  return (
    <Screen style={styles.screen_wrapper}>
      <Text type={'heading'} style={styles.heading}>
        Place Info
      </Text>
      <TextField
        labelType={showErrorMessage ? 'label_red' : 'label'}
        label={'Place name'}
        isRequiredField
        placeholder={'New York Public Library - Bryant Park'}
        value={placeNameInput}
        showErrorMessage={showErrorMessage}
        errorMessage={'Please enter a name for this place'}
        onChangeText={onChangePlaceNameInput}
        onBlur={onBlurPlaceNameField}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
  },
  heading: {
    marginVertical: 24,
    marginHorizontal: 16,
    // borderColor: 'red',
    // borderWidth: 1,
    color: fontColors.MEDIUM_GRAY,
  },
  label_wrapper: {
    flexDirection: 'row',
    borderColor: 'green',
    borderWidth: 5,
  },
  label: {
    marginRight: 4,
  },
  label_asterisk: {
    color: fontColors.RED,
  },
});

export default AddPlaceInfoScreen;
