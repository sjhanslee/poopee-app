import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Button, Screen } from '@components';
import routes from '@routes';

const MapScreen = ({ navigation }) => {
  return (
    <Screen isContentCentered style={styles.screen_wrapper}>
      <Text>MapScreen</Text>
      <Button
        title={'Add a new place'}
        onPress={() => navigation.navigate(routes.ADD_PLACE_STACK)}
        //buttonStyle
        //textStyle
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    borderColor: 'red',
    borderWidth: 5,
  },
});

export default MapScreen;
