import test from 'node:test'
import assert from 'node:assert/strict'
import { analyze } from '../public/analysis/measure.mjs'
test('excludes duplicate IDs and counts errors',()=>{
 const r=analyze('id,actual,predicted\na,car,bus\na,car,car\nb,car,car')
 assert.equal(r.metrics.Accuracy,'50.0%')
 assert.equal(r.metrics.Duplicates,1)
})
test('rejects a missing prediction',()=>assert.throws(()=>analyze('id,actual,predicted\na,car,')))
