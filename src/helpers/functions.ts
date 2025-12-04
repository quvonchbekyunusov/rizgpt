import { Dimensions } from 'react-native';

const SCREEN_WIDTH = Dimensions.get('screen').width;
const SCREEN_HEIGHT = Dimensions.get('screen').height;
export const responsive = (fontsize: number) => {
  const multiplier = 375;
  const standardLength =
    SCREEN_WIDTH > SCREEN_HEIGHT ? SCREEN_HEIGHT : SCREEN_WIDTH;
  const deviceWidth = standardLength;
  const heightPercent = (fontsize * deviceWidth) / multiplier;
  return Math.round(heightPercent);
};
