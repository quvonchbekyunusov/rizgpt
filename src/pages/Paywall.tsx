import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import GoBack from '../assets/icons/GoBack';
import Match from '../assets/icons/Match';
import GradientText from '../components/LinearGradientText';
import LinearGradient from 'react-native-linear-gradient';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../App';
import { responsive } from '../helpers/functions';

const Paywall = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <ScrollView>
        <View style={styles.content}>
          {/* Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <GoBack />
          </TouchableOpacity>

          {/* Main Content */}
          <View style={styles.mainContent}>
            {/* Title Section */}
            <View style={styles.matchContent}>
              {/* "IT'S A" text */}
              <Text style={styles.subtitle}>IT'S A</Text>

              {/* Main "MATCH!" text with layered effect */}
              <View style={styles.matchContainer}>
                {/* Solid layer (top) */}
                <Text style={[styles.matchText, styles.matchSolid]}>
                  MATCH!
                </Text>
                {/* Outlined layer (bottom) */}
                <Text style={[styles.matchText, styles.matchOutline]}>
                  MATCH!
                </Text>
                {/* Outlined layer (bottom) */}
                <Text
                  style={[
                    styles.matchText,
                    styles.matchOutline,
                    {
                      top: responsive(44),
                      zIndex: 1,
                      transform: [{ translateX: -responsive(10) }],
                    },
                  ]}
                >
                  MATCH!
                </Text>
              </View>
            </View>

            {/* <View style={styles.titleContainer}></View> */}

            {/* Features List */}
            <View style={styles.featuresList}>
              <Text style={styles.featureText}>Unlimited Rizz</Text>
              <Text style={styles.featureText}>Coach Recommended</Text>
              <Text style={styles.featureText}>Proven to Get Dates</Text>
              <Text style={styles.featureText}>x10 More Responses</Text>
              <Text style={styles.featureText}>x8 More Dates</Text>
            </View>

            {/* CTA Card */}
            <View style={styles.ctaContainer}>
              {/* Rizz God Badge */}
              <View style={styles.badge}>
                <LinearGradient
                  colors={['#00A676', '#46B1C9']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }} // 90deg = left → right
                  style={{ borderRadius: responsive(50) }}
                >
                  <Text style={styles.badgeText}>Rizz God</Text>
                </LinearGradient>
              </View>

              {/* Card with border */}
              <View style={styles.card}>
                <View style={styles.cardTitle}>
                  <GradientText text="Elevate Your Game" />
                </View>

                <TouchableOpacity
                  style={styles.unlockButton}
                  onPress={() => navigation.navigate('Home')}
                >
                  <Text style={styles.unlockButtonText}>Unlock Free Trial</Text>
                </TouchableOpacity>

                <Text style={styles.riskText}>
                  risk free trial then $8.67/week
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  content: {
    flex: 1,
    paddingHorizontal: responsive(20),
  },
  backButton: {
    width: responsive(40),
    height: responsive(40),
    justifyContent: 'center',
    marginTop: responsive(10),
  },

  mainContent: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: responsive(40),
  },
  matchContent: {
    alignItems: 'center',
  },

  subtitle: {
    fontSize: responsive(28),
    fontWeight: 'bold',
    fontStyle: 'italic',
    color: '#ED217C',
    letterSpacing: 3,
  },
  matchContainer: {
    position: 'relative',
    alignItems: 'center',
    height: responsive(120),
  },
  matchText: {
    fontSize: 90,
    fontWeight: '900',
    fontStyle: 'italic',
    letterSpacing: -3,
    backgroundColor: '#000',
    lineHeight: responsive(60),
  },
  matchSolid: {
    color: '#ED217C',
    position: 'absolute',
    opacity: 1,
    top: 0,
    zIndex: 3,
  },
  matchOutline: {
    color: 'transparent',
    // Multiple shadows to create thicker outline
    textShadowColor: '#ED217C',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
    position: 'absolute',
    opacity: 1,
    top: responsive(21),
    zIndex: 2,
    transform: [{ translateX: -responsive(5) }],
  },

  featuresList: {
    alignSelf: 'center',
    gap: responsive(3),
    marginBottom: responsive(50),
  },
  featureText: {
    fontSize: responsive(18),
    color: '#fff',
    marginVertical: responsive(6),
    textAlign: 'left',
    fontFamily: 'SFPro',
  },
  ctaContainer: {
    position: 'relative',
    marginTop: responsive(20),
  },
  badge: {
    position: 'absolute',
    top: -responsive(12),
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  badgeText: {
    // backgroundColor: '#00A676',
    color: '#fff',
    fontSize: responsive(12),
    fontWeight: 'bold',
    fontFamily: 'SFPro',

    paddingHorizontal: responsive(16),
    paddingVertical: responsive(6),
    borderRadius: responsive(20),
    overflow: 'hidden',
  },

  card: {
    backgroundColor: '#1a1a1a',
    borderRadius: responsive(18),
    padding: responsive(24),
    paddingTop: responsive(32),
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#00A676',
  },
  cardTitle: {
    marginBottom: responsive(20),
    fontFamily: 'SFPro',
  },

  unlockButton: {
    backgroundColor: '#00A676',
    width: '100%',
    paddingVertical: responsive(16),
    borderRadius: 9999,
    alignItems: 'center',
    marginBottom: responsive(12),
  },
  unlockButtonText: {
    color: '#fff',
    fontSize: responsive(18),
    fontWeight: 'bold',
    fontFamily: 'SFPro',
  },
  riskText: {
    color: '#9ca3af',
    fontSize: responsive(13),
    fontFamily: 'SFPro',
  },
});

export default Paywall;
