import { Platform } from 'react-native';

export const fontSizes = {
  heading_1: 31,
  heading_2: 20,
  subheading_1: 18,
  subheading_2: 16,
  body_1: 14,
  body_2: 12,
  button: 14,
};

export const fontTypes = {
  ...Platform.select({
    android: {
      default_font: 'Roboto',
    },
    ios: {
      default_font: 'Avenir',
    },
  }),
  roboto: 'Arial',
  // // Hyundai Sans Head
  // hyundai_sans_head_bold: 'HyundaiSansHead-Bold',
  // hyundai_sans_head_medium: 'HyundaiSansHeadMedium',
  // hyundai_sans_head_regular: 'HyundaiSansHead',
  // hyundai_sans_head_light: 'HyundaiSansHead-Light',

  // // Hyundai Sans Text
  // hyundai_sans_text_bold: 'HyundaiSansText-Bold',
  // hyundai_sans_text_medium: 'HyundaiSansText-Medium',
  // hyundai_sans_text_regular: 'HyundaiSansText',
};
