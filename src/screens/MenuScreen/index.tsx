import React from 'react';
import { Alert, ScrollView, StyleSheet } from 'react-native';
import Config from 'react-native-config';
import { Button, Heading } from '@atoms';
import { Screen } from '@organisms';
import routes from '@routes';
import { colors, isProduction, TEMP_MENU_SCREEN_ITEMS } from '@constants';
import { useTranslation } from '@hooks';
import { version as appVersionNumber } from '../../../package.json';

interface MenuScreenProps {
  navigation: any;
}

const MenuScreen = ({ navigation }: MenuScreenProps): JSX.Element => {
  const { t } = useTranslation();

  const goToAdminStack = () => {
    navigation.navigate(routes.ADMIN_STACK);
    // ! delete
    // const isLoggedIn = false;
    // navigation.navigate(isLoggedIn ? routes.ADMIN_STACK : routes.LOGIN);
  };

  const onPressMenuItem = (screenCode: string) => {
    // console.log('onPressMenuItem:', screenCode);
    switch (screenCode) {
      case 'admin':
        goToAdminStack();
        break;
      case 'contact_us':
        Alert.alert('For inquiries, please email us at poopeeapp@gmail.com');
        break;
      case 'settings':
        Alert.alert('Go to settings (not implemented yet)');
        break;
      // case 'open_image': // ! delete
      //   navigation.navigate(routes.VIEW_IMAGES, {
      //     images: ['https://poopee-image-bucket.s3.us-west-1.amazonaws.com/15%3A47%3A56.905Z-330225917.jpeg'],
      //     initialIndex: 0,
      //   });
      //   break;
      default: // do nothing
        break;
    }
  };

  return (
    <Screen style={styles.screen_wrapper}>
      <ScrollView
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        style={styles.vertical_scrollable_wrapper}
      >
        {TEMP_MENU_SCREEN_ITEMS.map((item, index) => {
          const { screenCode, icon } = item;
          return (
            <Button
              key={screenCode}
              text={t(`menu_screen.${screenCode}`)}
              iconLeft={icon}
              buttonShapeType={'rectangle'}
              buttonSizeType={'large'}
              theme={'white'}
              // showDefaultIconColor // todo: uncomment line after finding right icons for each general category
              onPress={() => onPressMenuItem(screenCode)}
              textStyle={styles.general_category_text}
              buttonStyle={[styles.general_category_button_wrapper, { borderTopWidth: index === 0 ? 1 : 0 }]}
            />
          );
        })}
        <Heading text={t('menu_screen.version') + ' ' + appVersionNumber} style={{ margin: 16 }} />
        {!isProduction && <Heading text={`ENV: ${Config.ENV}`} style={{ marginHorizontal: 16, color: 'red' }} />}
        {/* {!isProduction && (
          <Heading text={`ENV: ${Config.TEMP_LOG_ON_BUILD}`} style={{ marginHorizontal: 16, color: 'red' }} />
        )} */}
      </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {},

  vertical_scrollable_wrapper: {},
  vertical_scrollable_content_wrapper: {
    paddingVertical: 24,
  },

  general_category_button_wrapper: {
    justifyContent: 'flex-start',
    borderColor: colors.GRAY_LINE_1,
    borderBottomWidth: 1,
  },
  general_category_text: {
    marginHorizontal: 8,
    // borderColor: 'purple',
    // borderWidth: 1,
  },
});

export default MenuScreen;
