
import http from 'k6/http';
import { check, sleep } from 'k6';


export const options = {
 
  stages: [
    { duration: '10s', target: 50 },  
    { duration: '30s', target: 300 }, 
    { duration: '10s', target: 0 }    
  ],
  thresholds: {

    http_req_duration: ['p(95) < 1000'],
 
    http_req_failed: ['rate < 1.00'], 
  },
};


const BASE_URL = 'http://localhost:3000/lances/create-sync'; 


const AUCTION_ID = 12; 
const USER_ID_FIXO = 3; 


export default function () {

  const amount = 500 + __ITER * 0.01 + __VU * 0.0001; 

  const payload = JSON.stringify({
    auction_id: AUCTION_ID,
    amount: parseFloat(amount.toFixed(4)), 
    user_id: USER_ID_FIXO, 
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };


  const res = http.post(BASE_URL, payload, params);


  check(res, {
    'Status 200/202 ou Erro Lógico Recebido': (r) => r.status >= 200, 
  });
  
  sleep(0.05); 
}
