import React from 'react';
import { Text } from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import LinearGradient from 'react-native-linear-gradient';

const GradientText = ({ text }: { text: string }) => {
  return (
    <MaskedView
      maskElement={
        <Text
          style={{
            fontSize: 28,
            fontWeight: 'bold',
            color: 'black', // Important: mask needs any solid color
          }}
        >
          {text}
        </Text>
      }
    >
      <LinearGradient
        colors={['#FFFFFF', '#46B1C9']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }} // 90deg = left → right
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: 'bold',
            opacity: 0, // text color becomes gradient
          }}
        >
          {text}
        </Text>
      </LinearGradient>
    </MaskedView>
  );
};

export default GradientText;
