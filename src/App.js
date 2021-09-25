import React from 'react';
import 'react-native-gesture-handler';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { DrawerContent } from './screen/DrawerContent';
import AuthStackNavigator from './navigators/AuthStackNavigator';
import Store from './services/Store';
import GeoPosition from './services/GeoPosition';
import System from './services/System';

const RootStack = createStackNavigator();
const Drawer = createDrawerNavigator();

const HomeStack = () => (
  <RootStack.Navigator screenOptions={{ headerShown: false }}>
    <RootStack.Screen name={'AuthStack'} component={AuthStackNavigator} />
  </RootStack.Navigator>
);

const App = () => {
  return (
    <System>
      <GeoPosition>
        <Store>
          <NavigationContainer>
            <Drawer.Navigator drawerContent={props => <DrawerContent {...props} />} drawerPosition="right">
              <Drawer.Screen name="AuthStack" component={HomeStack} />
            </Drawer.Navigator>
          </NavigationContainer>
        </Store>
      </GeoPosition>
    </System>
  );
};

export default App;
