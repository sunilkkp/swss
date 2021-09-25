/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eqeqeq */
/* eslint-disable no-alert */
import React, { useState } from 'react';
import { ScrollView, View, Image, Text, Alert } from 'react-native';
import { mainStyle } from '../style/styleSheet';
import { Form, Item, Button, Input } from 'native-base';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ApiService from '../hooks/ApiService';
import { DotIndicator } from 'react-native-indicators';

const WritePassword = ({ navigation }) => {
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [matchPasswordError, setMatchPasswordError] = useState('');
  const [passwordConfirmError, setPasswordConfirmError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const submit = async () => {
    var email = await AsyncStorage.getItem('email', email);
    if (password !== '' && passwordConfirm !== '') {
      setIsLoading(true);
      ApiService.post('forgetpasword', {
        email: email,
        password: password,
      })
        .then(response => {
          if (response.data.status == true) {
            Alert.alert('Update', response.data.message, [
              {
                text: 'OK',
                onPress: () => navigation.navigate('PasswordUpdated'),
              },
            ]);
            setIsLoading(false);
          } else {
            alert(response.data.message);
            setIsLoading(false);
          }
          console.log(response);
        })
        .catch(error => {
          console.log('login error', error);
          setIsLoading(false);
        });
    }
    if (password != '') {
      setPasswordError('');
    } else {
      setPasswordError('Please enter new password');
    }
    if (passwordConfirm != '') {
      setPasswordConfirmError('');
    } else {
      setPasswordConfirmError('Please enter your confirm password');
    }
    if (password == passwordConfirm) {
      setMatchPasswordError('');
    } else {
      setMatchPasswordError('Please enter your same password');
    }
    // navigation.navigate('PasswordUpdated');
  };
  return (
    <ScrollView style={{ backgroundColor: '#fff' }}>
      <View style={mainStyle.container}>
        <View style={{ marginTop: 20 }}>
          <Image style={mainStyle.logo} source={require('../assets/logo.png')} />
        </View>
        <View>
          <Text style={mainStyle.resetText}>Write your new password</Text>
        </View>
        <Item style={mainStyle.inputBorder}>
          <View style={mainStyle.forgoText}>
            <Text style={mainStyle.resetWrtWidth}>Your new password must not be the same to your current password.</Text>
          </View>
        </Item>
        <Form>
          <Item style={mainStyle.inputBorder}>
            <View style={mainStyle.iconWrite}>
              <Input style={mainStyle.formInput} secureTextEntry={true} value={password} placeholder="Password" onChangeText={_password => setPassword(_password)} onChange={() => setPasswordError()} />
            </View>
          </Item>
          {passwordError ? <Text style={mainStyle.required}>{passwordError}</Text> : null}
          <Item style={mainStyle.inputBorder}>
            <View style={mainStyle.iconWrite}>
              <Input style={mainStyle.formInput} secureTextEntry={true} placeholder="Confirm Password" value={passwordConfirm} onChangeText={_confirm => setPasswordConfirm(_confirm)} onChange={() => setPasswordConfirmError()} />
            </View>
          </Item>
          {passwordConfirmError ? <Text style={mainStyle.required}>{passwordConfirmError}</Text> : null}
          {matchPasswordError ? <Text style={mainStyle.required}>{matchPasswordError}</Text> : null}
          <Item style={mainStyle.inputBorder}>
            <Button block style={mainStyle.footerBtn} onPress={submit}>
              {isLoading ? <DotIndicator size={8} animating={true} isLoading={isLoading} color={'#fff'} /> : <Text style={mainStyle.loginText}>Confirm New Password</Text>}
            </Button>
          </Item>
        </Form>
      </View>
    </ScrollView>
  );
};

export default WritePassword;
