import { test, expect,request } from 'playwright/test';

test('API Test', async ({ request }) => {
  const response = await request.get('https://api.restful-api.dev/objects');
  let responsebody = response.json();
  console.log(responsebody);
  
}
);