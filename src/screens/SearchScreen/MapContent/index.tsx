import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@components';
import routes from '@routes';

// todo: change all 'is___Visible' states to 'show___'
// todo: wip

interface MapContentProps {
  isVisible: boolean;
}

const MapContent = ({ isVisible }: MapContentProps) => {
  return (
    <View style={[styles.content_wrapper, { display: isVisible ? 'flex' : 'none' }]}>
      <Text type={'heading'}>MapContent</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  content_wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'dodgerblue',
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  screen_wrapper: {
    borderColor: 'red',
    borderWidth: 10,
    backgroundColor: 'dodgerblue',
  },
});

export default MapContent;
