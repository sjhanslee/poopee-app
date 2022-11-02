import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { KeyboardTypeOptions, StyleSheet, TextInput, View } from 'react-native';
import Label from '../Label';
import { colors, fontColors, fontSizes } from '@constants';

// todo: change bottom border color when form field is focused
// todo: add logic checking if value only consists of spaces
// todo: move value state upwards to parent? this component is getting too messy because the value state is here (setFormInfo, formInfoPropName, currentRestroomLocationIndex props)
// * https://www.youtube.com/watch?v=NT6FlJv8VoI

/* <OptionalTextField
  labelText={'Place name'}
  placeholder={'New York Public Library - Bryant Park'}
  initialValue={'Magnolia Bakery'}
  keyboardType={'email-address'}
/>; */

export type OptionalTextFieldHandle = {
  value: string;
  getValue: () => string;
  onFocus: () => void;
};

type OptionalTextFieldProps = {
  labelText?: string;
  placeholder: string;
  initialValue?: string;
  keyboardType?: KeyboardTypeOptions;
};

const OptionalTextField = forwardRef<OptionalTextFieldHandle, OptionalTextFieldProps>(
  ({ labelText, placeholder, initialValue = '', keyboardType = 'default' }, ref) => {
    // console.log('⭐️ OptionalTextField: ', labelText, value);
    const [value, setValue] = useState(''); // ! not sure if better to assign initialValue here right away
    const textInputRef = useRef<TextInput>(null);

    useEffect(() => {
      if (initialValue) {
        setValue(initialValue);
      }
    }, []);

    // todo: look more into this
    useImperativeHandle(ref, () => {
      return {
        value,
        getValue: () => value,
        onFocus: () => textInputRef.current?.focus(),
      };
    });

    return (
      <View style={styles.text_field_and_label_wrapper}>
        {labelText && <Label text={labelText} />}
        <TextInput
          ref={textInputRef}
          placeholder={placeholder}
          value={value}
          onChangeText={setValue}
          autoCorrect={false}
          keyboardType={keyboardType}
          placeholderTextColor={fontColors.GRAY_PLACEHOLDER}
          style={styles.text_field}
        />
      </View>
    );
  },
);

const styles = StyleSheet.create({
  text_field_and_label_wrapper: {
    marginHorizontal: 16,
    marginBottom: 24,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  text_field: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.GRAY_LINE_1,
    fontSize: fontSizes.body,
    // borderColor: 'red',
    // borderWidth: 5,
  },
  // text_field_and_label_wrapper: {
  //   marginHorizontal: 16,
  // },
  // text_field: {
  //   paddingVertical: 12,
  //   borderBottomWidth: 1,
  //   fontSize: fontSizes.body,
  //   // borderColor: 'red',
  //   // borderWidth: 5,
  // },
});

// export default memo(OptionalTextField); // works but commenting out
export default OptionalTextField;
