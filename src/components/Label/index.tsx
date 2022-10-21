import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Text from '../Text';
import { fontColors } from '@constants';

// todo: find out if memo works here

interface LabelProps {
  title: string;
  textType?: 'label' | 'label_large'; // ! not sure if good practice
  isRequiredField?: boolean;
  isRedText?: boolean;
  marginTop?: number;
  marginHorizontal?: number;
  numberOfLines?: number;
  wrapperStyle?: any;
}

const Label = ({
  title,
  textType = 'label', // 'label' (fontSize: 16) / 'label_large' (fontSize: 24)
  isRequiredField = false,
  isRedText = false,
  numberOfLines = 2,
  wrapperStyle,
}: LabelProps) => {
  return (
    <View style={[styles.label_wrapper, wrapperStyle]}>
      <Text type={textType} numberOfLines={numberOfLines} style={[styles.label, isRedText && styles.label_red]}>
        {title}
      </Text>
      {isRequiredField && (
        <Text type={textType} style={styles.label_asterisk}>
          *
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  label_wrapper: {
    flex: 1,
    flexDirection: 'row',
    // borderColor: 'red',
    // borderWidth: 10,
  },
  label: {
    // borderColor: 'green',
    // borderWidth: 1,
  },
  label_asterisk: {
    marginLeft: 4,
    color: fontColors.RED,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  label_red: {
    color: fontColors.RED,
  },
});

// export default memo(Label); // works but commenting out
export default Label;
