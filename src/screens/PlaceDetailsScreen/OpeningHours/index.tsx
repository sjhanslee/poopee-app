import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Badge, Button, Icon } from '@components';
import WeeklyOpeningHours from './WeeklyOpeningHours';

type OpeningHoursProps = {
  openStatus: 'opens_soon' | 'open' | 'closes_soon' | 'closed' | 'temporarily_closed';
  openingHours: any[];
  // openingHours: {openTime: string, closeTime: string}[];
};

const OpeningHours = ({ openStatus, openingHours }: OpeningHoursProps) => {
  const [showWeeklyOpeningHours, setShowWeeklyOpeningHours] = useState(true);

  const toggleWeeklyOpeningHoursVisibilityState = () => {
    setShowWeeklyOpeningHours((prevState) => !prevState);
  };

  return (
    <View style={styles.opening_hours_wrapper}>
      <View style={styles.opening_hours_top_wrapper}>
        <Icon icon={'clock'} iconStyle={styles.icon_left} />
        <Badge
          text={openStatus}
          isFloating
          //  textStyle={} // ! change text color dynamically
          wrapperStyle={styles.badge_open_status}
        />
        <Button
          text={'Sun 10AM - 11PM'} // todo: work on this
          iconRight={showWeeklyOpeningHours ? 'chevron_up' : 'chevron_down'}
          buttonType={'text'}
          onPress={toggleWeeklyOpeningHoursVisibilityState}
          // buttonStyle={{ borderColor: 'blue', borderWidth: 5 }}
        />
      </View>

      {showWeeklyOpeningHours && <WeeklyOpeningHours openingHours={openingHours} />}
    </View>
  );
};

const styles = StyleSheet.create({
  opening_hours_wrapper: {
    marginBottom: 16,
    borderColor: 'red',
    borderWidth: 5,
  },
  opening_hours_top_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: 'orange',
    borderWidth: 5,
  },
  badge_open_status: {
    marginRight: 24,
  },
  icon_left: {
    marginRight: 16,
  },
});

export default OpeningHours;
