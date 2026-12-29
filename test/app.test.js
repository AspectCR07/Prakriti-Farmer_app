'use strict';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const app = require('../server');
const { stateCrops, crops, issues, diseases } = require('../lib/data');
const { getAdvice } = require('../lib/advice');

let server;
let base;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://localhost:${server.address().port}`;
});
after(() => server.close());

test('every state, crop and issue combination returns advice', () => {
  for (const [state, list] of Object.entries(stateCrops)) {
    for (const crop of list) {
      assert.ok(crops[crop], `${crop} has no crop profile`);
      for (const issue of Object.keys(issues)) {
        const advice = getAdvice({ state, crop, issue });
        assert.ok(advice.steps.length > 0);
        assert.equal(advice.issue, issues[issue].label);
      }
    }
  }
});

test('advice takes the crop into account', () => {
  assert.match(getAdvice({ state: 'Assam', crop: 'Tea', issue: 'acidic' }).cropNote, /do not add lime/);
  assert.match(getAdvice({ state: 'Punjab', crop: 'Wheat', issue: 'acidic' }).cropNote, /Aim for that range/);
  assert.match(getAdvice({ state: 'Punjab', crop: 'Rice', issue: 'hardpan' }).cropNote, /Puddled rice/);
});

test('invalid selections are rejected', () => {
  assert.equal(getAdvice(), null);
  assert.equal(getAdvice({ state: 'Punjab', crop: 'Tea', issue: 'dry' }), null);
  assert.equal(getAdvice({ state: 'constructor', crop: 'Tea', issue: 'dry' }), null);
  assert.equal(getAdvice({ state: 'Punjab', crop: 'Wheat', issue: 'toString' }), null);
  assert.equal(getAdvice({ state: ['Punjab'], crop: 'Wheat', issue: 'dry' }), null);
});

test('every disease photo exists', () => {
  for (const { image } of diseases) {
    assert.ok(fs.existsSync(path.join(__dirname, '../public/images', image)), image);
  }
});

test('home page lists the states, issues and diseases', async () => {
  const res = await fetch(base);
  const html = await res.text();
  assert.equal(res.status, 200);
  for (const text of [...Object.keys(stateCrops), ...diseases.map((d) => d.name)]) {
    assert.ok(html.includes(text), text);
  }
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, 'ids must be unique');
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(ids.includes(target), `#${target} has no target`);
  }
  for (const [, asset] of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) {
    assert.equal((await fetch(base + asset)).status, 200, asset);
  }
});

test('advice API answers valid and invalid requests', async () => {
  const ok = await fetch(`${base}/api/advice?state=Punjab&crop=Wheat&issue=dry`);
  assert.equal(ok.status, 200);
  assert.equal((await ok.json()).crop, 'Wheat');
  const bad = await fetch(`${base}/api/advice?state=Punjab`);
  assert.equal(bad.status, 400);
  assert.ok((await bad.json()).error);
});

test('unknown pages return 404', async () => {
  assert.equal((await fetch(`${base}/nope`)).status, 404);
});
