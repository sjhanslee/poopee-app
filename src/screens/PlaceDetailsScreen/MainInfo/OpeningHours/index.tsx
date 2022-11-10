import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Badge, Button, Icon } from '@components';
import DailyOpeningHours from './DailyOpeningHours';
import { colors, MIDNIGHT, ONE_MINUTE_BEFORE_MIDNIGHT } from '@constants';

type OpeningHoursProps = {
  openStatus: 'opens_soon' | 'open' | 'closes_soon' | 'closed' | 'temporarily_closed' | 'permanently_closed';
  openingHours: any[];
  // openingHours: {openTime: string, closeTime: string}[];
};

const OpeningHours = ({ openStatus, openingHours }: OpeningHoursProps) => {
  const [showWeeklyOpeningHours, setShowWeeklyOpeningHours] = useState(false);

  const toggleWeeklyOpeningHoursVisibilityState = () => {
    setShowWeeklyOpeningHours((prevState) => !prevState);
  };

  const getDay = (dayNumber: number) => {
    switch (dayNumber) {
      case 0:
        return 'sunday';
      case 1:
        return 'monday';
      case 2:
        return 'tuesday';
      case 3:
        return 'wednesday';
      case 4:
        return 'thursday';
      case 5:
        return 'friday';
      case 6:
        return 'saturday';
      default: // do nothing
        break;
    }
  };

  // todo: need to make this function more advanced (consider 24-hour time, am/pm, language, etc.)
  const getFormattedOpeningHours = (openTime: string, closeTime: string) => {
    // const amOrPm =
    return `${openTime} - ${closeTime}`;
  };

  const getFormattedDayAndOpeningHours = () => {
    // console.log('✅ getFormattedDayAndOpeningHours');
    const formattedDayAndOpeningHours = openingHours?.map((day, dayIndex, daysArray) => {
      const { dayNumber, timeRanges } = day;

      // * formatting time ranges for each day
      const formattedTimeRanges = timeRanges.map((timeRange, timeRangeIndex, timeRangesArray) => {
        const { openTime, closeTime } = timeRange;

        // * opens at midnight, but also was open until midnight the previous day (i.e. opens all night)
        const opensAtMidnight = openTime === MIDNIGHT;
        if (opensAtMidnight) {
          const previousDayIndex = dayIndex === 0 ? 6 : dayIndex - 1;
          const timeRangesForPreviousDay = daysArray[previousDayIndex]?.timeRanges;
          const lastCloseTimeForPreviousDay = timeRangesForPreviousDay[timeRangesForPreviousDay?.length - 1]?.closeTime;
          const wasOpenPreviousDayUntilMidnight = lastCloseTimeForPreviousDay === ONE_MINUTE_BEFORE_MIDNIGHT;
          if (wasOpenPreviousDayUntilMidnight) {
            const isOnlyTimeRangeOfDay = timeRangesArray.length === 1;
            if (isOnlyTimeRangeOfDay) {
              return 'closed_1';
            }
            return; // * timeRange becomes 'null' (still in the array)
          }
        }

        // * is open until midnight, but also opens at midnight the next day (i.e. opens all night)
        const isOpenUntilMidnight = closeTime === ONE_MINUTE_BEFORE_MIDNIGHT;
        if (isOpenUntilMidnight) {
          const nextDayIndex = dayIndex === 6 ? 0 : dayIndex + 1;
          const firstTimeRangeForNextDay = daysArray[nextDayIndex]?.timeRanges[0];
          const opensNextDayAtMidnight = firstTimeRangeForNextDay?.openTime === MIDNIGHT;
          if (opensNextDayAtMidnight) {
            return getFormattedOpeningHours(openTime, firstTimeRangeForNextDay?.closeTime);
          }
        }

        // * default
        return getFormattedOpeningHours(openTime, closeTime);
      });

      // console.log('formattedTimeRanges:', JSON.stringify(formattedTimeRanges, null, 2));
      // todo: refactor this object
      return {
        dayName: getDay(dayNumber),
        timeRanges: !timeRanges.length ? ['closed_2'] : formattedTimeRanges,
      };
    });

    // console.log('formattedDayAndOpeningHours:', JSON.stringify(formattedDayAndOpeningHours, null, 2));
    return formattedDayAndOpeningHours;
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
          // buttonType={'text'}
          onPress={toggleWeeklyOpeningHoursVisibilityState}
          // buttonStyle={{ borderColor: 'blue', borderWidth: 1 }}
        />
      </View>

      {showWeeklyOpeningHours && (
        <View style={styles.weekly_opening_hours_wrapper}>
          {getFormattedDayAndOpeningHours()?.map((day) => {
            const { dayName, timeRanges } = day;
            return <DailyOpeningHours key={dayName} dayName={dayName} timeRanges={timeRanges} />;
          })}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  opening_hours_wrapper: {
    marginBottom: 16,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  opening_hours_top_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderColor: 'orange',
    // borderWidth: 1,
  },
  badge_open_status: {
    marginRight: 24,
    // marginRight: 16,
  },
  icon_left: {
    marginRight: 16,
  },
  weekly_opening_hours_wrapper: {
    // marginTop: 16, // 8
    marginLeft: 40,
    // borderColor: 'yellow',
    // borderWidth: 1,
    // backgroundColor: colors.GRAY_LINE_1,
  },
});

export default OpeningHours;
