/* eslint-disable no-shadow */
import environment from '../environment';
import axios from 'axios';

const headers = {
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Method': 'POST',
  },
};

const ApiService = {
  post: (url, data, access_token = false) => {
    let header = Object.assign({}, headers);
    if (access_token) {
      header.headers.Authorization = `Bearer ${access_token}`;
    }
    console.log(environment.url + url, data);
    return axios.post(environment.url + url, data, header);
  },
  get: (url, access_token = false) => {
    let header = Object.assign({}, headers);
    if (access_token) {
      header.headers.Authorization = `Bearer ${access_token}`;
    }
    console.log(environment.url);
    return axios.get(environment.url + url);
  },
  postwithfile: (url, data, access_token = false) => {
    const headers = {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    };
    if (access_token) {
      headers.headers.Authorization = `Bearer ${access_token}`;
    }
    console.log(environment.url + url, data);
    return axios.post('environment.url', data, headers);
    // console.log('environment', environment);
    // const [state, setLocalState] = useContext(Context);
    // let xhr = new XMLHttpRequest();
    // xhr.onerror(e => {
    //   console.log('error', e);
    // });
    // xhr.open('POST', environment.url + url, true);
    // xhr.setRequestHeader('Content-Type', 'multipart/form-data');
    // xhr.setRequestHeader('Accept', 'application/json');
    // xhr.setRequestHeader('Access-Control-Allow-Origin', '*');
    // xhr.setRequestHeader('Access-Control-Allow-Method', 'POST');
    // xhr.setRequestHeader('Authorization', `Bearer ${access_token}`);
    // xhr.send(data);
    // xhr.addEventListener('error', function (e) {
    //   console.log('error', e);
    // });
    // xhr.onload = function (response) {
    //   console.log(response);
    // };
  },
};

export default ApiService;
