import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Text from '../Text';
import { fontColors } from '@constants';

// todo: find out if memo works here

interface LabelProps {
  title: string;
  textType?: 'label' | 'label_red' | 'label_large' | 'label_large_red'; // ! not sure if good practice
  isRequiredField?: boolean;
  marginTop?: number;
  marginBottom?: number;
  marginHorizontal?: number;
  numberOfLines?: number;
}

const Label = ({
  title,
  textType = 'label', // 'label', 'label_red' (fontSize: 16) / 'label_large', 'label_large_red' (fontSize: 24)
  isRequiredField = false,
  marginTop = 0, // 0, 40 // ! not sure if good practice to have margin props
  marginBottom = 24, // 0, 12, 24 // ! not sure if good practice to have margin props
  marginHorizontal = 16, // 0, 16
  numberOfLines = 1,
}: LabelProps) => {
  return (
    <View style={[styles.label_wrapper, { marginTop, marginBottom, marginHorizontal }]}>
      <Text type={textType} numberOfLines={numberOfLines} style={styles.label}>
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
    // borderColor: 'purple',
    // borderWidth: 5,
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
});

// export default memo(Label); // works but commenting out
export default Label;
