import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';
const PlusIcon = (props: SvgProps) => (
  <Svg width={800} height={800} fill="none" viewBox="0 0 24 24" {...props}>
    <Path
      stroke="#000"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 12h16m-8-8v16"
      {...props}
    />
  </Svg>
);
export default PlusIcon;
