import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { Button, IconButton, Screen, Text } from '@components';
import FormModal from './FormModal';
import routes from '@routes';

// todo: change all 'is___Visible' states to 'show___'

const MapScreen = ({ navigation }) => {
  const [showFormModal, setShowFormModal] = useState(false);

  const toggleFormModalVisibility = () => {
    setShowFormModal((prevState) => !prevState);
  };

  return (
    <Screen isContentCentered style={styles.screen_wrapper}>
      <Text>MapScreen</Text>
      <IconButton icon={'add'} onPress={toggleFormModalVisibility} buttonStyle={{ marginTop: 32 }} />
      {showFormModal && <FormModal isVisible={showFormModal} onClose={toggleFormModalVisibility} />}
    </Screen>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    // borderColor: 'blue',
    // borderWidth: 5,
  },
});

export default MapScreen;
