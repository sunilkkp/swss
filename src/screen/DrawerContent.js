/* eslint-disable eqeqeq */
/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Drawer } from 'react-native-paper';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon1 from 'react-native-vector-icons/Octicons';
import FontIcon from 'react-native-vector-icons/FontAwesome';
import AntIcon from 'react-native-vector-icons/AntDesign';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
import { mainStyle } from '../style/styleSheet';
import { useStore, useUpdateStore } from '../services/Store';
import environment from '../environment';

Icon.loadFont();
Icon1.loadFont();
FontIcon.loadFont();
AntIcon.loadFont();

export function DrawerContent(props) {
  const state = useStore();
  const setState = useUpdateStore();
  const userLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure logout!',
      [
        {
          text: 'Cancel',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
        {
          text: 'OK',
          onPress: () => {
            AsyncStorage.clear();
            state.access_token = undefined;
            state.shift = null;
            setState({ ...state });
            props.navigation.navigate('Login');
            console.log('OK Pressed');
          },
        },
      ],
      { cancelable: false },
    );
  };

  let employee_img = environment.assestUrl + state.userData?.employee_image;
  return (
    <View style={{ flex: 1 }}>
      <DrawerContentScrollView {...props}>
        <View style={styles.drawerContent}>
          <View style={styles.userInfoSection}>
            <View style={{ flexDirection: 'row', marginTop: 20, alignItems: 'center' }}>
              {state.userData?.employee_image != undefined ? <Image style={mainStyle.profileImage} source={{ uri: employee_img }} /> : null}
              <View>
                <Text style={styles.title}>
                  {state?.userData?.firstname} {state?.userData?.lastname}
                </Text>
              </View>
            </View>
          </View>
          <View>
            <Text style={{ borderBottomWidth: 2, borderColor: '#00000029' }} />
          </View>
          <Drawer.Section style={styles.drawerSection}>
            <DrawerItem labelStyle={styles.drwLables} icon={() => <Icon1 name="file" size={25} color="#302369" />} label="Logs" onPress={() => props.navigation.navigate('Logs')} />
            <DrawerItem labelStyle={styles.drwLables} icon={() => <FontIcon name="th-list" size={20} color="#302369" />} label="Reports" onPress={() => props.navigation.navigate('Reports')} />
            <DrawerItem labelStyle={styles.drwLables} icon={() => <AntIcon name="bells" size={25} color="#302369" />} label="Notifications" onPress={() => props.navigation.navigate('Notifications')} />
            <DrawerItem labelStyle={styles.drwLables} icon={() => <FontIcon name="comments" size={22} color="#302369" />} label="Message" onPress={() => props.navigation.navigate('MessageList')} />
            <DrawerItem labelStyle={styles.drwLables} icon={() => <Icon name="exit-to-app" size={25} color="#302369" />} label="Log Out" onPress={userLogout} />
          </Drawer.Section>
        </View>
      </DrawerContentScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  drawerContent: {
    flex: 1,
  },
  userInfoSection: {
    paddingLeft: 20,
  },
  title: {
    fontSize: 16,
    color: '#3D3D3D',
    marginLeft: 10,
    fontWeight: '600',
    //fontFamily:"Montserrat-Medium"
  },
  drawerSection: {
    marginTop: 5,
    marginLeft: 15,
  },
  row: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  drwLables: {
    color: '#302369',
    fontWeight: 'bold',
    fontSize: 18,
    // fontFamily: "Montserrat-Regular"
  },
});
