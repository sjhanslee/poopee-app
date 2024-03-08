import React from 'react';
import { KeyboardTypeOptions, StyleSheet, TextInput, View } from 'react-native';
import { Label, Text } from '@atoms';
import { colors, fontColors, fontSizes } from '@constants';
import { LabelType } from '@types';

interface TextFieldProps {
  // name: string;
  labelText?: string;
  labelType?: LabelType; // ! delete if unnecessary
  placeholder: string;
  value: string;
  currencySymbol?: string; // ! delete if unnecessary or change to iconLeft
  isRequiredField?: boolean;
  showErrorMessage?: boolean;
  errorMessage?: string;
  secureTextEntry?: boolean;
  onChangeText: any; // (text: string) => void;
  onBlur?: any;
  onSubmitEditing?: () => void;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters' | undefined;
  autoFocus?: boolean;
  keyboardType?: KeyboardTypeOptions;
  wrapperStyle?: any;
}

const TextField = ({
  // name,
  labelText,
  labelType = 'label_medium', // 'label' (fontSize: 20) / 'label_large' (fontSize: 24) // ! delete if unnecessary
  placeholder,
  value,
  currencySymbol, // ! delete if unnecessary or change to iconLeft
  isRequiredField = false,
  showErrorMessage = false,
  errorMessage,
  secureTextEntry = false,
  onChangeText,
  onBlur,
  onSubmitEditing,
  autoCapitalize = 'sentences',
  autoFocus = false,
  keyboardType = 'default',
  wrapperStyle,
}: TextFieldProps) => {
  return (
    <View style={[styles.label_and_text_field_wrapper, wrapperStyle]}>
      {labelText && (
        <Label text={labelText} textType={labelType} isRequiredField={isRequiredField} isRedText={showErrorMessage} />
      )}
      <View style={styles.currency_symbol_and_text_field_wrapper}>
        {currencySymbol && <Text style={styles.currency_symbol_text}>{currencySymbol}</Text>}
        <TextInput
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          // onChangeText={(text: string) => onChangeText(name, text)}
          onBlur={onBlur}
          // onEndEditing={() => console.log('onEndEditing')}
          onSubmitEditing={onSubmitEditing}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          autoFocus={autoFocus}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          placeholderTextColor={fontColors.GRAY_PLACEHOLDER}
          style={[styles.text_field, { borderBottomColor: showErrorMessage ? colors.RED : colors.GRAY_LINE_1 }]}
        />
      </View>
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

  // ! temp
  currency_symbol_and_text_field_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderColor: 'black',
    // borderWidth: 1,
  },
  currency_symbol_text: {
    marginRight: 4,
    // borderColor: 'orange',
    // borderWidth: 1,
  },

  text_field: {
    flex: 1, // ! don't need this if currencySymbol-related code is gone
    paddingVertical: 12,
    borderBottomWidth: 1,
    fontSize: fontSizes.body,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  error_message: {
    // flex: 1,
    marginTop: 4,
    color: fontColors.RED,
  },
});

export default TextField;
