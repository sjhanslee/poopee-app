import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Badge, Button, Icon } from '@atoms';
import DailyOpeningHours from './DailyOpeningHours';
import { colors, FIFTEEN_MINUTES, /* MIDNIGHT, ONE_MINUTE_BEFORE_MIDNIGHT, */ TWENTY_FOUR_HOURS } from '@constants';
import { useTranslation } from '@hooks';
import { CurrentTime, OpenStatus, OpeningHours as OpeningHoursType } from '@types';
import { getCurrentTime, getTimeDifference } from '@utils';

type OpeningHoursProps = {
  openingHours: OpeningHoursType;
  // openingHours: {openTime: string, closeTime: string}[];
};

const OpeningHours = ({ openingHours }: OpeningHoursProps) => {
  const { t } = useTranslation();

  const [showWeeklyOpeningHours, setShowWeeklyOpeningHours] = useState(false);
  const [openStatus, setOpenStatus] = useState<OpenStatus | null>(null);
  const [shownDayAndTimeRange, setShownDayAndTimeRange] = useState({
    dayNumber: 0,
    openTime: '00:00', // '10:00', if closed -> '', if open 24 hours -> '00:00'
    closeTime: '00:00', // '22:00' if closed -> '' if open 24 hours -> '00:00' or '24:00'
  });
  const [currentTime, setCurrentTime] = useState<CurrentTime>({ day: null, time: null });

  const { day: currentDay, time: currTime } = currentTime;

  const timeRangesForYesterday = openingHours.days[currentDay === 0 ? 6 : currentDay - 1]?.timeRanges ?? null; // { openTime: '00:00', closeTime: '00:00' } OR null;
  const finalTimeRangeForYesterday =
    timeRangesForYesterday !== null ? timeRangesForYesterday[timeRangesForYesterday.length - 1] : null;
  const isPlaceOpenPastMidnightFromYesterday =
    finalTimeRangeForYesterday?.openTime > finalTimeRangeForYesterday?.closeTime;

  const timeRangesForToday = openingHours?.days[currentDay]?.timeRanges ?? null; // { openTime: '00:00', closeTime: '00:00' } OR null
  const isClosedToday = timeRangesForToday !== null && timeRangesForToday.length === 0;
  const hasTwoOrMoreTimeRangesForToday = timeRangesForToday !== null && timeRangesForToday.length > 1;
  const firstTimeRangeForToday = timeRangesForToday !== null ? timeRangesForToday[0] : null;
  const secondTimeRangeForToday = timeRangesForToday !== null ? timeRangesForToday[1] : null;

  const timeRangesForTomorrow = openingHours.days[currentDay === 6 ? 0 : currentDay + 1]?.timeRanges ?? null; // { openTime: '00:00', closeTime: '24:00' }
  const isClosedTomorrow = timeRangesForTomorrow !== null && timeRangesForTomorrow.length === 0;
  const firstTimeRangeForTomorrow = timeRangesForTomorrow !== null ? timeRangesForTomorrow[0] : null;

  const isOpenAllDay = shownDayAndTimeRange.openTime === '00:00' && shownDayAndTimeRange.closeTime === '24:00';

  // * get current time
  useEffect(() => {
    const { day, time } = getCurrentTime('opening_hours');
    setCurrentTime({ day, time });
  }, []);

  // * get open statuses only if none of the timeRanges are  null
  // * also gets open status text again when admin closes review form modal after updating opening hours
  useEffect(() => {
    if (timeRangesForYesterday !== null && timeRangesForToday !== null) {
      getOpenStatus();
    }
  }, [timeRangesForYesterday, timeRangesForToday]);

  const toggleWeeklyOpeningHoursVisibilityState = () => {
    setShowWeeklyOpeningHours((prevState) => !prevState);
  };

  // todo: refactor 2/26/2024
  const getOpenStatus = () => {
    // * if place is open past midnight from yesterday's final time range & isn't closed yet
    if (isPlaceOpenPastMidnightFromYesterday && currTime < finalTimeRangeForYesterday.closeTime) {
      setShownDayAndTimeRange({
        dayNumber: currentDay === 0 ? 6 : currentDay - 1,
        openTime: finalTimeRangeForYesterday.openTime,
        closeTime: finalTimeRangeForYesterday.closeTime,
      });
      if (getTimeDifference(currTime, finalTimeRangeForYesterday.closeTime) <= FIFTEEN_MINUTES) {
        // if place closes within 15min
        return setOpenStatus('closes_soon');
      }
      return setOpenStatus('open'); // if place doesn't close within 15min
    }

    // * if place is closed for the day
    if (isClosedToday) {
      setShownDayAndTimeRange({ dayNumber: currentDay, openTime: '', closeTime: '' });
      return setOpenStatus('closed');
    }

    // * if place is open more than once for the day
    if (hasTwoOrMoreTimeRangesForToday) {
      // * 1️⃣ before first openTime
      if (currTime < firstTimeRangeForToday.openTime) {
        setShownDayAndTimeRange({
          dayNumber: currentDay,
          openTime: firstTimeRangeForToday.openTime,
          closeTime: firstTimeRangeForToday.closeTime,
        });
        // if place opens within 15min
        if (getTimeDifference(currTime, firstTimeRangeForToday.openTime) <= FIFTEEN_MINUTES) {
          return setOpenStatus('opens_soon');
        }
        return setOpenStatus('closed'); // if place doesn't open within 15min
      } else if (firstTimeRangeForToday.openTime <= currTime && currTime < firstTimeRangeForToday.closeTime) {
        // * 2️⃣ during first opening hours
        setShownDayAndTimeRange({
          dayNumber: currentDay,
          openTime: firstTimeRangeForToday.openTime,
          closeTime: firstTimeRangeForToday.closeTime,
        });
        if (getTimeDifference(currTime, firstTimeRangeForToday.closeTime) <= FIFTEEN_MINUTES) {
          // if place closes within 15min
          return setOpenStatus('closes_soon');
        }
        return setOpenStatus('open'); // if place doesn't close within 15min
      } else if (firstTimeRangeForToday.closeTime <= currTime && currTime < secondTimeRangeForToday.openTime) {
        // * 3️⃣ after first closeTime, before second openTime
        setShownDayAndTimeRange({
          dayNumber: currentDay,
          openTime: secondTimeRangeForToday.openTime,
          closeTime: secondTimeRangeForToday.closeTime,
        });
        // if place opens again within 15min
        if (getTimeDifference(currTime, secondTimeRangeForToday.openTime) <= FIFTEEN_MINUTES) {
          return setOpenStatus('opens_soon');
        }
        return setOpenStatus('closed'); // if place doesn't open again within 15min
      } else if (secondTimeRangeForToday.openTime <= currTime && currTime < secondTimeRangeForToday.closeTime) {
        // * 4️⃣ during second opening hours
        setShownDayAndTimeRange({
          dayNumber: currentDay,
          openTime: secondTimeRangeForToday.openTime,
          closeTime: secondTimeRangeForToday.closeTime,
        });
        if (getTimeDifference(currTime, secondTimeRangeForToday.closeTime) <= FIFTEEN_MINUTES) {
          // if place closes again within 15min
          return setOpenStatus('closes_soon');
        }
        return setOpenStatus('open'); // if place doesn't close again within 15min
      } else if (secondTimeRangeForToday.openTime > secondTimeRangeForToday.closeTime) {
        // * 5️⃣ if place is open past midnight
        setShownDayAndTimeRange({
          dayNumber: currentDay,
          openTime: secondTimeRangeForToday.openTime,
          closeTime: secondTimeRangeForToday.closeTime,
        });
        const closeHourPlusTwentyFourHours =
          Number(secondTimeRangeForToday.closeTime.split(':')[0]) + TWENTY_FOUR_HOURS;
        const reformattedCloseTime =
          closeHourPlusTwentyFourHours + ':' + secondTimeRangeForToday.closeTime.split(':')[1]; // closeTime + 24
        if (getTimeDifference(currTime, reformattedCloseTime) <= FIFTEEN_MINUTES) {
          // if place closes again within 15min
          return setOpenStatus('closes_soon');
        }
        return setOpenStatus('open'); // if place doesn't close again within 15min
      } else {
        // * 6️⃣ after second closeTime
        setShownDayAndTimeRange({
          dayNumber: currentDay,
          openTime: secondTimeRangeForToday.openTime,
          closeTime: secondTimeRangeForToday.closeTime,
        });
        return setOpenStatus('closed'); // closed for the day
      }
    }

    // * standard, place has one time range for the day
    setShownDayAndTimeRange({
      dayNumber: currentDay,
      openTime: firstTimeRangeForToday.openTime,
      closeTime: firstTimeRangeForToday.closeTime,
    });
    // * open 24 hours
    if (firstTimeRangeForToday.openTime === '00:00' && firstTimeRangeForToday.closeTime === '24:00') {
      // if it's closed tomorrow and there's less than 15 minutes until midnight
      if (isClosedTomorrow && getTimeDifference(currTime, firstTimeRangeForToday.closeTime) <= FIFTEEN_MINUTES) {
        return setOpenStatus('closes_soon');
      }
      if (getTimeDifference(currTime, firstTimeRangeForTomorrow?.closeTime) <= FIFTEEN_MINUTES) {
        return setOpenStatus('closes_soon');
      }
      return setOpenStatus('open');
    }
    // * 1️⃣ before openTime
    if (currTime < firstTimeRangeForToday.openTime) {
      // if place opens within 15min
      if (getTimeDifference(currTime, firstTimeRangeForToday.openTime) <= FIFTEEN_MINUTES) {
        return setOpenStatus('opens_soon');
      }
      return setOpenStatus('closed'); // if place doesn't open within 15min
    } else if (firstTimeRangeForToday.openTime <= currTime && currTime < firstTimeRangeForToday.closeTime) {
      // * 2️⃣ during opening hours
      if (getTimeDifference(currTime, firstTimeRangeForToday.closeTime) <= FIFTEEN_MINUTES) {
        // if place closes within 15min
        return setOpenStatus('closes_soon');
      }
      return setOpenStatus('open'); // if place doesn't close within 15min
    } else if (firstTimeRangeForToday.openTime > firstTimeRangeForToday.closeTime) {
      // * 3️⃣ if place is open past midnight
      const closeHourPlusTwentyFourHours = Number(firstTimeRangeForToday.closeTime.split(':')[0]) + TWENTY_FOUR_HOURS;
      const reformattedCloseTime = closeHourPlusTwentyFourHours + ':' + firstTimeRangeForToday.closeTime.split(':')[1]; // closeTime + 24
      if (getTimeDifference(currTime, reformattedCloseTime) <= FIFTEEN_MINUTES) {
        // if place closes within 15min
        return setOpenStatus('closes_soon');
      }
      return setOpenStatus('open'); // if place doesn't close within 15min
    } else {
      // * 4️⃣ after closeTime
      return setOpenStatus('closed'); // closed for the day
    }
  };

  return (
    <View style={styles.opening_hours_wrapper}>
      <View style={styles.opening_hours_top_wrapper}>
        <Icon icon={'clock'} color="black" iconStyle={styles.icon_left} />
        <Badge
          text={t(`opening_hours.${openStatus}`)}
          isBoldText
          textStyle={{
            color:
              openStatus === 'open'
                ? colors.GREEN
                : openStatus === 'opens_soon' || openStatus === 'closes_soon'
                ? colors.ORANGE
                : colors.RED,
          }}
          wrapperStyle={styles.badge_open_status}
        />
        <Button
          text={
            t(`opening_hours.days_abbreviated.${shownDayAndTimeRange.dayNumber}`) +
            '  ' +
            (!shownDayAndTimeRange.openTime && !shownDayAndTimeRange.closeTime // openTime: '', closeTime: '' aka place is closed
              ? t('opening_hours.closed')
              : isOpenAllDay
              ? t('opening_hours.open_24_hours')
              : shownDayAndTimeRange.openTime + ' – ' + shownDayAndTimeRange.closeTime)
          }
          iconRight={showWeeklyOpeningHours ? 'chevron_up' : 'chevron_down'}
          buttonType={'text'}
          onPress={toggleWeeklyOpeningHoursVisibilityState}
        />
      </View>

      {showWeeklyOpeningHours && (
        <View style={styles.weekly_opening_hours_wrapper}>
          {openingHours?.days?.map((day) => {
            const { dayNumber, timeRanges } = day;
            return (
              <DailyOpeningHours
                key={dayNumber}
                dayNumber={dayNumber}
                timeRanges={timeRanges}
                isToday={dayNumber === shownDayAndTimeRange.dayNumber}
              />
            );
          })}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  opening_hours_wrapper: {
  },
  opening_hours_top_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon_left: {
    marginRight: 16,
  },
  badge_open_status: {
  },
  weekly_opening_hours_wrapper: {
    marginLeft: 40,
  },
});

export default OpeningHours;
