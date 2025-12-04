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
import GoBack from '../assets/icons/GoBack';
import PlusIcon from '../assets/icons/PlusIcon';
import Copy from '../assets/icons/Copy';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '../../App';
import { responsive } from '../helpers/functions';
const { height } = Dimensions.get('window');

export default function Upload() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  return (
    <LinearGradient
      colors={['#520028', '#000000']}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.container}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <GoBack
            width={responsive(30)}
            height={responsive(30)}
            fill={'#fff'}
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>RIZZGPT</Text>

        <TouchableOpacity>
          <PlusIcon
            width={responsive(30)}
            height={responsive(30)}
            stroke={'#fff'}
          />
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={{ flex: 1 }}>
        {/* Screenshot preview */}
        <View style={styles.screenshotBox}>
          <Text style={styles.screenshotText}>User’s screenshot</Text>
        </View>

        {/* Tap to copy */}
        <Text style={styles.tapText}>Tap to copy rizz</Text>

        {/* Rizz card */}
        <View style={styles.rizzBox}>
          <Text style={styles.rizzText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce quis
            est ut dui faucibus dapibus nec vel erat.
          </Text>

          <TouchableOpacity style={styles.copyButton}>
            <Copy
              width={responsive(30)}
              height={responsive(30)}
              fill={'#fff'}
            />
            <Text style={styles.copyText}>copy</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Generate more button */}
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.generateWrapper}
        onPress={() => navigation.navigate('Result')}
      >
        <LinearGradient
          colors={['#4CAF70', '#2E864F']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.generateButton}
        >
          <Text style={styles.generateText}>Generate more</Text>
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: responsive(20),
    paddingVertical: responsive(50),

    justifyContent: 'space-around',
  },

  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: responsive(50),
  },

  headerTitle: {
    color: 'white',
    fontSize: responsive(20),
    fontFamily: 'SyncopateBold',
  },

  screenshotBox: {
    width: '100%',
    height: height * 0.47,
    backgroundColor: 'white',
    borderRadius: responsive(18),
    justifyContent: 'center',
    alignItems: 'center',
  },

  screenshotText: {
    fontSize: responsive(18),
    color: 'black',
    fontFamily: 'SFPro',
  },

  tapText: {
    color: 'white',
    marginTop: 'auto',
    fontSize: responsive(14),
    opacity: 1,
    fontFamily: 'SFPro',
  },

  rizzBox: {
    width: '100%',
    backgroundColor: '#E5E5E5',
    borderRadius: responsive(18),
    padding: responsive(20),
    marginTop: responsive(20),
    elevation: 5,
    shadowColor: '#fff',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  rizzText: {
    fontSize: responsive(15),
    color: '#000',
    lineHeight: responsive(20),
    fontFamily: 'SFPro',
    width: '80%',
  },

  copyButton: {
    alignItems: 'center',
  },

  copyText: {
    fontSize: responsive(12),
    opacity: 0.6,
    fontFamily: 'SFPro',
  },

  generateWrapper: {
    width: '100%',
    marginTop: responsive(30),
  },

  generateButton: {
    paddingVertical: responsive(15),
    borderRadius: responsive(15),
    alignItems: 'center',
  },

  generateText: {
    color: 'white',
    fontSize: responsive(16),

    fontFamily: 'SFPro',
  },
});
