import React from 'react';
import { KeyboardTypeOptions, StyleSheet, TextInput, View } from 'react-native';
import Label from '../Label';
import Text from '../Text';
import { colors, fontColors, fontSizes } from '@constants';

type RequiredTextFieldProps = {
  // name: string;
  labelText?: string;
  labelType?: 'label' | 'label_large'; // ! delete if unnecessary
  placeholder: string;
  value: string;
  showErrorMessage?: boolean;
  errorMessage?: string;
  onChangeText: any;
  onBlur?: any;
  keyboardType?: KeyboardTypeOptions;
};

const RequiredTextField = ({
  // name,
  labelText,
  labelType = 'label', // 'label' (fontSize: 20) / 'label_large' (fontSize: 24) // ! delete if unnecessary
  placeholder,
  value,
  showErrorMessage = false,
  errorMessage,
  onChangeText,
  onBlur,
  keyboardType = 'default',
}: RequiredTextFieldProps) => {
  return (
    <View style={styles.label_and_text_field_wrapper}>
      {labelText && <Label text={labelText} textType={labelType} isRequiredField isRedText={showErrorMessage} />}
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        // onChangeText={(text: string) => onChangeText(name, text)}
        onBlur={onBlur}
        autoCorrect={false}
        keyboardType={keyboardType}
        placeholderTextColor={fontColors.GRAY_PLACEHOLDER}
        style={[styles.text_field, { borderBottomColor: showErrorMessage ? colors.RED : colors.GRAY_LINE_1 }]}
      />
      {showErrorMessage && <Text style={styles.error_message}>{errorMessage}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  label_and_text_field_wrapper: {
    marginHorizontal: 16,
    marginBottom: 24,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  text_field: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    fontSize: fontSizes.body,
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  error_message: {
    marginTop: 4,
    color: fontColors.RED,
  },
});

export default RequiredTextField;
