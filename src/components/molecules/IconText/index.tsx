import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon, Text } from '@atoms';
// import { colors } from '@constants';

interface IconTextProps {
  icon: string;
  text: string;
}

const IconText: React.FC<IconTextProps> = ({ icon = 'temp_square', text = 'default_text' }) => {
  return (
    <View style={styles.icon_text_wrapper}>
      <Icon icon={icon} iconSize={40} iconStyle={styles.icon} />
      <Text numberOfLines={3} style={styles.text}>
        {text}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  icon_text_wrapper: {
    alignItems: 'center',
    width: 110,
    paddingVertical: 12,
    paddingHorizontal: 6,
    // borderColor: colors.GRAY_LINE_1, // ! temp
    // borderWidth: 1, // ! temp
  },
  icon: {
    marginBottom: 8,
  },
  text: {
    textAlign: 'center',
  },
});

export default IconText;
