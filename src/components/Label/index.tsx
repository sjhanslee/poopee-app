import React from 'react';
import { StyleSheet, View } from 'react-native';
import Text from '../Text';
import { fontColors } from '@constants';

interface LabelProps {
  title: string;
  textType?: 'label' | 'label_red' | 'label_large' | 'label_large_red'; // ! not sure if good practice
  isRequiredField?: boolean;
  marginTop?: number;
  marginBottom?: number;
  marginHorizontal?: number;
}

const Label = ({
  title,
  textType = 'label', // 'label', 'label_red' (fontSize: 20) / 'label_large', 'label_large_red' (fontSize: 24)
  isRequiredField = false,
  marginTop = 0, // 0, 40 // ! not sure if good practice to have margin props
  marginBottom = 24, // 0, 12, 24 // ! not sure if good practice to have margin props
  marginHorizontal = 16, // 0, 16
}: LabelProps) => {
  return (
    <View style={[styles.label_wrapper, { marginTop, marginBottom, marginHorizontal }]}>
      <Text type={textType} style={styles.label}>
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
    flexDirection: 'row',
    // marginBottom: 12,
    // borderColor: 'purple',
    // borderWidth: 1,
  },
  label: {
    marginRight: 4,
  },
  label_asterisk: {
    color: fontColors.RED,
  },
});

export default Label;
