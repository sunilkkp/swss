/* eslint-disable no-unused-vars */
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState, useContext } from 'react';
import { Dimensions } from 'react-native';

const initalState = {
  loading: true,
  callApiDataGet: false,
  isCounterEnable: true,
};

const SystemContext = React.createContext();
const SetSystemContext = React.createContext();

export function useSystem() {
  return useContext(SystemContext);
}

export function useUpdateSystem() {
  return useContext(SetSystemContext);
}

const System = ({ children }) => {
  const [system, setSystem] = useState(initalState);
  const updateSystem = value => {
    setSystem(value);
    try {
      let stringState = JSON.stringify(value);
      AsyncStorage.setItem('localstate', stringState);
    } catch (e) {
      console.log('saving async storage issue', e);
    }
  };

  // const loadLocalState = () => {
  //   return new Promise(function (resolve, reject) {
  //     AsyncStorage.getItem('localstate', _state => {
  //       if (_state !== null) {
  //         setState(JSON.parse(_state));
  //       }
  //       resolve(true);
  //     });
  //   });
  // };

  return (
    <SystemContext.Provider value={system}>
      <SetSystemContext.Provider value={updateSystem}>{children}</SetSystemContext.Provider>
    </SystemContext.Provider>
  );
};

export default System;
