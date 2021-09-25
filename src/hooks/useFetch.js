/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react';
import { useStore, useUpdateStore } from '../services/Store';
import environment from '../environment';

const useFetch = () => {
  const state = useStore();
  const setState = useUpdateStore();
  const [userProfile, setUserProfile] = useState({});
  let isMounted = true;
  const UserData = () => {
    if (typeof token !== 'undefined' && state.access_token != null) {
      fetch(environment.url + 'user-profile', {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + state.access_token,
        },
      })
        .then(response => response.json())
        .then(res => {
          if (isMounted) {
            setUserProfile(res);
          }
        })
        .catch(error => {
          console.error(error);
        });
      return () => (isMounted = false);
    }
  };

  useEffect(() => {
    UserData();
  });

  return { userProfile, setUserProfile };
};
export default useFetch;
