import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState, useContext } from 'react';

const initalState = {
  user_id: null,
  access_token: null,
  userData: null,
  isPositionOK: false,
  employee: null,
  // shift: {
  //   state: null, // fetching_data_from_server, shift_complete, fetch_data_from_server_failed, fetch_data_from_server_success, shift_not_start, shift_started,
  //   insideProperty: null,
  //   insidePropertyPrevState: null,
  //   record: null,
  // },.
  currentShiftLive: false,
  currentShift: null,
  shifts: [],
  preLocationDetact: null, // ture(INSIDE) | false(OUTSIDE)
};

const GlobalContext = React.createContext();
const SetGlobalContext = React.createContext();

export function useStore() {
  return useContext(GlobalContext);
}

export function useUpdateStore() {
  return useContext(SetGlobalContext);
}

const Store = ({ children }) => {
  const [state, setState] = useState(initalState);
  const updateState = value => {
    setState(value);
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
    <GlobalContext.Provider value={state}>
      <SetGlobalContext.Provider value={updateState}>{children}</SetGlobalContext.Provider>
    </GlobalContext.Provider>
  );
};

export default Store;
