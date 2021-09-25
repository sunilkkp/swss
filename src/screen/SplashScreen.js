/* eslint-disable eqeqeq */
/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import 'react-native-gesture-handler';
import { View, ImageBackground, useWindowDimensions } from 'react-native';
import { useStore, useUpdateStore } from '../services/Store';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SplashScreen = ({ navigation }) => {
  const state = useStore();
  const setState = useUpdateStore();
  const [isLoading] = useState(true);
  const windowWidth = useWindowDimensions().width;
  const windowHeight = useWindowDimensions().height;

  useEffect(() => {
    setTimeout(async () => {
      let userToken;
      let userRemeber;
      var parceToken;
      userToken = null;
      parceToken = null;
      try {
        userToken = await AsyncStorage.getItem('userToken');
        userRemeber = AsyncStorage.getItem('userRemeberMe');
        parceToken = JSON.parse(userToken);
        userRemeber.then(res => {
          if (res == 'true') {
            if (parceToken && parceToken.access_token !== null) {
              state.access_token = parceToken.access_token;
              state.user_id = parceToken.user.id;
              state.userData = parceToken.user;
              setState(state);
              console.log('Login');
              navigation.replace('MainTabScreen');
            } else {
              navigation.replace('Login');
            }
            navigation.replace('MainTabScreen');
            console.log('user => ', res);
          } else {
            navigation.replace('Login');
            console.log('ssssss => ', res);
          }
        });
      } catch (e) {
        console.log('e => ', e);
        navigation.replace('Login');
        AsyncStorage.removeItem('userToken');
        AsyncStorage.removeItem('userRemeberMe');
      }
    }, 2000);
  });

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ImageBackground style={{ width: windowWidth, height: windowHeight }} source={require('../splash.png')}>
          {/* <ActivityIndicator
            style={mainStyle.activityIndicator}
            size="large"
            color="#fff"
          /> */}
        </ImageBackground>
      </View>
    );
  }
};

export default SplashScreen;
