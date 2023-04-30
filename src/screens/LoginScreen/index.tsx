import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { NavigationProp } from '@react-navigation/native';
// import { useLazyQuery } from '@apollo/client';
import { BottomButton, TextField } from '@molecules';
import { Screen } from '@organisms';
import routes from '@routes';

// const GET_ACCESS_STATUS = 'TEMP_QUERY';

interface LoginScreenProps {
  navigation: NavigationProp<ReactNavigation.RootParamList>;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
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
    console.log('onLogin userInfo:', JSON.stringify(userInfo, null, 2));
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
          labelText={'Password'}
          placeholder={'1234'}
          value={userInfo.password}
          isRequiredField
          // showErrorMessage={true}
          errorMessage={'Required'}
          onChangeText={(text: string) => onChangeText('password', text)}
          // onBlur={onBlurPlaceNameField}
          // autoCapitalize={'words'}
        />
      </ScrollView>
      <BottomButton
        text={'Login'}
        // isDisabled={userInfo.password.length === 0}
        onPress={onLogin}
      />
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
