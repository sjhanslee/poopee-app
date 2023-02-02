import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { IconButton, Text } from '@atoms';
import { Screen } from '@organisms';
import { ListContent } from '@templates';
import MapContent from './MapContent';
import routes from '@routes';
import { TEMP_INITIAL_REGION, TEMP_USER_COORDINATES } from '@constants';
import { getPlaceFullName } from '@utils';

import { useQuery } from '@apollo/client';
import { GET_PENDING_PLACES } from '@gql';

// const TEMP_PLACE_ID = '63bbbb471fe55f61b726c044';

type SubmissionsScreenProps = {
  navigation: any;
};

const SubmissionsScreen = ({ navigation }: SubmissionsScreenProps) => {
  const [currentTab, setCurrentTab] = useState<'list' | 'map'>('list');
  const [submittedPlaces, setSubmittedPlaces] = useState([]);

  // * fetching data
  const { loading, error, data } = useQuery(GET_PENDING_PLACES, {
    onCompleted: () => {
      // console.log('SubmissionsScreen onCompleted completed', JSON.stringify(data, null, 2));
      setSubmittedPlaces(data.getPendingPlaces);
    },
    onError: () => {
      console.log('SubmissionsScreen onError', error);
    },
  });

  // * headerRight IconButton
  useEffect(() => {
    navigation.setOptions({
      // headerTitleContainerStyle: { borderColor: 'red', borderWidth: 5 },
      headerRight: () => (
        <IconButton
          icon={currentTab === 'map' ? 'list' : 'map'}
          showColorChange
          onPress={toggleCurrentTab}
          buttonStyle={{ marginRight: 4 }}
        />
      ),
    });
  }, [navigation, currentTab]);

  const toggleCurrentTab = () => {
    setCurrentTab((prevTab) => (prevTab === 'map' ? 'list' : 'map'));
  };

  const goToPendingPlaceDetailsScreen = (placeId: number, placeName: string) => {
    navigation.navigate(routes.PENDING_PLACE_DETAILS, { placeId, placeName });
  };

  const onPressPlaceCard = (place: any) => {
    const { _id, name, areaName } = place;
    const placeName = getPlaceFullName(name, areaName);
    goToPendingPlaceDetailsScreen(_id, placeName);
  };

  if (loading) {
    return (
      <Screen isContentCentered>
        <ActivityIndicator />
      </Screen>
    );
  }

  if (error) {
    <Screen isContentCentered>
      <Text>ERROR</Text>
    </Screen>;
  }

  return (
    <Screen style={styles.screen_wrapper}>
      {/* <Text>SubmissionsScreen</Text> */}

      <MapContent
        places={submittedPlaces}
        initialRegion={TEMP_INITIAL_REGION}
        // initialCoordinates={TEMP_USER_COORDINATES}
        isVisible={currentTab === 'map'}
        onPressPlaceCard={onPressPlaceCard}
      />
      <ListContent
        places={submittedPlaces}
        userCoordinates={TEMP_USER_COORDINATES}
        isVisible={currentTab === 'list'}
        isPendingSubmission
        ListHeaderComponent={() => (
          <View style={styles.list_header_wrapper}>
            <Text type={'label'}>{submittedPlaces.length} pending submissions</Text>
          </View>
        )}
        onPressPlaceCard={onPressPlaceCard}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
  },
  list_header_wrapper: {
    alignItems: 'center',
    marginBottom: 24,
  },
});

export default SubmissionsScreen;
