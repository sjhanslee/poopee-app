import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, IconButton, Label, Text } from '@components';
import { colors } from '@constants';

const MIN_FIXTURE_COUNT = 0;
const MAX_FIXTURE_COUNT = 10;

interface BasicFixturesInfoProps {
  locationIndex: number;
  currentFacilities: any;
  facilityInfo: any;
  facilityIndex: number;
  updateRestroomLocationInfo: (locationIndex: number, name: string, value: any) => void;
}

const BasicFixturesInfo = ({
  locationIndex,
  currentFacilities,
  facilityInfo,
  facilityIndex,
  updateRestroomLocationInfo,
}: BasicFixturesInfoProps) => {
  // console.log('🔥 facilityInfo:', JSON.stringify(facilityInfo, null, 2));

  const updateFixtureCount = (fixtureName: string, amount: number) => {
    let updatedRestroomFacilities;
    switch (fixtureName) {
      case 'urinal':
        updatedRestroomFacilities = currentFacilities.map((facility, index) => {
          if (facilityIndex === index) {
            return {
              ...facility,
              fixturesInfo: {
                ...facility.fixturesInfo,
                urinal: {
                  ...facility.fixturesInfo.urinal,
                  standardCount: facility.fixturesInfo.urinal.standardCount + amount,
                },
              },
            };
          }
          return facility;
        });
        break;
      case 'toilet_standard':
        updatedRestroomFacilities = currentFacilities.map((facility, index) => {
          if (facilityIndex === index) {
            return {
              ...facility,
              fixturesInfo: {
                ...facility.fixturesInfo,
                toilet: {
                  ...facility.fixturesInfo.toilet,
                  standardCount: facility.fixturesInfo.toilet.standardCount + amount,
                },
              },
            };
          }
          return facility;
        });
        break;
      case 'toilet_accessible':
        updatedRestroomFacilities = currentFacilities.map((facility, index) => {
          if (facilityIndex === index) {
            return {
              ...facility,
              fixturesInfo: {
                ...facility.fixturesInfo,
                toilet: {
                  ...facility.fixturesInfo.toilet,
                  accessibleCount: facility.fixturesInfo.toilet.accessibleCount + amount,
                },
              },
            };
          }
          return facility;
        });
        break;
      default: // do nothing
        break;
    }
    updateRestroomLocationInfo(locationIndex, 'restroomFacilities', updatedRestroomFacilities);
  };

  return (
    <View style={styles.restroom_facility_details_wrapper}>
      <Label text={'Number of fixtures'} wrapperStyle={styles.label_wrapper} />
      <View style={styles.number_of_fixtures_content_wrapper}>
        <View style={[styles.fixture_line_wrapper, styles.urinals_wrapper]}>
          <Text type={'label'} style={styles.fixture_name_text}>
            Urinals
          </Text>
          <View style={styles.fixture_counter_wrapper}>
            <IconButton
              icon={'remove'}
              isDisabled={facilityInfo.fixturesInfo.urinal.standardCount === MIN_FIXTURE_COUNT}
              onPress={() => updateFixtureCount('urinal', -1)}
            />
            <Text style={styles.fixture_count_text}>{facilityInfo.fixturesInfo.urinal.standardCount}</Text>
            <IconButton
              icon={'add'}
              isDisabled={facilityInfo.fixturesInfo.urinal.standardCount === MAX_FIXTURE_COUNT}
              onPress={() => updateFixtureCount('urinal', 1)}
            />
          </View>
        </View>

        <Text type={'label'} style={styles.fixture_name_text}>
          Toilets
        </Text>
        <View style={styles.standard_and_accessible_toilets_count_wrapper}>
          <View style={[styles.fixture_line_wrapper, styles.standard_toilet_line_wrapper]}>
            <Text style={styles.fixture_name_text}>Standard</Text>
            <View style={styles.fixture_counter_wrapper}>
              <IconButton
                icon={'remove'}
                isDisabled={facilityInfo.fixturesInfo.toilet.standardCount === MIN_FIXTURE_COUNT}
                onPress={() => updateFixtureCount('toilet_standard', -1)}
              />
              <Text style={styles.fixture_count_text}>{facilityInfo.fixturesInfo.toilet.standardCount}</Text>
              <IconButton
                icon={'add'}
                isDisabled={facilityInfo.fixturesInfo.toilet.standardCount === MAX_FIXTURE_COUNT}
                onPress={() => updateFixtureCount('toilet_standard', 1)}
              />
            </View>
          </View>
          <View style={styles.fixture_line_wrapper}>
            <Text style={styles.fixture_name_text}>Accessible</Text>
            <View style={styles.fixture_counter_wrapper}>
              <IconButton
                icon={'remove'}
                isDisabled={facilityInfo.fixturesInfo.toilet.accessibleCount === MIN_FIXTURE_COUNT}
                onPress={() => updateFixtureCount('toilet_accessible', -1)}
              />
              <Text style={styles.fixture_count_text}>{facilityInfo.fixturesInfo.toilet.accessibleCount}</Text>
              <IconButton
                icon={'add'}
                isDisabled={facilityInfo.fixturesInfo.toilet.accessibleCount === MAX_FIXTURE_COUNT}
                onPress={() => updateFixtureCount('toilet_accessible', 1)}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  restroom_facility_details_wrapper: {
    borderColor: 'black',
    borderWidth: 2,
  },
  label_wrapper: {
    marginTop: 24,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  number_of_fixtures_content_wrapper: {
    marginHorizontal: 16,
    marginBottom: 32,
    borderLeftColor: colors.GRAY_LINE_1,
    borderLeftWidth: 1,
  },
  fixture_line_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  urinals_wrapper: {
    marginBottom: 24,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  standard_toilet_line_wrapper: {
    marginBottom: 16,
    // borderColor: 'pink',
    // borderWidth: 1,
  },
  standard_and_accessible_toilets_count_wrapper: {
    marginTop: 16,
    marginLeft: 16,
    borderLeftColor: colors.GRAY_LINE_1,
    borderLeftWidth: 1,
  },
  fixture_name_text: {
    flex: 1,
    marginLeft: 16,
  },
  fixture_counter_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderColor: 'green',
    // borderWidth: 1,
  },
  fixture_count_text: {
    marginHorizontal: 16,
    width: 30,
    textAlign: 'center',
    // borderColor: 'red',
    // borderWidth: 1,
  },
});

export default BasicFixturesInfo;

// {
//     gender: '', // 'male' | 'female' | 'unisex' // ! male vs. mens
//     category: '', // 'public' | 'private' // ! facilityType vs. category
//     generalInfo: {
//       isKeyRequired: false,
//       isPasscodeRequired: false,
//       whereToFindPasscode: '', // ? naming
//       features: [], // 'shower_standard', 'shower_accessible', 'baby_changing_station', 'adult_changing_station', 'sanitary_disposal', 'sharps_disposal', 'attendant'
//       problemsInfo: {}, // 'no_light', 'slippery'
//       problems: [], // { title: 'no_light', updatedDate: '0000-00-00T00:00:00Z' }, { title: 'slippery', updatedDate: '0000-00-00T00:00:00Z' } // ! 'title'
//     },
//     fixturesInfo: {
//       urinal: {
//         standardCount: 0, // ! standardCount vs. bowlCount
//         hasTroughUrinal: false, // ? move to features?
//         hasHandicappedUrinal: false, // ? move to features?
//         hasChildFriendlyUrinal: false, // ? move to features?
//         features: [], // 'urinal_partition'
//         problemsInfo: {
//           // partition: {
//           //   toiletWithoutPartitionCount: 0,
//           //   other: '',
//           // },
//           // door: {
//           //   toiletWithFaultyLockCount: 0,
//           //   toiletWithNoDoorCount: 0,
//           //   toiletWithDoorCurtainCount: 0,
//           //   other: '',
//           // },
//           // seat: {
//           //   toiletWithNoSeatCount: 0,
//           //   toiletWithBrokenSeatCount: 0,
//           //   other: '',
//           // },
//         },
//         problems: [],
//       },
//       toilet: {
//         standardCount: 0, // ! standardSeatedToiletCount
//         accessibleCount: 0, // ! accessibleSeatedToiletCount
//         squatCount: 0, // ! squatToiletCount
//         hasAmbulatoryStall: false, // ? move to features?
//         hasChildFriendlyToilet: false, // ? move to features?
//         features: [], // 'toilet_paper', 'bidet', 'plunger', 'seat_cover', 'seat_sanitizer', 'baby_keep'
//         problemsInfo: {},
//         problems: [],
//       },
//       sink: {
//         faucetCount: 0,
//         hasHandicappedSink: false,
//         hasChildFriendlySink: false,
//         features: [], // 'step_stool', 'mirror', 'soap', 'hand_dryer', 'paper_towel', 'waste_receptacle'
//         problemsInfo: {},
//         problems: [],
//       },
//     },
//   }
