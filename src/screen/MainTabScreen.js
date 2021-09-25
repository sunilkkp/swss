/* eslint-disable react-native/no-inline-styles */
import * as React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/FontAwesome';
import Icon1 from 'react-native-vector-icons/Ionicons';
import Icon5 from 'react-native-vector-icons/FontAwesome5';
import { View, TouchableOpacity, Text } from 'react-native';
import ClockIn from '../components/ClockIn';
import Schedule from '../components/Schedule';
import HourlyEnteries from '../components/HourlyEnteries';
import EntIcon from 'react-native-vector-icons/Entypo';
import { Platform } from 'react-native';
import ClockInOut from '../services/ClockInOut';

Icon.loadFont();

const ClockInStack = createStackNavigator();
const ReportStack = createStackNavigator();
const SchduleStack = createStackNavigator();
const Tab = createBottomTabNavigator();

const NavigationDrawerStructure = props => {
  const toggleDrawer = () => {
    props.navigationProps.toggleDrawer();
  };
  return (
    <View style={{ flexDirection: 'row' }}>
      <TouchableOpacity onPress={toggleDrawer}>
        <EntIcon name="menu" color="#fff" size={25} style={{ marginRight: 10 }} />
      </TouchableOpacity>
    </View>
  );
};

const SchduleScreen = ({ navigation }) => {
  let schduleTb = {
    headerRight: () => <NavigationDrawerStructure navigationProps={navigation} />,
  };
  if (Platform.OS === 'ios') {
    schduleTb.headerLeft = () => (
      <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 3 }} onPress={() => navigation.goBack()}>
        <EntIcon name={'chevron-thin-left'} color={'#fff'} size={22} />
        <Text style={{ color: '#fff', marginLeft: 0, fontSize: 18 }}>Back</Text>
      </TouchableOpacity>
    );
  }
  return (
    <SchduleStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#302369',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontSize: 18,
        },
      }}
    >
      <SchduleStack.Screen name="Schedule" component={Schedule} options={schduleTb} />
    </SchduleStack.Navigator>
  );
};

const ReportSceen = ({ navigation }) => {
  let repotScreen = {
    title: null,
    headerRight: () => <NavigationDrawerStructure navigationProps={navigation} />,
  };
  if (Platform.OS === 'ios') {
    repotScreen.headerLeft = () => (
      <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 3 }} onPress={() => navigation.goBack()}>
        <EntIcon name={'chevron-thin-left'} color={'#fff'} size={22} />
        <Text style={{ color: '#fff', marginLeft: 0, fontSize: 18 }}>Back</Text>
      </TouchableOpacity>
    );
  }
  return (
    <ReportStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#302369',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          // fontFamily: "Montserrat-SemiBold",
          fontSize: 18,
        },
      }}
    >
      <ReportStack.Screen name="Reports" component={HourlyEnteries} options={repotScreen} />
    </ReportStack.Navigator>
  );
};

const ClockInStackScreen = ({ navigation }) => {
  return (
    <ClockInStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#302369',
        },
        headerLeft: null,
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontSize: 18,
        },
      }}
    >
      <ClockInStack.Screen
        name="ClockIn"
        component={ClockIn}
        options={{
          title: 'Clock in / Clock out',
          headerRight: () => <NavigationDrawerStructure navigationProps={navigation} />,
        }}
      />
    </ClockInStack.Navigator>
  );
};

const MainTabScreen = () => {
  return (
    <ClockInOut>
      <Tab.Navigator tabBarOptions={{ activeTintColor: '#302369' }} style={{ zIndex: 1 }}>
        <Tab.Screen
          name="ClockIn"
          component={ClockInStackScreen}
          options={{
            tabBarLabel: 'Clocking/Check In',
            tabBarIcon: ({ color }) => <Icon5 name="user-clock" color={color} active={color} size={25} />,
          }}
        />
        <Tab.Screen
          name="Reports"
          component={ReportSceen}
          options={{
            tabBarLabel: 'Reports',
            tabBarOptions: {
              activeTintColor: 'red',
            },
            tabBarIcon: ({ color }) => <Icon1 name="create" color={color} active={color} size={34} />,
          }}
        />

        <Tab.Screen
          name="Schedules"
          component={SchduleScreen}
          options={{
            tabBarLabel: 'Schedule',
            tabBarIcon: ({ color }) => <Icon5 name="calendar-check" color={color} active={color} size={27} />,
          }}
        />
      </Tab.Navigator>
    </ClockInOut>
  );
};
export default MainTabScreen;
