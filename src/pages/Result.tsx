import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import PlusIcon from '../assets/icons/PlusIcon';
import { responsive } from '../helpers/functions';

const { width } = Dimensions.get('window');
const CARD_SIZE = width * 0.26;

export default function Result() {
  const screenshots = Array(16).fill(null); // 9 dona kartochka

  return (
    <LinearGradient
      colors={['#ED217C', '#040404']}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 0.4 }}
      style={styles.container}
    >
      {/* Title */}
      <Text style={styles.title}>RIZZGPT</Text>

      {/* Grid */}
      <ScrollView>
        <View style={styles.grid}>
          {screenshots.map((_, index) => (
            <View key={index} style={styles.card}>
              <Text style={styles.cardText}>User’s{'\n'}screenshot</Text>

              <TouchableOpacity style={styles.deleteButton}>
                <PlusIcon width={30} height={30} stroke={'#fff'} />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Button */}
      <TouchableOpacity activeOpacity={0.8} style={styles.buttonWrapper}>
        <LinearGradient
          colors={['#6CCF8E', '#3C8F5D']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Upload Screenshot</Text>
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: responsive(50),
  },

  title: {
    color: 'white',
    fontSize: responsive(32),
    marginBottom: responsive(20),
    fontFamily: 'SyncopateBold',
  },

  grid: {
    width: width * 0.9,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: CARD_SIZE,
    height: CARD_SIZE * 1.7,
    backgroundColor: '#111111',
    borderRadius: responsive(16),
    marginBottom: responsive(25),
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    borderColor: '#333',
    borderWidth: 1,
    shadowColor: '#fff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 5,
    elevation: 3,
  },

  cardText: {
    color: 'white',
    textAlign: 'center',
    fontSize: responsive(14),
    opacity: 0.9,
    fontFamily: 'SFPro',
  },

  deleteButton: {
    position: 'absolute',
    bottom: responsive(10),
    right: responsive(10),
    backgroundColor: 'transparent',
    transform: [{ rotate: '45deg' }],
  },

  deleteIcon: {
    color: 'white',
    fontSize: responsive(26),
    fontWeight: 'bold',
  },

  buttonWrapper: {
    width: width * 0.8,
    marginTop: responsive(20),
  },

  button: {
    paddingVertical: responsive(14),
    borderRadius: responsive(30),
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontSize: responsive(16),
    fontFamily: 'SFPro',
  },
});
