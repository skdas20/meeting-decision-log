import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyze} from '../site/model.js';
test('separates action ownership from decisions',()=>assert.match(analyze(['Kickoff','Action | Editor | 2028-02-29 | Review\nDecision | Ship the sample']),/Decisions[\s\S]*Ship the sample[\s\S]*Actions[\s\S]*Owner: Editor/));
test('does not silently roll impossible dates into the next month',()=>assert.throws(()=>analyze(['','Action | Editor | 2026-02-29 | Review']),/Line 1/));
