import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

function GoBack(props: SvgProps) {
  return (
    <Svg viewBox="0 0 16 16" {...props}>
      <Path
        d="M12 2a1 1 0 00-1.707-.707l-6 6a1 1 0 000 1.414l6 6a1 1 0 101.414-1.414L6.414 8l5.293-5.293A1 1 0 0012 2zm0 0"
        fill="#ED217C"
        {...props}
      />
    </Svg>
  );
}

export default GoBack;
