import test from 'node:test';
import assert from 'node:assert/strict';
import {validateReview} from '../src/review.js';
test('acepta lista de hallazgos',()=>assert.equal(validateReview({issues:[]}).issues.length,0));
test('rechaza respuesta inválida',()=>assert.throws(()=>validateReview({message:'oops'})));
