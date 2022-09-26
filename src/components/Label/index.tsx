import React from 'react';
import { StyleSheet, View } from 'react-native';
import Text from '../Text';
import { fontColors } from '@constants';

interface LabelProps {
  title: string;
  textType?: string;
  isRequiredField?: boolean;
  marginBottom?: number;
  marginHorizontal?: number;
}

const Label = ({
  title,
  textType = 'label', // 'label', 'label_red' (fontSize: 20) / 'label_large', 'label_large_red' (fontSize: 24)
  isRequiredField = false,
  marginHorizontal = 16, // 0, 16
  marginBottom = 24, // 0, 12, 24
}: LabelProps) => {
  return (
    <View style={[styles.label_wrapper, { marginBottom, marginHorizontal }]}>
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
