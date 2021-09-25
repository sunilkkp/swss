/* eslint-disable no-shadow */
/* eslint-disable react-native/no-inline-styles */
/* eslint-disable no-alert */
/* eslint-disable eqeqeq */
import React, { useState } from 'react';
import { View, Text, Image, ScrollView, TextInput, Alert } from 'react-native';
import { mainStyle } from '../style/styleSheet';
import { Form, Item, Button } from 'native-base';
import ApiService from '../hooks/ApiService';
import { DotIndicator } from 'react-native-indicators';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ForgotPassword = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [emailError, setemailError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const submit = () => {
    if (email !== '') {
      setIsLoading(true);
      ApiService.post('verifycode', {
        email: email,
      })
        .then(response => {
          console.log(response, ' Working on');
          if (response.data.status == true) {
            console.log(response, ' Working on');
            Alert.alert('Send Otp', response.data.message, [
              {
                text: 'OK',
                onPress: () => navigation.navigate('EmaiOTPResetPassword', { email: email }),
              },
            ]);
            setIsLoading(false);
            AsyncStorage.setItem('email', email);
          } else if (response.data.status === false) {
            alert(response.data.message);
            setIsLoading(false);
          } else {
            alert('Please enter vaild email');
            setIsLoading(false);
          }
        })
        .catch(error => {
          console.log('login error', error);
          setIsLoading(false);
        });
    }
    if (email != '') {
      setemailError('');
    } else {
      setemailError('Email is required');
    }
  };
  return (
    <ScrollView style={{ backgroundColor: '#fff' }}>
      <View style={mainStyle.container} behavior="padding">
        <View style={{ marginTop: 40 }}>
          <Image style={mainStyle.logo} source={require('../assets/logo.png')} />
        </View>
        <View>
          <Text style={mainStyle.forgotHeader}>Reset Password</Text>
        </View>

        <View style={mainStyle.forgoText}>
          <Text style={mainStyle.forgoTxtWidth}>Please enter your email address. You will receive an email with your OTP code.</Text>
        </View>

        <Form style={mainStyle.formType}>
          <Item style={mainStyle.textAln}>
            <TextInput style={mainStyle.fogotInput} value={email} onChangeText={email => setEmail(email)} onChange={() => setemailError('')} placeholder="Enter your email" />
          </Item>
          <Text style={[mainStyle.forReq, { marginLeft: 45 }]}>{emailError}</Text>
          <Item style={mainStyle.inputBorder}>
            <Button block style={mainStyle.logBtn} onPress={submit}>
              {isLoading ? <DotIndicator size={8} animating={true} isLoading={isLoading} color={'#fff'} /> : <Text style={mainStyle.loginText}>Send OTP</Text>}
            </Button>
          </Item>
        </Form>
        <View style={{ marginTop: '40%', height: 90 }}>
          <Text>
            Remember password?{' '}
            <Text style={{ color: '#302369' }} onPress={() => navigation.navigate('Login')}>
              Log In
            </Text>
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};
export default ForgotPassword;
