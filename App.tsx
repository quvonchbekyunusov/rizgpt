/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Landing from './src/pages/Landing';
import { NavigationContainer } from '@react-navigation/native';
import Paywall from './src/pages/Paywall';
import Home from './src/pages/Home';
import Upload from './src/pages/Upload';
import Result from './src/pages/Result';

export type RootStackParamList = {
  Result: undefined;
  Upload: undefined;
  Home: undefined;
  Paywall: undefined;
  Landing: undefined;
};
const Stack = createStackNavigator();

function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer<RootStackParamList>>
        <Stack.Navigator>
          <Stack.Screen
            name="Landing"
            component={Landing}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Paywall"
            component={Paywall}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Home"
            component={Home}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Upload"
            component={Upload}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Result"
            component={Result}
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
