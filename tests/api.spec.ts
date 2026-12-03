
//Basic of  API automation using playwright: 
// https://reqres.in/

/*
what is API testing?
API testing is a type of software testing that focuses on verifying the functionality, reliability, performance, 
and security of application programming interfaces (APIs). 
APIs are sets of rules and protocols that allow different software applications to communicate with each other. 
API testing ensures that these interfaces work as expected and meet the requirements of the application.

Different API methods:
1. GET: The GET method is used to retrieve data from a server. 
2. POST: The POST method is used to send data to a server to create a new resource. 
3. PUT: The PUT method is used to update an existing resource on the server. It replaces the current representation of the resource with the new data provided in the request.
4. DELETE: The DELETE method is used to remove a specified resource from the server. 
5. Patch: The PATCH method is used to apply partial modifications to a resource on the server.

Different between Put and Patch:
- PUT: The PUT method is used to update an entire resource. When you send a PUT request, you typically provide the complete representation of the resource, and the server replaces the existing resource with the new data. If the resource does not exist, it may create a new one.
- PATCH: The PATCH method is used to apply partial updates to a resource. Instead of sending the entire representation of the resource, you only send the specific changes you want to make. The server then applies those changes to the existing resource without replacing it entirely.

// Different status code in API testing:
1. 200 OK: The request was successful, and the server returned the requested data.
2. 201 Created: The request was successful, and a new resource was created as a result.
3. 204 No Content: The request was successful, but there is no content to return in the response.
4. 400 Bad Request: The server could not understand the request due to invalid syntax or missing parameters.
5. 401 Unauthorized: The request requires authentication, and the client has not provided valid credentials.
6. 404 Not Found: The requested resource could not be found on the server.
7. 500 Internal Server Error: The server encountered an unexpected condition that prevented it from fulfilling the request.
// Different url for API testing:

for get:  https://reqres.in/api/users?page=2
for post: https://reqres.in/api/users
for put : https://reqres.in/api/users/2
for delete: https://reqres.in/api/users/2
for patch: https://reqres.in/api/users/2

*/

import {test,expect} from '@playwright/test'

const API_KEY = process.env.REQRES_API_KEY ?? ''

test('get response', async({request})=>{

    const response = await request.get('https://reqres.in/api/users?page=1',{
        headers:{
            'x-api-key':API_KEY
        }
    })
        expect(response.status()).toBe(200)
        const data = await response.json()
        console.log(data)
})

test('post response', async({request})=>{

    const response = await request.post('https://reqres.in/api/users',{
        headers:{
            'x-api-key':API_KEY
        },
        data:{
            name:'Robin',
            job:'QA'
        },
    })
        console.log('Status code to be', response.status());
        console.log(await response.json())
        expect(response.status()).toBe(201)
})

test('put response', async({request})=>{

    const response = await request.put('https://reqres.in/api/users/2',{
        headers:{
            'x-api-key':API_KEY
        },
        data:{
            name:'Robin',
            job:'Tutor'
        },
    })
        console.log('Status code to be', response.status());
        console.log(await response.json())
        expect(response.status()).toBe(200)
})

test('delete response', async({request})=>{

    const response = await request.delete('https://reqres.in/api/users/2',{
        headers:{
            'x-api-key':API_KEY
        },
    })
        console.log('Status code to be', response.status());
        expect(response.status()).toBe(204)
})


// patch response is assignment.
