

import http from 'k6/http';
import { check, sleep } from 'k6';


export const options = {

  stages: [
    { duration: '10s', target: 50 },  
    { duration: '30s', target: 300 }, 
    { duration: '10s', target: 0 }    
  ],
  thresholds: {

    http_req_duration: ['p(95) < 150'], 

    http_req_failed: ['rate < 0.01'], 
  },
};


const BASE_URL = 'http://localhost:3000/lances';


const AUCTION_ID = 11; 


export default function () {

  const userId = __VU + __ITER * 1000; 
  

  const amount = 500 + __ITER * 0.01 + __VU * 0.0001; 

  const payload = JSON.stringify({
    auction_id: AUCTION_ID,
    amount: parseFloat(amount.toFixed(4)), 
    user_id: userId,
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

 
  const res = http.post(BASE_URL, payload, params);


  check(res, {
    'Status 202 (Accepted)': (r) => r.status === 202,
  });
  

  sleep(0.05); 
}
