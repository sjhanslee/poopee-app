import { Text } from '@components';
import { defaultStyles } from '@constants';
import React from 'react';
import { StyleSheet, View } from 'react-native';

// todo: add icon-related code if necessary

interface KeywordProps {
  text?: string;
  icon?: string;
  isBoldText?: boolean;
  isFloating?: boolean;
  textStyle?: any;
  wrapperStyle?: any;
}

const Keyword = ({ text, icon, isBoldText = false, isFloating = false, textStyle, wrapperStyle }: KeywordProps) => {
  return (
    <View style={[styles.keyword_wrapper, isFloating && defaultStyles.shadow_dark, wrapperStyle]}>
      <Text excludeFontPadding style={[isBoldText && styles.bold_text, textStyle]}>
        {text}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  keyword_wrapper: {
    // paddingVertical: 2,
    paddingHorizontal: 6,
    backgroundColor: '#EAEAEA', // #F6F3F2 , #EAEAEA
    borderRadius: 100, //! should I find actually 1/2 value of width or height?
  },
  bold_text: {
    fontWeight: 'bold',
  },
});

export default Keyword;
