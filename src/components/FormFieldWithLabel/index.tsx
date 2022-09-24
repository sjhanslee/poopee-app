import React from 'react';
import { KeyboardTypeOptions, StyleSheet, TextInput, View } from 'react-native';
import Text from '../Text';
import { colors, fontColors, fontSizes } from '@constants';

// TODO: change bottom border color when form field is focused

interface FormFieldWithLabelProps {
  labelType?: string;
  label?: string;
  isRequiredField?: boolean;
  placeholder: string;
  value: string;
  showErrorMessage?: boolean;
  errorMessage?: string;
  onChangeText: any;
  keyboardType?: KeyboardTypeOptions;
}

const FormFieldWithLabel = ({
  labelType = 'label', // 'label' (fontSize: 20) or 'label_large' (fontSize: 24)
  label,
  isRequiredField = false,
  placeholder,
  value,
  showErrorMessage,
  errorMessage,
  onChangeText,
  keyboardType = 'default',
}: FormFieldWithLabelProps) => {
  return (
    <View style={styles.form_field_with_label_wrapper}>
      {label && (
        <View style={styles.label_wrapper}>
          <Text type={labelType} style={styles.label}>
            {label}
          </Text>
          {isRequiredField && (
            <Text type={labelType} style={styles.label_asterisk}>
              *
            </Text>
          )}
        </View>
      )}
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        style={styles.text_input}
      />
      <Text style={styles.error_message}>{showErrorMessage ? errorMessage : ''}</Text>
      {/* {showErrorMessage && <Text style={styles.error_message}>{errorMessage}</Text>} */}
    </View>
  );
};

const styles = StyleSheet.create({
  form_field_with_label_wrapper: {
    marginHorizontal: 16,
    // borderColor: 'red',
    // borderWidth: 5,
  },
  label_wrapper: {
    flexDirection: 'row',
    // borderColor: 'green',
    // borderWidth: 5,
  },
  label: {
    marginRight: 4,
  },
  label_asterisk: {
    color: fontColors.RED,
  },
  text_input: {
    // ! change variable name to form_field?
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.GRAY_LINE_1,
    // borderColor: 'blue',
    // borderWidth: 5,
    fontSize: fontSizes.body,
  },
  error_message: {
    height: 36, // in order to keep consistent bottom margin of 40 from bottom border of form field
    marginTop: 4,
    color: fontColors.RED,
    // borderColor: 'black',
    // borderWidth: 1,
  },
});

export default FormFieldWithLabel;
