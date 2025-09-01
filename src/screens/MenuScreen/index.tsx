import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import Config from 'react-native-config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationProp, ParamListBase, RouteProp } from '@react-navigation/native';
import { Button, Heading, Label } from '@atoms';
import { Screen } from '@organisms';
import routes from '@routes';
import { colors, isProduction, TEMP_MENU_SCREEN_ITEMS } from '@constants';
import { useTranslation } from '@hooks';
import { version as appVersionNumber } from '../../../package.json';

interface MenuScreenProps {
  navigation: NavigationProp<ReactNavigation.RootParamList>;
  route: RouteProp<ParamListBase>;
}

const MenuScreen = ({ navigation }: MenuScreenProps): JSX.Element => {
  const { t } = useTranslation();

  const [selectedMeasurementSystem, setSelectedMeasurementSystem] = useState<'metric' | 'imperial' | null>(null);

  useEffect(() => {
    getStoredMeasurementSystem();
  }, []);

  const getStoredMeasurementSystem = async () => {
    try {
      const currentlyStoredMeasurementSystem = await AsyncStorage.getItem('measurement_system');
      if (currentlyStoredMeasurementSystem !== null) {
        setSelectedMeasurementSystem(currentlyStoredMeasurementSystem);
      }
    } catch (error) {
      console.warn('getStoredMeasurementSystem error:', error);
    }
  };

  const goToAdminStack = () => {
    navigation.navigate(routes.ADMIN_STACK);
  };

  const onPressMenuItem = (screenCode: string) => {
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
      default: // do nothing
        break;
    }
  };

  const onPressMeasurementSystemButton = async (measurementSystem: 'metric' | 'imperial') => {
    try {
      // check currently stored measurement system
      const currentlyStoredMeasurementSystem = await AsyncStorage.getItem('measurement_system');
      // if measurementSystem is same as stored value 'measurement_system', return
      if (currentlyStoredMeasurementSystem === measurementSystem) {
        return;
      }
      // set item to AsyncStorage
      await AsyncStorage.setItem('measurement_system', measurementSystem);
      setSelectedMeasurementSystem(measurementSystem); // set component state
    } catch (error) {
      console.warn('onPressMeasurementSystemButton error:', error);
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
              textStyle={styles.menu_item_text}
              buttonStyle={[styles.menu_item_button_wrapper, { borderTopWidth: index === 0 ? 1 : 0 }]}
            />
          );
        })}

        <View style={styles.distance_measurement_wrapper}>
          <Label text={t('menu_screen.distance_measurement_system')} wrapperStyle={styles.distance_measurement_label} />
          <View style={styles.distance_measurement_buttons_wrapper}>
            <Button
              text={t('menu_screen.metric')}
              buttonShapeType={'rectangle'}
              buttonSizeType={'small'}
              theme={selectedMeasurementSystem === 'metric' ? 'secondary' : 'white'}
              numberOfLines={2}
              onPress={() => onPressMeasurementSystemButton('metric')}
              textStyle={selectedMeasurementSystem === 'metric' && { fontWeight: 800 }}
              buttonStyle={styles.metric_button}
              overlayStyle={styles.metric_button}
            />
            <Button
              text={t('menu_screen.imperial')}
              buttonShapeType={'rectangle'}
              buttonSizeType={'small'}
              theme={selectedMeasurementSystem === 'imperial' ? 'secondary' : 'white'}
              numberOfLines={2}
              onPress={() => onPressMeasurementSystemButton('imperial')}
              textStyle={selectedMeasurementSystem === 'imperial' && { fontWeight: 800 }}
              buttonStyle={styles.imperial_button}
              overlayStyle={styles.imperial_button}
            />
          </View>
        </View>

        <Label text={t('menu_screen.version') + ' ' + appVersionNumber} wrapperStyle={styles.app_version_number_text} />
        {!isProduction && <Heading text={`ENV: ${Config.ENV}`} style={styles.staging_env_text} />}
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

  menu_item_button_wrapper: {
    justifyContent: 'flex-start',
    borderColor: colors.GRAY_LINE_1,
    borderBottomWidth: 1,
  },
  menu_item_text: {
    marginHorizontal: 8,
  },

  distance_measurement_wrapper: {
    marginTop: 48,
    marginHorizontal: 16,
    marginBottom: 24,
  },
  distance_measurement_label: {
    marginBottom: 12,
  },
  distance_measurement_buttons_wrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  metric_button: {
    borderTopLeftRadius: 30,
    borderBottomLeftRadius: 30,
  },
  imperial_button: {
    borderTopRightRadius: 30,
    borderBottomRightRadius: 30,
  },

  app_version_number_text: {
    margin: 16,
  },
  staging_env_text: {
    marginHorizontal: 16,
    color: 'red',
  },
});

export default MenuScreen;
