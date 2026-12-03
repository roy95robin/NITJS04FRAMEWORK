# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api.spec.ts >> delete response
- Location: tests\api.spec.ts:87:1

# Error details

```
SyntaxError: Unexpected end of JSON input
```

# Test source

```ts
  1   | 
  2   | //Basic of  API automation using playwright: 
  3   | // https://reqres.in/
  4   | 
  5   | /*
  6   | what is API testing?
  7   | API testing is a type of software testing that focuses on verifying the functionality, reliability, performance, 
  8   | and security of application programming interfaces (APIs). 
  9   | APIs are sets of rules and protocols that allow different software applications to communicate with each other. 
  10  | API testing ensures that these interfaces work as expected and meet the requirements of the application.
  11  | 
  12  | Different API methods:
  13  | 1. GET: The GET method is used to retrieve data from a server. 
  14  | 2. POST: The POST method is used to send data to a server to create a new resource. 
  15  | 3. PUT: The PUT method is used to update an existing resource on the server. It replaces the current representation of the resource with the new data provided in the request.
  16  | 4. DELETE: The DELETE method is used to remove a specified resource from the server. 
  17  | 5. Patch: The PATCH method is used to apply partial modifications to a resource on the server.
  18  | 
  19  | Different between Put and Patch:
  20  | - PUT: The PUT method is used to update an entire resource. When you send a PUT request, you typically provide the complete representation of the resource, and the server replaces the existing resource with the new data. If the resource does not exist, it may create a new one.
  21  | - PATCH: The PATCH method is used to apply partial updates to a resource. Instead of sending the entire representation of the resource, you only send the specific changes you want to make. The server then applies those changes to the existing resource without replacing it entirely.
  22  | 
  23  | // Different status code in API testing:
  24  | 1. 200 OK: The request was successful, and the server returned the requested data.
  25  | 2. 201 Created: The request was successful, and a new resource was created as a result.
  26  | 3. 400 Bad Request: The server could not understand the request due to invalid syntax or missing parameters.
  27  | 4. 401 Unauthorized: The request requires authentication, and the client has not provided valid credentials.
  28  | 
  29  | // Different url for API testing:
  30  | 
  31  | for get:  https://reqres.in/api/users?page=2
  32  | for post: https://reqres.in/api/users
  33  | for put : https://reqres.in/api/users/2
  34  | for delete: https://reqres.in/api/users/2
  35  | for patch: https://reqres.in/api/users/2
  36  | 
  37  | */
  38  | 
  39  | import {test,expect} from '@playwright/test'
  40  | 
  41  | const API_KEY = 'free_user_3HE2Rmb19cz1w3BwMzkdErfZHiT'
  42  | 
  43  | test('get response', async({request})=>{
  44  | 
  45  |     const response = await request.get('https://reqres.in/api/users?page=1',{
  46  |         headers:{
  47  |             'x-api-key':API_KEY
  48  |         }
  49  |     })
  50  |         expect(response.status()).toBe(200)
  51  |         const data = await response.json()
  52  |         console.log(data)
  53  | })
  54  | 
  55  | test('post response', async({request})=>{
  56  | 
  57  |     const response = await request.post('https://reqres.in/api/users',{
  58  |         headers:{
  59  |             'x-api-key':API_KEY
  60  |         },
  61  |         data:{
  62  |             name:'Robin',
  63  |             job:'QA'
  64  |         },
  65  |     })
  66  |         console.log('Status code to be', response.status());
  67  |         console.log(await response.json())
  68  |         expect(response.status()).toBe(201)
  69  | })
  70  | 
  71  | test('put response', async({request})=>{
  72  | 
  73  |     const response = await request.put('https://reqres.in/api/users/2',{
  74  |         headers:{
  75  |             'x-api-key':API_KEY
  76  |         },
  77  |         data:{
  78  |             name:'Robin',
  79  |             job:'Tutor'
  80  |         },
  81  |     })
  82  |         console.log('Status code to be', response.status());
  83  |         console.log(await response.json())
  84  |         expect(response.status()).toBe(200)
  85  | })
  86  | 
  87  | test('delete response', async({request})=>{
  88  | 
  89  |     const response = await request.delete('https://reqres.in/api/users/2',{
  90  |         headers:{
  91  |             'x-api-key':API_KEY
  92  |         },
  93  |     })
  94  |         console.log('Status code to be', response.status());
> 95  |         console.log(await response.json())
      |                     ^ SyntaxError: Unexpected end of JSON input
  96  |         expect(response.status()).toBe(204)
  97  | })
  98  | 
  99  | 
  100 | 
  101 | 
```