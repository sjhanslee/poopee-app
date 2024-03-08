import React, { useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, ScrollView, StyleSheet } from 'react-native';
import { NavigationProp } from '@react-navigation/native';
import { useHeaderHeight } from '@react-navigation/elements';
import Config from 'react-native-config';
import { BottomButton, TextField } from '@molecules';
import { Screen } from '@organisms';
import routes from '@routes';
import { useTranslation } from '@hooks';
import { isProduction } from '@constants';

// const GET_ACCESS_STATUS = 'TEMP_QUERY';

interface LoginScreenProps {
  navigation: NavigationProp<ReactNavigation.RootParamList>;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const { t } = useTranslation();
  const headerHeight: number = useHeaderHeight();

  const [userInfo, setUserInfo] = useState({ username: '', password: '' });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessageType, setErrorMessageType] = useState<
    'password_required' | 'incorrect_password' | 'unexpected_response_status' | null
  >(null);

  const errorMessageText: string | undefined =
    errorMessageType === 'password_required'
      ? t('login_screen.error_message_password_required')
      : errorMessageType === 'incorrect_password'
      ? t('login_screen.error_message_incorrect_password')
      : errorMessageType === 'unexpected_response_status'
      ? t('login_screen.error_message_unexpected_response_status')
      : undefined;

  const onChangeText = (name: string, text: string) => {
    setUserInfo((prevInfo) => {
      return { ...prevInfo, [name]: text };
    });
  };

  const onLogin = () => {
    // * if password is blank, show error message and return
    if (!userInfo.password) {
      setErrorMessageType('password_required');
      return;
    }

    setIsLoading(true);
    fetch(`${Config.BASE_URL}/tempauth`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ password: userInfo.password }),
    })
      .then((response) => {
        // console.log('response:', JSON.stringify(response, null, 2));
        if (response.status === 200) {
          // * Password is correct (status 200)
          navigation.navigate(routes.ADMIN);
          setErrorMessageType(null);
        } else if (response.status === 401) {
          // * Password is incorrect (status 401)
          setErrorMessageType('incorrect_password');
        } else {
          // * Handle other response statuses if needed
          setErrorMessageType('unexpected_response_status');
        }
      })
      .catch((error) => {
        Alert.alert(
          isProduction
            ? t('common.error_alert_message')
            : `LoginScreen onLogin error: ${error?.message} | ${error?.networkError?.result?.errors[0].message}`,
        );
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <Screen style={styles.screen_wrapper}>
      {isLoading && <ActivityIndicator style={styles.activity_indicator} />}
      <ScrollView
        contentContainerStyle={styles.vertical_scrollable_text_fields_content_wrapper}
        style={styles.vertical_scrollable_text_fields_wrapper}
      >
        {/* <TextField
          labelText={'Username'}
          placeholder={'dennis'}
          value={userInfo.username}
          isRequiredField
          // showErrorMessage={true}
          errorMessage={'Required'}
          onChangeText={(text: string) => onChangeText('username', text)}
          // onBlur={onBlurPlaceNameField}
          // autoCapitalize={'words'}
        /> */}
        <TextField
          labelText={t('login_screen.password')}
          placeholder={t('login_screen.password_placeholder')}
          value={userInfo.password}
          isRequiredField
          showErrorMessage={errorMessageType !== null}
          errorMessage={errorMessageText}
          secureTextEntry
          onChangeText={(text: string) => onChangeText('password', text)}
          // onBlur={onBlurPlaceNameField}
          onSubmitEditing={onLogin}
          autoCapitalize={'none'}
          autoFocus // ! delete?
        />
      </ScrollView>
      <KeyboardAvoidingView
        behavior={'padding'}
        keyboardVerticalOffset={headerHeight} // 12 + headerHeight -> add 12 to match 'marginTop: 12' of BottomButton
      >
        <BottomButton
          text={isLoading ? t('login_screen.logging_in') : t('login_screen.login')}
          hideMarginBottom
          isDisabled={userInfo.password.length === 0}
          showErrorMessageOnPress
          onPress={onLogin}
        />
      </KeyboardAvoidingView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    // marginTop: 24,
  },
  vertical_scrollable_text_fields_content_wrapper: {
    paddingVertical: 24,
  },
  vertical_scrollable_text_fields_wrapper: {
    // flex: 1,
  },

  activity_indicator: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
});

export default LoginScreen;
