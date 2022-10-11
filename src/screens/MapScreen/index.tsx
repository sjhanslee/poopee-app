import React, { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { Button, IconButton, Screen } from '@components';
import FormModal from './FormModal';
import routes from '@routes';

const MapScreen = ({ navigation }) => {
  const [isFormModalVisible, setIsFormModalVisible] = useState(false);

  const toggleFormModalVisibility = () => {
    setIsFormModalVisible(!isFormModalVisible);
  };

  return (
    <Screen isContentCentered style={styles.screen_wrapper}>
      <Text>MapScreen</Text>
      {/* <IconButton icon={'add'} buttonShapeType={'rounded'} buttonType={'contained'} />
      <IconButton icon={'add'} buttonShapeType={'rounded'} buttonType={'outlined'} />
      <IconButton icon={'add'} buttonShapeType={'rounded'} buttonType={'text'} />
      <IconButton icon={'add'} buttonShapeType={'rounded_corners'} buttonType={'contained'} />
      <IconButton icon={'add'} buttonShapeType={'rounded_corners'} buttonType={'outlined'} />
      <IconButton icon={'add'} buttonShapeType={'rounded_corners'} buttonType={'text'} />
      <IconButton icon={'add'} buttonShapeType={'rectangle'} buttonType={'contained'} />
      <IconButton icon={'add'} buttonShapeType={'rectangle'} buttonType={'outlined'} />
      <IconButton icon={'add'} buttonShapeType={'rectangle'} buttonType={'text'} /> */}
      <Button
        title={'Add a new place'}
        iconLeft={'add'}
        onPress={() => navigation.navigate(routes.ADD_PLACE_STACK)}
        buttonStyle={{ marginVertical: 32 }}
        buttonShapeType={'rounded_corners'}
      />
      <Button
        title={'Add a new place'}
        iconLeft={'add'}
        onPress={toggleFormModalVisibility}
        buttonStyle={{ marginTop: 32 }}
        //textStyle
      />
      {isFormModalVisible && <FormModal isVisible={isFormModalVisible} hideModal={toggleFormModalVisibility} />}
    </Screen>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    borderColor: 'blue',
    borderWidth: 5,
  },
});

export default MapScreen;
