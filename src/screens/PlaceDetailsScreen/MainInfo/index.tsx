import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Badge, Heading, Icon, Text } from '@components';
import OpeningHours from './OpeningHours';
import GendersAndFeatures from './GendersAndFeatures';
import { fontColors } from '@constants';

// todo: uncomment and work on tips-related code after MVP

type MainInfoProps = {
  placeName: string;
  pricePoint: string;
  specificCategory: string;
  locationCount: number;
  // openStatus: 'opens_soon' | 'open' | 'closes_soon' | 'closed' | 'temporarily_closed' | 'permanently_closed';
  // openingHours: any[];
  restroomFeatures: any;
};

const MainInfo = ({
  placeName,
  pricePoint,
  specificCategory,
  locationCount,
  // openStatus, // * not in MVP
  // openingHours, // * not in MVP
  restroomFeatures,
}: MainInfoProps) => {
  return (
    <View style={styles.main_info_wrapper}>
      <Heading text={placeName} style={styles.title_text} />
      {/* <Heading text={locationDescriptor ? `${name} - ${locationDescriptor}` : name} style={styles.title_text} /> */}

      <View style={styles.badges_wrapper}>
        <Badge text={pricePoint} isFloating wrapperStyle={styles.badge} />
        <Badge text={specificCategory} isFloating wrapperStyle={styles.badge} />
        <Badge text={`${locationCount} locations`} isFloating />
      </View>

      {/* <OpeningHours openStatus={openStatus} openingHours={openingHours} /> */}

      {/* <View style={styles.tip_section_wrapper}>
        <Icon icon={'megaphone'} iconStyle={styles.icon_left} />
        <Text style={styles.tip_text}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus aperiam distinctio possimus dignissimos
          repudiandae! Aspernatur itaque,
        </Text>
      </View> */}

      <GendersAndFeatures restroomFeatures={restroomFeatures} />
    </View>
  );
};

const styles = StyleSheet.create({
  main_info_wrapper: {
    paddingTop: 24,
    paddingHorizontal: 16,
    // borderColor: 'green',
    // borderWidth: 5,
  },
  title_text: {
    marginBottom: 16,
    color: fontColors.DARK_GRAY,
  },
  badges_wrapper: {
    flexDirection: 'row',
    marginBottom: 16,
    // borderColor: 'blue',not
    // borderWidth: 1,
  },
  badge: {
    marginRight: 8,
  },
  icon_left: {
    marginRight: 16,
  },
  tip_section_wrapper: {
    flexDirection: 'row',
    marginBottom: 24, // 16
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  tip_text: {
    flex: 1,
    lineHeight: 21,
    borderColor: 'red',
    borderWidth: 1,
  },
});

export default MainInfo;
