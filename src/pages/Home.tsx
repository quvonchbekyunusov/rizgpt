import { NavigationProp, useNavigation } from '@react-navigation/native';
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { RootStackParamList } from '../../App';
import { responsive } from '../helpers/functions';

const { width } = Dimensions.get('window');

export default function Home() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  return (
    <LinearGradient
      colors={['#ED217C', '#040404']}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 0.2 }}
      style={styles.container}
    >
      {/* Top Title */}
      <Text style={styles.title}>RIZZGPT</Text>

      {/* Middle Text */}
      <Text style={styles.subtitle}>
        Upload a screenshot{'\n'}of a chat or bio
      </Text>

      {/* 3 cards preview */}
      <View style={styles.cardsContainer}>
        <Image
          source={require('../assets/images/screen 1.png')}
          style={[
            styles.card,
            { transform: [{ rotate: '-15deg' }, { translateX: -100 }] },
          ]}
        />
        <Image
          source={require('../assets/images/screen 2.png')}
          style={[styles.card]}
        />
        <Image
          source={require('../assets/images/screen 3.png')}
          style={[
            styles.card,
            { transform: [{ rotate: '15deg' }, { translateX: 100 }] },
          ]}
        />
      </View>

      {/* Upload Button */}
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.button}
        onPress={() => navigation.navigate('Upload')}
      >
        <Text style={styles.buttonText}>Upload Screenshot</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: responsive(50),
    alignItems: 'center',
    justifyContent: 'space-around',
  },

  title: {
    color: '#fff',
    fontSize: responsive(40),
    letterSpacing: 1,
    marginBottom: responsive(50),
    fontFamily: 'SyncopateBold',
  },

  subtitle: {
    color: '#fff',
    fontSize: responsive(30),
    textAlign: 'center',
    opacity: 0.85,
    fontFamily: 'SFPro',
    // marginBottom: 40,
  },

  cardsContainer: {
    width: width,
    height: responsive(300),
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  card: {
    width: responsive(130),
    height: responsive(270),
    borderRadius: responsive(15),
    position: 'absolute',
    resizeMode: 'cover',
    borderWidth: 1,
    borderColor: '#fff',
  },

  button: {
    paddingVertical: responsive(16),
    width: width * 0.8,
    borderRadius: responsive(30),
    alignItems: 'center',
    backgroundColor: '#00A676',
  },

  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontFamily: 'SFPro',
    fontSize: responsive(18),
  },
});
