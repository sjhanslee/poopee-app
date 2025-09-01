import React from 'react';
import { ActivityIndicator, Alert, StyleSheet } from 'react-native';
import { useQuery } from '@apollo/client';
import { Button, Text } from '@atoms';
import { Screen } from '@organisms';
import { PlaceDetailsContent } from '@templates';
import { GET_PLACE } from '@gql';
import { colors, isProduction } from '@constants';
import { useTranslation } from '@hooks';

// todo: work on top images flatlist

interface PlaceDetailsScreenProps {
  //
}

const PlaceDetailsScreen = ({ navigation, route }) => {
  const { t } = useTranslation();

  const { placeBasicInfo } = route.params;
  const { _id } = placeBasicInfo;

  const { loading, error, data, refetch } = useQuery(GET_PLACE, {
    variables: { getPlaceId: _id },
    fetchPolicy: 'no-cache', // ! temp
    onCompleted: () => {
    },
    onError: () => {
      Alert.alert(
        isProduction
          ? t('common.error_alert_message')
          : `PlaceDetailsScreen onError: ${error?.message} | ${error?.networkError?.result?.errors[0].message}`,
      );
    },
  });

  const onPressTryAgain = () => {
    refetch()
      .then(() => {})
      .catch((err) => {
        Alert.alert(
          isProduction
            ? t('common.error_alert_message')
            : `PlaceDetailsScreen refetch error: ${err?.message} | ${err?.networkError?.result?.errors[0].message}`,
        );
      });
  };

  // const { id, floors, openStatus, openingHours, items, notes } = detailedPlaceInfo;

  if (loading) {
    return (
      <Screen isContentCentered>
        <ActivityIndicator />
      </Screen>
    );
  }

  if (error) {
    return (
      <Screen isContentCentered>
        <Text>Error</Text>
        <Button text={t('common.try_again')} onPress={onPressTryAgain} />
      </Screen>
    );
  }

  return <PlaceDetailsContent place={{ ...data.getPlace, ...placeBasicInfo }} />;
};

const styles = StyleSheet.create({});

export default PlaceDetailsScreen;
