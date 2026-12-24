import { test } from 'node:test'
import assert from 'node:assert/strict'
import { total } from './replay.mjs'
const a={tenant:1,source:'A',order:'X',event:4,units:'3000000'}
const b={...a,event:5,units:'900000'}
test('an identical event may be delivered twice',()=>{
  assert.equal(total([a,a]),3000000n)
})
test('two different transfers can occur in one order',()=>{
  assert.equal(total([a,b,a]),3900000n)
})
test('a local batch may contain events from two tenants',()=>{
  assert.equal(total([a,{...a,tenant:2}]),6000000n)
})
test('order and repeat count leave the result unchanged',()=>{
  assert.equal(total([b,a,a,b]),3900000n)
})
