import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon } from '@components';
import { colors, defaultStyles } from '@constants';

type GenderAndFeatureIconProps = {
  icon: string;
  isPresent: boolean;
};

const GenderAndFeatureIcon = ({ icon, isPresent = false }: GenderAndFeatureIconProps) => {
  return (
    <View style={styles.icon_wrapper}>
      <Icon icon={icon} isSquare={false} />
      {!isPresent && <View style={styles.dark_background_wrapper} />}
    </View>
  );
};

const styles = StyleSheet.create({
  icon_wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 48,
    width: 48,
    borderRadius: 24,
    backgroundColor: colors.WHITE,
    ...defaultStyles.shadow_dark,
  },
  dark_background_wrapper: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    borderRadius: 24,
    // backgroundColor: colors.BLACK,
    backgroundColor: colors.DARK_GRAY,
    opacity: 0.5,
  },
});

export default GenderAndFeatureIcon;
