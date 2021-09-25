/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import { mainStyle } from '../style/styleSheet';
import { Item, Button } from 'native-base';

const PasswordUpdated = ({ navigation }) => {
  const submit = () => {
    navigation.navigate('Login');
  };
  return (
    <ScrollView style={{ backgroundColor: '#fff' }}>
      <View style={mainStyle.container}>
        <View style={{ marginTop: 30 }}>
          <Image style={mainStyle.logo} source={require('../assets/logo.png')} />
        </View>
        <View style={mainStyle.updateCheck}>
          <Image style={mainStyle.logoUpdate} source={require('../assets/check.png')} />
        </View>
        <View>
          <Text style={mainStyle.updatePass}>Password Updated!</Text>
        </View>
        <View>
          <Text style={mainStyle.updatePassText}>Please login again to access</Text>
        </View>
        <Item style={mainStyle.inputBorder}>
          <Button block style={mainStyle.footerBtn} onPress={submit}>
            <Text style={mainStyle.loginText}>Back To Login</Text>
          </Button>
        </Item>
      </View>
    </ScrollView>
  );
};

export default PasswordUpdated;
