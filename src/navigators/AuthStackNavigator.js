/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import Login from '../screen/Login';
import { createStackNavigator } from '@react-navigation/stack';
import ForgotPassword from '../screen/ForgotPassword';
import Home from '../components/Home';
import 'react-native-gesture-handler';
import ResetPassword from '../screen/ResetPassword';
import WritePassword from '../screen/WritePassword';
import PasswordUpdated from '../screen/PasswordUpdated';
import ClockIn from '../components/ClockIn';
import Icon from 'react-native-vector-icons/FontAwesome';
import EntIcon from 'react-native-vector-icons/Entypo';
import HourlyEnteries from '../components/HourlyEnteries';
import SecurityReports from '../components/SecurityReports';
import ReportSubmitted from '../components/ReportSubmitted';
import Logs from '../components/Logs';
import Schedule from '../components/Schedule';
import DayTimeOff from '../components/DayTimeOff';
import SplashScreen from '../screen/SplashScreen';
import HourlyRepots from '../components/HourlyRepots.';
import IncidentReport from '../components/IncidentReport';
import ParkingTicket from '../components/ParkingTicket';
import { View, TouchableOpacity, Text } from 'react-native';
import moment from 'moment';
import Message from '../components/Message';
import MainTabScreen from '../screen/MainTabScreen';
import Notifications from '../components/Notifications';
import ParkingTicketList from '../components/ParkingTiketList';
import OffSchedule from '../components/OffSchdule';
import MassageList from '../components/MassageList';
import ThreadMassage from '../components/ThreadMassage';
import { Platform } from 'react-native';

Icon.loadFont();

const AuthStack = createStackNavigator();
const NavigationDrawerStructure = props => {
  const toggleDrawer = () => {
    props.navigationProps.toggleDrawer();
  };
  return (
    <View style={{ flexDirection: 'row' }}>
      <TouchableOpacity onPress={toggleDrawer}>
        <EntIcon name="menu" color="#fff" size={22} style={{ marginRight: 10 }} />
      </TouchableOpacity>
    </View>
  );
};

const AuthStackNavigator = ({ navigation }) => {
  let authScreen = {
    headerShown: true,
    title: 'Message',
    headerTintColor: '#fff',
    headerTitleStyle: {
      fontSize: 18,
    },
    headerStyle: { backgroundColor: '#302369' },
    headerRight: () => <NavigationDrawerStructure navigationProps={navigation} />,
  };

  let hourlyEntry = {
    headerShown: true,
    title: null,
    headerTintColor: '#fff',
    headerStyle: {
      backgroundColor: '#302369',
    },
    headerTitleStyle: {
      fontSize: 18,
    },
    headerRight: () => <NavigationDrawerStructure navigationProps={navigation} />,
  };

  let hourScreen = {
    headerShown: true,
    title: 'Daily Activity Log',
    headerTintColor: '#fff',
    headerStyle: { backgroundColor: '#302369' },
    headerTitleStyle: {
      fontSize: 18,
    },
    headerRight: () => <NavigationDrawerStructure navigationProps={navigation} />,
  };

  let incidentScreen = {
    headerShown: true,
    title: 'Incident Report',
    headerTintColor: '#fff',
    headerStyle: { backgroundColor: '#302369' },
  };

  let parkingScreen = {
    headerShown: true,
    title: 'Parking Tickets',
    headerTitleStyle: {
      fontSize: 18,
    },
    headerTintColor: '#fff',
    headerStyle: { backgroundColor: '#302369' },
    headerRight: () => <NavigationDrawerStructure navigationProps={navigation} />,
  };

  let logScreen = {
    headerShown: true,
    title: 'Logs',
    headerTintColor: '#fff',
    headerTitleStyle: {
      fontSize: 18,
    },
    headerStyle: {
      backgroundColor: '#302369',
    },
    headerRight: () => <NavigationDrawerStructure navigationProps={navigation} />,
  };

  let notifyScreen = {
    headerShown: true,
    title: 'Notifications',
    headerTintColor: '#fff',
    headerTitleStyle: {
      fontSize: 18,
    },
    headerStyle: { backgroundColor: '#302369' },
    headerRight: () => <NavigationDrawerStructure navigationProps={navigation} />,
  };

  let schduleScreen = {
    headerShown: true,
    title: 'Schedule',
    headerTintColor: '#fff',
    headerStyle: {
      backgroundColor: '#302369',
    },
    headerTitleStyle: {
      fontSize: 18,
    },
    headerRight: () => <NavigationDrawerStructure navigationProps={navigation} />,
  };
  if (Platform.OS === 'ios') {
    schduleScreen.headerLeft = () => (
      <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 3 }} onPress={() => navigation.goBack()}>
        <EntIcon name={'chevron-thin-left'} color={'#fff'} size={22} />
        <Text style={{ color: '#fff', marginLeft: 0, fontSize: 18 }}>Back</Text>
      </TouchableOpacity>
    );
  }

  if (Platform.OS === 'ios') {
    notifyScreen.headerLeft = () => (
      <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 3 }} onPress={() => navigation.goBack()}>
        <EntIcon name={'chevron-thin-left'} color={'#fff'} size={22} />
        <Text style={{ color: '#fff', marginLeft: 0, fontSize: 18 }}>Back</Text>
      </TouchableOpacity>
    );
  }

  if (Platform.OS === 'ios') {
    incidentScreen.headerLeft = () => (
      <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 3 }} onPress={() => navigation.goBack()}>
        <EntIcon name={'chevron-thin-left'} color={'#fff'} size={22} />
        <Text style={{ color: '#fff', marginLeft: 0, fontSize: 18 }}>Back</Text>
      </TouchableOpacity>
    );
  }
  if (Platform.OS === 'ios') {
    parkingScreen.headerLeft = () => (
      <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 3 }} onPress={() => navigation.goBack()}>
        <EntIcon name={'chevron-thin-left'} color={'#fff'} size={22} />
        <Text style={{ color: '#fff', marginLeft: 0, fontSize: 18 }}>Back</Text>
      </TouchableOpacity>
    );
  }
  if (Platform.OS === 'ios') {
    hourScreen.headerLeft = () => (
      <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 3 }} onPress={() => navigation.goBack()}>
        <EntIcon name={'chevron-thin-left'} color={'#fff'} size={22} />
        <Text style={{ color: '#fff', marginLeft: 0, fontSize: 18 }}>Back</Text>
      </TouchableOpacity>
    );
  }

  if (Platform.OS === 'ios') {
    hourlyEntry.headerLeft = () => (
      <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 3 }} onPress={() => navigation.goBack()}>
        <EntIcon name={'chevron-thin-left'} color={'#fff'} size={22} />
        {Platform.OS === 'ios' ? <Text style={{ color: '#fff', marginLeft: 0, fontSize: 18 }}>Back</Text> : null}
      </TouchableOpacity>
    );
  }

  if (Platform.OS === 'ios') {
    logScreen.headerLeft = () => (
      <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 3 }} onPress={() => navigation.goBack()}>
        <EntIcon name={'chevron-thin-left'} color={'#fff'} size={22} />
        {Platform.OS === 'ios' ? <Text style={{ color: '#fff', marginLeft: 0, fontSize: 18 }}>Back</Text> : null}
      </TouchableOpacity>
    );
  }

  if (Platform.OS === 'ios') {
    authScreen.headerLeft = () =>
      Platform.OS === 'ios' && (
        <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 3 }} onPress={() => navigation.goBack()}>
          <EntIcon name={'chevron-thin-left'} color={'#fff'} size={22} />
          {Platform.OS === 'ios' ? <Text style={{ color: '#fff', marginLeft: 0, fontSize: 18 }}>Back</Text> : null}
        </TouchableOpacity>
      );
  }

  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name={'Splash'} component={SplashScreen} />
      <AuthStack.Screen name={'Login'} component={Login} />
      <AuthStack.Screen name={'ForgotPassword'} component={ForgotPassword} />
      <AuthStack.Screen options={{ title: 'Email OTP Reset Password' }} name={'EmaiOTPResetPassword'} component={ResetPassword} />
      <AuthStack.Screen name={'WritePassword'} component={WritePassword} />
      <AuthStack.Screen name={'PasswordUpdated'} component={PasswordUpdated} />
      <AuthStack.Screen
        options={{
          headerShown: true,
          title: 'Maintenance Report',
          headerTintColor: '#fff',
          headerStyle: {
            backgroundColor: '#302369',
          },
        }}
        name={'Home'}
        component={Home}
      />
      <AuthStack.Screen
        options={{
          headerShown: true,
          headerLeft: null,
          title: 'Clock in / Clock out',
          headerTintColor: '#fff',
          headerStyle: {
            backgroundColor: '#302369',
          },
          headerRight: () => <NavigationDrawerStructure navigationProps={navigation} />,
        }}
        name={'ClockIn'}
        component={ClockIn}
      />
      <AuthStack.Screen options={hourlyEntry} name={'HourlyEntry'} component={HourlyEnteries} />
      <AuthStack.Screen
        options={{
          headerShown: true,
          title: `'${moment().format('hh:mm A')} Security Tour Report'`,
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontSize: 16,
          },
          headerStyle: {
            backgroundColor: '#302369',
          },
          headerRight: () => <NavigationDrawerStructure navigationProps={navigation} />,
        }}
        name={'SecurityReports'}
        component={SecurityReports}
      />
      <AuthStack.Screen name={'ReportSubmitted'} component={ReportSubmitted} />
      <AuthStack.Screen options={logScreen} name={'Logs'} component={Logs} />
      <AuthStack.Screen options={schduleScreen} name={'Schedule'} component={Schedule} />
      <AuthStack.Screen
        options={{
          headerShown: true,
          title: 'Request Day/Time Off',
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontSize: 18,
          },
          headerStyle: { backgroundColor: '#302369' },
          headerRight: () => <NavigationDrawerStructure navigationProps={navigation} />,
        }}
        name={'DayTimeOff'}
        component={DayTimeOff}
      />
      <AuthStack.Screen options={notifyScreen} name={'Notifications'} component={Notifications} />
      <AuthStack.Screen options={hourScreen} name={'HourlyReport'} component={HourlyRepots} />
      <AuthStack.Screen options={incidentScreen} name={'IncidentReport'} component={IncidentReport} />
      <AuthStack.Screen
        options={{
          headerShown: true,
          title: 'Create Parking Ticket',
          headerTitleStyle: {
            fontSize: 18,
          },
          headerTintColor: '#fff',
          headerStyle: { backgroundColor: '#302369' },
        }}
        name={'ParkingTicket'}
        component={ParkingTicket}
      />
      <AuthStack.Screen options={parkingScreen} name={'ParkingTicketList'} component={ParkingTicketList} />
      <AuthStack.Screen
        options={{
          headerShown: true,
          title: 'Time off schedule',
          headerTitleStyle: {
            fontSize: 18,
          },
          headerTintColor: '#fff',
          headerStyle: { backgroundColor: '#302369' },
          headerRight: () => <NavigationDrawerStructure navigationProps={navigation} />,
        }}
        name={'OffSchdule'}
        component={OffSchedule}
      />
      <AuthStack.Screen options={authScreen} name={'Message'} component={Message} />

      <AuthStack.Screen
        options={{
          headerShown: true,
          title: 'Message List',
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontSize: 18,
          },
          headerStyle: { backgroundColor: '#302369' },
          headerRight: () => <NavigationDrawerStructure navigationProps={navigation} />,
        }}
        name={'MessageList'}
        component={MassageList}
      />
      <AuthStack.Screen
        options={{
          headerShown: true,
          title: 'Message',
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontSize: 18,
          },
          headerStyle: { backgroundColor: '#302369' },
          headerRight: () => <NavigationDrawerStructure navigationProps={navigation} />,
        }}
        name={'ThreadMassage'}
        component={ThreadMassage}
      />
      <AuthStack.Screen name={'MainTabScreen'} component={MainTabScreen} />
    </AuthStack.Navigator>
  );
};
export default AuthStackNavigator;
