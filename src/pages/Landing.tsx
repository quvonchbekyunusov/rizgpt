import { Text, StyleSheet, Pressable } from 'react-native';
import React from 'react';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../App';
import { responsive } from '../helpers/functions';

const Landing = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  return (
    <Pressable
      style={styles.container}
      onPress={() => navigation.navigate('Paywall')}
    >
      <Text style={styles.text}>RIZZGPT</Text>
    </Pressable>
  );
};

export default Landing;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#040404',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#ED217C',
    fontSize: responsive(50),
    // fontWeight: 'bold',
    fontFamily: 'SyncopateBold',
  },
});
