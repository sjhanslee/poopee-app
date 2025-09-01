import { FIFTEEN_MINUTES, TWENTY_FOUR_HOURS } from '@constants';
import { OpeningHours } from '@types';

export const getCurrentTime = (where: string) => {
  const now = new Date();
  const currentDay = now.getDay();
  const currentHour = now.getHours().toString().padStart(2, '0');
  const currentMinute = now.getMinutes().toString().padStart(2, '0');
  const currentTime = `${currentHour}:${currentMinute}`;

  return { day: currentDay, time: currentTime };
};

export const isOpeningOrClosingSoon = (currentTime: string, openOrCloseTime: string) => {
  const currentHours = currentTime.split(':')[0];
  const currentMinutes = currentTime.split(':')[1];
  const openingOrClosingHours = openOrCloseTime.split(':')[0];
  const openingOrClosingMinutes = openOrCloseTime.split(':')[1];
  const currentTimeInUtcFormat = new Date(0, 0, 0, currentHours, currentMinutes);
  const openOrCloseTimeInUtcFormat = new Date(0, 0, 0, openingOrClosingHours, openingOrClosingMinutes);
  const difference = new Date(openOrCloseTimeInUtcFormat - currentTimeInUtcFormat); // ! naming
  const diffHours = String(difference.getUTCHours()).padStart(2, '0');
  const diffMinutes = String(difference.getUTCMinutes()).padStart(2, '0');
  const diffHoursAndMinutes = diffHours + ':' + diffMinutes;
  const opensOrClosesSoon = diffHoursAndMinutes <= FIFTEEN_MINUTES;
  return opensOrClosesSoon;
};

export const getElapsedTime = (dateString: string) => {
  const currentDate = new Date();
  const inputDate = new Date(dateString); // * submission date
  const timeDifference = currentDate.getTime() - inputDate.getTime();
  const seconds = Math.floor(timeDifference / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.round(days / 30); // * changed to Math.round because Math.floor is showing '0' for 28 days, 4 weeks
  const years = Math.floor(days / 365);

  switch (true) {
    case seconds < 60:
      return seconds + ' ' + (seconds === 1 ? 'second ago' : 'seconds ago');
    case minutes < 60:
      return minutes + ' ' + (minutes === 1 ? 'minute ago' : 'minutes ago');
    case hours < 24:
      return hours + ' ' + (hours === 1 ? 'hour ago' : 'hours ago');
    case days < 7:
      return days + ' ' + (days === 1 ? 'day ago' : 'days ago');
    case weeks < 4:
      return weeks + ' ' + (weeks === 1 ? 'week ago' : 'weeks ago');
    case months < 24:
      // case months < 12:
      return months + ' ' + (months === 1 ? 'month ago' : 'months ago');
    default:
      return years + ' ' + (years === 1 ? 'year ago' : 'years ago');
  }
};

export const getTimeDifference = (time1: string, time2: string): string => {
  const t1 = new Date(`1970-01-01T${time1}`).getTime();
  const t2 = new Date(`1970-01-01T${time2}`).getTime();
  const diffInMilliseconds = t2 - t1;

  // Create a new Date object from milliseconds
  const date = new Date(diffInMilliseconds);

  // Extract hours and minutes
  const hours = date.getUTCHours().toString().padStart(2, '0');
  const minutes = date.getUTCMinutes().toString().padStart(2, '0');

  const RESULT = `${hours}:${minutes}`;
  // Return the time string in 'hh:mm' format
  return RESULT;
};

// todo: combine with same getOpenStatus function in OpeningHours file if possible 2/29/2024
export const getOpenStatus = (openingHours: OpeningHours) => {
  const { day: currentDay, time: currentTime } = getCurrentTime('timeUtils_getOpenStatus');

  const timeRangesForYesterday = openingHours.days[currentDay === 0 ? 6 : currentDay - 1]?.timeRanges ?? null; // { openTime: '00:00', closeTime: '00:00' } OR null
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

  if (
    timeRangesForYesterday === null ||
    timeRangesForToday === null ||
    finalTimeRangeForYesterday === null ||
    firstTimeRangeForToday === null ||
    secondTimeRangeForToday === null
  ) {
    return null;
  }

  // * if place is open past midnight from yesterday's final time range & isn't closed yet
  if (isPlaceOpenPastMidnightFromYesterday && currentTime < finalTimeRangeForYesterday.closeTime) {
    if (getTimeDifference(currentTime, finalTimeRangeForYesterday.closeTime) <= FIFTEEN_MINUTES) {
      // if place closes within 15min
      return 'closes_soon';
    }
    return 'open'; // if place doesn't close within 15min
  }

  // * if place is closed for the day
  if (isClosedToday) {
    return 'closed';
  }

  // * if place is open more than once for the day
  if (hasTwoOrMoreTimeRangesForToday) {
    // * 1️⃣ before first openTime
    if (currentTime < firstTimeRangeForToday.openTime) {
      // if place opens within 15min
      if (getTimeDifference(currentTime, firstTimeRangeForToday.openTime) <= FIFTEEN_MINUTES) {
        return 'opens_soon';
      }
      return 'closed'; // if place doesn't open within 15min
    } else if (firstTimeRangeForToday.openTime <= currentTime && currentTime < firstTimeRangeForToday.closeTime) {
      // * 2️⃣ during first opening hours
      if (getTimeDifference(currentTime, firstTimeRangeForToday.closeTime) <= FIFTEEN_MINUTES) {
        // if place closes within 15min
        return 'closes_soon';
      }
      return 'open'; // if place doesn't close within 15min
    } else if (firstTimeRangeForToday.closeTime <= currentTime && currentTime < secondTimeRangeForToday.openTime) {
      // * 3️⃣ after first closeTime, before second openTime
      // if place opens again within 15min
      if (getTimeDifference(currentTime, secondTimeRangeForToday.openTime) <= FIFTEEN_MINUTES) {
        return 'opens_soon';
      }
      return 'closed'; // if place doesn't open again within 15min
    } else if (secondTimeRangeForToday.openTime <= currentTime && currentTime < secondTimeRangeForToday.closeTime) {
      // * 4️⃣ during second opening hours
      if (getTimeDifference(currentTime, secondTimeRangeForToday.closeTime) <= FIFTEEN_MINUTES) {
        // if place closes again within 15min
        return 'closes_soon';
      }
      return 'open'; // if place doesn't close again within 15min
    } else if (secondTimeRangeForToday.openTime > secondTimeRangeForToday.closeTime) {
      // * 5️⃣ if place is open past midnight
      const closeHourPlusTwentyFourHours = Number(secondTimeRangeForToday.closeTime.split(':')[0]) + TWENTY_FOUR_HOURS;
      const reformattedCloseTime = closeHourPlusTwentyFourHours + ':' + secondTimeRangeForToday.closeTime.split(':')[1]; // closeTime + 24
      if (getTimeDifference(currentTime, reformattedCloseTime) <= FIFTEEN_MINUTES) {
        // if place closes again within 15min
        return 'closes_soon';
      }
      return 'open'; // if place doesn't close again within 15min
    } else {
      // * 6️⃣ after second closeTime
      return 'closed'; // closed for the day
    }
  }

  // * standard, place has one time range for the day
  // * open 24 hours
  if (firstTimeRangeForToday.openTime === '00:00' && firstTimeRangeForToday.closeTime === '24:00') {
    // if it's closed tomorrow and there's less than 15 minutes until midnight
    if (isClosedTomorrow && getTimeDifference(currentTime, firstTimeRangeForToday.closeTime) <= FIFTEEN_MINUTES) {
      return 'closes_soon';
    }
    if (getTimeDifference(currentTime, firstTimeRangeForTomorrow?.closeTime) <= FIFTEEN_MINUTES) {
      return 'closes_soon';
    }
    return 'open';
  }
  if (currentTime < firstTimeRangeForToday.openTime) {
    // * 1️⃣ before openTime
    // if place opens within 15min
    if (getTimeDifference(currentTime, firstTimeRangeForToday.openTime) <= FIFTEEN_MINUTES) {
      return 'opens_soon';
    }
    return 'closed'; // if place doesn't open within 15min
  } else if (firstTimeRangeForToday.openTime <= currentTime && currentTime < firstTimeRangeForToday.closeTime) {
    // * 2️⃣ during opening hours
    if (getTimeDifference(currentTime, firstTimeRangeForToday.closeTime) <= FIFTEEN_MINUTES) {
      // if place closes within 15min
      return 'closes_soon';
    }
    return 'open'; // if place doesn't close within 15min
  } else if (firstTimeRangeForToday.openTime > firstTimeRangeForToday.closeTime) {
    // * 3️⃣ if place is open past midnight
    const closeHourPlusTwentyFourHours = Number(firstTimeRangeForToday.closeTime.split(':')[0]) + TWENTY_FOUR_HOURS;
    const reformattedCloseTime = closeHourPlusTwentyFourHours + ':' + firstTimeRangeForToday.closeTime.split(':')[1]; // closeTime + 24
    if (getTimeDifference(currentTime, reformattedCloseTime) <= FIFTEEN_MINUTES) {
      // if place closes within 15min
      return 'closes_soon';
    }
    return 'open'; // if place doesn't close within 15min
  } else {
    // * 4️⃣ after closeTime
    return 'closed'; // closed for the day
  }
};
