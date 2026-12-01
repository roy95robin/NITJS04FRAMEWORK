
// Hooks - a special method used to perform setup and tear down process. 

// Different hooks in playwright::: 
/*
There are 4 types of hooks present in playwright:: 

1. test.beforeAll()-- it will get executed before any of the testcase. 
if you have 10 testcase , then this will get executed exactly once before starting the execution. 
db connection

2. test.beforeEach()*** -- it will get executed before every testcase 
if you have 10 TC, then before each will get executed for 10 time
    Ex: launch url . launch browser

3. test.afterEach() --  it will get executed after every testcase 
    if you have 10 testcase , it will get executed 10 time
    Ex: closing of browser

4. test.afterAll() -- it will get executed for one time after completing all the TC execution. 
    ex: report generation., DB closure 

    // Execution flow of hooks 
    1 2 3 4


*/


import {test,expect} from '@playwright/test'

test.afterEach(async()=>{
console.log('after each');
})
test.beforeAll(async()=>{
console.log('Before All');
})
test.beforeEach(async()=>{
console.log('before each');
})
test.afterAll(async()=>{
console.log('after all');
})

test('test1',async()=>{
    console.log('this is testcase 1');
})
test('test2',async()=>{
    console.log('this is testcase 2');
})
test('test3',async()=>{
    console.log('this is testcase 3');
})