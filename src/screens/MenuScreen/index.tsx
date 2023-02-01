import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { Button } from '@atoms';
import { Screen } from '@organisms';
import routes from '@routes';
import { colors } from '@constants';

type MenuScreenProps = {
  navigation: any;
};

const MenuScreen = ({ navigation }: MenuScreenProps) => {
  const goToSubmissionsStack = () => {
    navigation.navigate(routes.SUBMISSIONS_STACK);
  };

  const onPressReviewSubmissions = () => {
    goToSubmissionsStack();
  };

  return (
    <Screen style={styles.screen_wrapper}>
      <Text>MenuScreen</Text>
      <ScrollView
      // contentContainerStyle={{ borderColor: 'blue', borderWidth: 5 }}
      // style={{ borderColor: 'red', borderWidth: 5 }}
      >
        <Button
          text={'Submissions Review'}
          iconLeft={'gray_square'}
          buttonShapeType={'rectangle'}
          onPress={onPressReviewSubmissions}
          buttonStyle={{ justifyContent: 'flex-start', backgroundColor: colors.GRAY_LINE_1 }}
        />
      </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {},
});

export default MenuScreen;
