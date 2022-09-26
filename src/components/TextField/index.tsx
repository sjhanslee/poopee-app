import React from 'react';
import { KeyboardTypeOptions, StyleSheet, TextInput, View } from 'react-native';
import Label from '../Label';
import Text from '../Text';
import { colors, fontColors, fontSizes } from '@constants';

// todo: change bottom border color when form field is focused

/* <TextField
  label={'Place name'}
  labelType={'label_large'}
  isRequiredField
  placeholder={'New York Public Library - Bryant Park'}
  value={placeNameInput}
  showErrorMessage={showErrorMessage}
  errorMessage={'Please enter a name for this place'}
  onChangeText={onChangePlaceNameInput}
  onBlur={onBlurPlaceNameField}
  keyboardType={'email-address'}
/>; */

interface TextFieldProps {
  label?: string;
  labelType?: string;
  isRequiredField?: boolean;
  placeholder: string;
  value: string;
  showErrorMessage?: boolean;
  errorMessage?: string;
  onChangeText: any;
  onBlur?: any;
  keyboardType?: KeyboardTypeOptions;
}

const TextField = ({
  label,
  labelType = 'label', // 'label', 'label_red' (fontSize: 20) / 'label_large', 'label_large_red' (fontSize: 24)
  isRequiredField = false,
  placeholder,
  value,
  showErrorMessage,
  errorMessage,
  onChangeText,
  onBlur,
  keyboardType = 'default',
}: TextFieldProps) => {
  return (
    <View style={styles.text_field_and_label_wrapper}>
      {label && (
        <Label
          title={label}
          textType={labelType}
          isRequiredField={isRequiredField}
          marginBottom={0}
          marginHorizontal={0}
        />
      )}
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
        keyboardType={keyboardType}
        placeholderTextColor={fontColors.GRAY_PLACEHOLDER}
        style={[styles.text_field, { borderBottomColor: showErrorMessage ? colors.RED : colors.GRAY_LINE_1 }]}
      />
      <Text style={styles.error_message}>{showErrorMessage ? errorMessage : ''}</Text>
      {/* {showErrorMessage && <Text style={styles.error_message}>{errorMessage}</Text>} */}
    </View>
  );
};

const styles = StyleSheet.create({
  text_field_and_label_wrapper: {
    marginHorizontal: 16,
    // borderColor: 'red',
    // borderWidth: 5,
  },
  text_field: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    fontSize: fontSizes.body,
    // borderColor: 'red',
    // borderWidth: 5,
  },
  error_message: {
    height: 36, // in order to keep consistent bottom margin of 40 from bottom border of form field
    marginTop: 4,
    color: fontColors.RED,
  },
});

export default TextField;
