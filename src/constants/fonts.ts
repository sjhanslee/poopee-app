import { Platform } from 'react-native';

export const fontSizes = {
  // heading_large: 32,
  heading: 24,
  heading_small: 20,
  // label_large: 24,
  label: 20,
  // body_large: 20,
  body: 16,
  button: 16,
  bottom_button: 24,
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
