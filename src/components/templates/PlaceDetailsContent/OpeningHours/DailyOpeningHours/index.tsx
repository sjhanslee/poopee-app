import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@atoms';
import { useTranslation } from '@hooks';
import { fontColors } from '@constants';
import { DayNumber, TimeRanges } from '@types';

type DailyOpeningHoursProps = {
  dayNumber: DayNumber;
  // dayName: 'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday';  // ! delete
  timeRanges: TimeRanges;
  isToday?: boolean;
};

const DailyOpeningHours = ({ dayNumber, timeRanges, isToday = false }: DailyOpeningHoursProps) => {
  const { t } = useTranslation();

  const isTimeRangeNull = timeRanges === null;
  const isClosed = !isTimeRangeNull && timeRanges.length === 0;

  return (
    <View style={styles.daily_opening_hours_wrapper}>
      <Text style={[styles.day_text, isToday && { fontWeight: 800 }, isTimeRangeNull && { color: fontColors.RED }]}>
        {t(`opening_hours.days.${dayNumber}`)}
      </Text>
      <View style={styles.daily_time_ranges_wrapper}>
        {isTimeRangeNull && (
          <Text style={[styles.time_range_text, isToday && { fontWeight: 800 }, { color: fontColors.RED }]}>
            {t('opening_hours.null')}
          </Text>
        )}
        {isClosed && (
          <Text style={[styles.time_range_text, isToday && { fontWeight: 800 }]}>{t('opening_hours.closed')}</Text>
        )}
        {timeRanges?.map((timeRange, index) => {
          const { openTime, closeTime } = timeRange;
          const isOpenAllDay = openTime === '00:00' && closeTime === '24:00';
          return (
            <Text key={index} style={[styles.time_range_text, isToday && { fontWeight: 800 }]}>
              {isOpenAllDay ? t('opening_hours.open_24_hours') : openTime + ' – ' + closeTime}
            </Text>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  daily_opening_hours_wrapper: {
    flexDirection: 'row',
    marginVertical: 4,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  daily_time_ranges_wrapper: {
    flex: 1,
    // borderColor: 'dodgerblue',
    // borderWidth: 1,
  },
  day_text: {
    width: 120, // ! temp
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  time_range_text: {
    // borderColor: 'purple',
    // borderWidth: 1,
  },
});

export default DailyOpeningHours;

// const renderDayText = (dayNumber: number) => {
//   switch (dayNumber) {
//     case 0:
//       return 'Sunday';
//     // return 'Sun';
//     case 1:
//       return 'Monday';
//     // return 'Mon';
//     case 2:
//       return 'Tuesday';
//     // return 'Tue';
//     case 3:
//       return 'Wednesday';
//     // return 'Wed';
//     case 4:
//       return 'Thursday';
//     // return 'Thu';
//     case 5:
//       return 'Friday';
//     // return 'Fri';
//     case 6:
//       return 'Saturday';
//     // return 'Sat';
//     default: // do nothing
//       break;
//   }
// };

// const renderOpeningHours = (openTime: string, closeTime: string) => {
//   // const amOrPm =
//   return `${openTime} ~ ${closeTime}`;
// };
