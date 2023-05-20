import React, { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { NavigationProp } from '@react-navigation/native';
import { useHeaderHeight } from '@react-navigation/elements';
// import { useLazyQuery } from '@apollo/client';
import { BottomButton, TextField } from '@molecules';
import { Screen } from '@organisms';
import routes from '@routes';
import { useTranslation } from '@hooks';

// const GET_ACCESS_STATUS = 'TEMP_QUERY';

interface LoginScreenProps {
  navigation: NavigationProp<ReactNavigation.RootParamList>;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const { t } = useTranslation();
  const headerHeight: number = useHeaderHeight();

  const [userInfo, setUserInfo] = useState({ username: '', password: '' });

  // const [getAccessStatus, { loading, error, data }] = useLazyQuery(GET_ACCESS_STATUS, {
  //   variables: { password: userInfo.password },
  //   // notifyOnNetworkStatusChange: true,
  //   // fetchPolicy: 'cache-first', //'cache-first' is default
  //   // defaultOptions: {},
  //   onCompleted: () => {
  //     // console.log('GET_ completed')
  //     if (data.status === 'granted') {
  //       navigation.navigate(routes.SUBMISSIONS);
  //     }
  //   },
  //   onError: () => {
  //     // error?.message && setErrorMessage(`GET_ error: ${error.message}`);
  //   },
  // });

  const onChangeText = (name: string, text: string) => {
    setUserInfo((prevInfo) => {
      return { ...prevInfo, [name]: text };
    });
  };

  const onLogin = () => {
    // console.log('onLogin userInfo:', JSON.stringify(userInfo, null, 2));
    // todo: add query logic here
    // getAccessStatus();
    const granted = true; // ! temp
    if (granted) {
      navigation.navigate(routes.SUBMISSIONS);
    }
  };

  return (
    <Screen style={styles.screen_wrapper}>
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
          // showErrorMessage={true}
          errorMessage={t('login_screen.password_error_message')}
          // secureTextEntry
          onChangeText={(text: string) => onChangeText('password', text)}
          // onBlur={onBlurPlaceNameField}
          onSubmitEditing={onLogin}
          // autoCapitalize={'words'}
        />
      </ScrollView>
      <KeyboardAvoidingView
        behavior={'padding'}
        keyboardVerticalOffset={headerHeight} // 12 + headerHeight -> add 12 to match 'marginTop: 12' of BottomButton
      >
        <BottomButton
          text={t('login_screen.login')}
          hideMarginBottom
          // isDisabled={userInfo.password.length === 0}
          onPress={onLogin}
        />
      </KeyboardAvoidingView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    // marginTop: 24,
    // borderColor: 'red',
    // borderWidth: 5,
  },
  vertical_scrollable_text_fields_content_wrapper: {
    paddingVertical: 24,
    // borderColor: 'green',
    // borderWidth: 5,
  },
  vertical_scrollable_text_fields_wrapper: {
    // flex: 1,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
});

export default LoginScreen;
