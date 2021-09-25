/* eslint-disable no-shadow */
/* eslint-disable no-alert */
/* eslint-disable no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import { Text, View, TextInput } from 'react-native';
import { Container, Content, Footer, FooterTab } from 'native-base';
import { mainStyle } from '../style/styleSheet';
import { TouchableHighlight } from 'react-native';
import { Avatar } from 'react-native-elements';
import { useStore, useUpdateStore } from '../services/Store';

const ThreadMassage = () => {
  const [msg, setMsg] = useState('');
  const state = useStore();
  const setState = useUpdateStore();
  const [subMsg, setSubMsg] = useState('');

  return (
    <Container>
      <Content>
        <View style={{ padding: 10, alignItems: 'center' }}>
          <Avatar size="medium" rounded source={require('../assets/avas.png')} />
        </View>
        <Text style={{ padding: 15, paddingTop: 0 }}>To: Admin</Text>
      </Content>
      <Footer>
        <FooterTab style={{ backgroundColor: '#fff', paddingTop: 7, paddingBottom: 5 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', marginRight: 10 }}>
            <Text style={{ width: '16%', marginLeft: 5 }}> Subject </Text>
            <TextInput style={mainStyle.thMsg} underlineColorAndroid="transparent" multiline={true} value={subMsg} onChangeText={subMsg => setSubMsg(subMsg)} />
          </View>
        </FooterTab>
      </Footer>
      <Footer style={{ backgroundColor: '#fff' }}>
        <FooterTab style={{ backgroundColor: '#fff', paddingBottom: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', marginRight: 10 }}>
            <TextInput underlineColorAndroid="transparent" style={[mainStyle.thMsg, { marginRight: 2 }]} multiline={true} value={msg} onChangeText={msg => setMsg(msg)} />
            <TouchableHighlight style={mainStyle.thAA} onPress={() => alert('send')}>
              <Text style={{ color: '#fff', padding: 11 }}>Send</Text>
            </TouchableHighlight>
          </View>
        </FooterTab>
      </Footer>
    </Container>
  );
};

export default ThreadMassage;
