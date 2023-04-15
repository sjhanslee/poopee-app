import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon, Text } from '@atoms';

interface IconCounterProps {
  icon: string;
  count: number; // * trough urinal & private restroom features has no count
  isVisible: boolean;
}

const IconCounter: React.FC<IconCounterProps> = ({ icon = 'temp_square', count = 0, isVisible }) => {
  // console.log('IconCounter:', icon, count);
  if (!isVisible) {
    return null;
  }
  return (
    <View style={styles.feature_icon_and_count_wrapper}>
      <Icon icon={icon} iconStyle={styles.feature_icon} />
      {count > 0 && <Text style={styles.count_text}>{count}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  feature_icon_and_count_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12, // was 8
    // borderColor: 'red',
    // borderWidth: 1,
  },
  feature_icon: {
    // marginRight: 4,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  count_text: {
    marginLeft: 2, // was 4
  },
});

export default IconCounter;
