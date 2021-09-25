/* eslint-disable no-unused-vars */
/* eslint-disable eqeqeq */
/* eslint-disable react-native/no-inline-styles */
/* eslint-disable no-alert */
import React, { useState } from 'react';
import { useStore, useUpdateStore } from '../services/Store';
import { View, Text, Image, ScrollView } from 'react-native';
import { Form, Item, Input, Button } from 'native-base';
import CheckBox from '@react-native-community/checkbox';
import { mainStyle } from '../style/styleSheet';
import { TouchableOpacity } from 'react-native';
import { SkypeIndicator } from 'react-native-indicators';
import Icon from 'react-native-vector-icons/FontAwesome';
import ApiService from '../hooks/ApiService';
import AsyncStorage from '@react-native-async-storage/async-storage';

Icon.loadFont();
const Login = ({ navigation }) => {
  const state = useStore();
  const setState = useUpdateStore();
  const [toggleCheckBox, setToggleCheckBox] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setemailError] = useState('');
  const [show, setShow] = useState(false);
  const [visible, setVisible] = useState(true);
  const [massage, setMassage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setpasswordError] = useState('');
  const clearState = () => {
    setEmail('');
    setPassword('');
  };

  const saveData = (user_id, access_token, userData) => {
    state.user_id = user_id;
    state.access_token = access_token;
    state.userData = userData;
    setState(state);
  };
  const submit = () => {
    if (email !== '' && password !== '') {
      setIsLoading(true);
      ApiService.post('login', {
        email: email,
        password: password,
        remember_me: toggleCheckBox,
      })
        .then(response => {
          let resData = response.data;
          if (resData.access_token !== undefined && resData.access_token.length > 0 && resData.status === true) {
            setIsLoading(false);
            saveData(resData.user.id, resData.access_token, resData.user);
            navigation.navigate('MainTabScreen');
            clearState();
            try {
              AsyncStorage.setItem('userToken', JSON.stringify(resData));
              AsyncStorage.setItem('userRemeberMe', JSON.stringify(toggleCheckBox));
            } catch (e) {
              console.log(e);
            }
          } else if (resData.status == false) {
            alert('Wrong username and password');
            console.log(resData, 'res');
            setIsLoading(false);
          } else {
            alert(resData.password[0]);
            console.log(resData.access_token);
            setIsLoading(false);
          }
        })
        .catch(error => {
          console.log('login error', error);
          setMassage('Network Error');
          setIsLoading(false);
        });
    }
    if (email !== '') {
      setemailError('');
    } else {
      setemailError('Username or email is required');
    }
    if (password !== '') {
      setpasswordError('');
    } else {
      setpasswordError('Your Password is not empty');
    }
  };

  const [counter, setCount] = useState({ count: 0 });
  const rerender = () => {
    let tempCount = 1 + counter.count;
    setCount({ count: tempCount });
  };

  return (
    <ScrollView style={{ backgroundColor: '#fff' }}>
      <View style={mainStyle.container} behavior="padding">
        <View>
          <Text style={mainStyle.loginHeader}>Welcome</Text>
        </View>
        <View>
          <Image style={mainStyle.logo} source={require('../assets/logo.png')} />
        </View>
        <View>
          <Text style={{ marginTop: 5, fontSize: 15, color: 'red' }}>{massage}</Text>
        </View>
        <View>
          <Text style={mainStyle.bottomContent}>Employee Login</Text>
        </View>
        <Form>
          <Item style={mainStyle.inputBorder}>
            <Text style={mainStyle.label}>Username or E-mail</Text>
          </Item>
          <Item style={mainStyle.inputBorder}>
            <Input style={mainStyle.formInput} value={email} onChangeText={_email => setEmail(_email)} onChange={() => setemailError('')} placeholder="user@gmail.com" />
          </Item>
          <Text style={mainStyle.required}>{emailError}</Text>
          <Item style={mainStyle.inputBorder}>
            <Text style={mainStyle.label}>Password</Text>
          </Item>
          <Item style={mainStyle.inputBorder}>
            <View style={mainStyle.iconContainer}>
              <Input style={mainStyle.formInput} secureTextEntry={visible} placeholder="Password" value={password} onChangeText={_password => setPassword(_password)} onChange={() => setpasswordError()} />
              <TouchableOpacity
                style={mainStyle.passIcon}
                onPress={() => {
                  setVisible(!visible);
                  setShow(!show);
                }}
              >
                <Icon name={show === false ? 'eye' : 'eye-slash'} color="grey" size={19} />
              </TouchableOpacity>
            </View>
          </Item>
          <Text style={mainStyle.required}>{passwordError}</Text>

          <Item style={mainStyle.inputBorder}>
            <CheckBox disabled={false} tintColors={{ true: '#302369' }} value={toggleCheckBox} onValueChange={newValue => setToggleCheckBox(newValue)} style={mainStyle.checkbox} />
            <Text style={mainStyle.chkLabel}>Keep me signed in</Text>
          </Item>
          <View style={{ marginTop: 20 }}>
            <Item style={mainStyle.inputBorder}>
              <Button block style={mainStyle.logBtn} onPress={submit}>
                {isLoading ? <SkypeIndicator size={25} animating={true} isLoading={isLoading} color={'#fff'} /> : <Text style={mainStyle.loginText}>Log in</Text>}
              </Button>
            </Item>
          </View>
          <Item style={mainStyle.inputBorder}>
            <Text
              style={mainStyle.forgotText}
              onPress={() => {
                navigation.navigate('ForgotPassword');
              }}
            >
              Forgot your password?
            </Text>
          </Item>
        </Form>
      </View>
    </ScrollView>
  );
};

export default Login;
