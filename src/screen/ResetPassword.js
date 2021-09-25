/* eslint-disable no-shadow */
/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eqeqeq */
/* eslint-disable no-alert */
import React, { useState } from 'react';
import { View, Text, Image, ScrollView, TextInput, Alert } from 'react-native';
import { mainStyle } from '../style/styleSheet';
import { Form, Item, Button } from 'native-base';
import ApiService from '../hooks/ApiService';
import { DotIndicator } from 'react-native-indicators';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ResetPassword = ({ navigation }) => {
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const submit = async () => {
    var email = await AsyncStorage.getItem('email', email);
    if (otp !== '') {
      setIsLoading(true);
      ApiService.post('matchotp', {
        verification_code: otp,
        email: email,
      })
        .then(response => {
          console.log(response);
          if (response.data.status == true) {
            console.log(response);
            Alert.alert('Confirm Otp', response.data.message, [
              {
                text: 'OK',
                onPress: () => navigation.navigate('WritePassword'),
              },
            ]);
            setIsLoading(false);
          } else if (response.data.status == false) {
            alert(response.data.message);
            setIsLoading(false);
          } else {
            alert('Something went wrong');
            setIsLoading(false);
          }
        })
        .catch(error => {
          console.log('login error', error);
          setIsLoading(false);
        });
    }
    if (otp != '') {
      setOtpError('');
    } else {
      setOtpError('Please enter your OTP');
    }
    // navigation.navigate('WritePassword');
  };
  return (
    <ScrollView style={{ backgroundColor: '#fff' }}>
      <View style={mainStyle.container}>
        <View style={{ marginTop: 20 }}>
          <Image style={mainStyle.logo} source={require('../assets/logo.png')} />
        </View>
        <View>
          <Text style={mainStyle.resetText}>OTP sent to your Email</Text>
        </View>
        <Item style={mainStyle.inputBorder}>
          <View style={mainStyle.forgoText}>
            <Text style={mainStyle.resetTxtWidth}>Request confirmed. Please copy and paste the 4-digit OTP</Text>
          </View>
        </Item>
        <Form style={mainStyle.formType}>
          <Item style={mainStyle.enterOtp}>
            <TextInput style={mainStyle.fogotInput} placeholder="Enter your OTP" value={otp} onChangeText={otp => setOtp(otp)} onChange={() => setOtpError('')} />
          </Item>
          <Text style={[mainStyle.forReq, { marginLeft: 45, marginBottom: 0 }]}>{otpError}</Text>
          <Item style={mainStyle.inputBorder}>
            <Button block style={mainStyle.logBtn} onPress={submit}>
              {isLoading ? <DotIndicator size={8} animating={true} isLoading={isLoading} color={'#fff'} /> : <Text style={mainStyle.loginText}>Submit</Text>}
            </Button>
          </Item>
        </Form>
      </View>
    </ScrollView>
  );
};

export default ResetPassword;
