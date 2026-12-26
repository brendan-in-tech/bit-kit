import test from 'node:test';
import assert from 'node:assert/strict';
import { renderAppName } from '../../src/config.ts';

const template = '<title>%APP_NAME%</title><h1>%APP_NAME%</h1>';

test('replaces both name placeholders literally, including dollar syntax', () => {
  const name = "Save $$ $&";
  assert.equal(renderAppName(template, name), '<title>Save $$ $&amp;</title><h1>Save $$ $&amp;</h1>');
});

test('escapes markup and ampersands in the app name', () => {
  assert.equal(renderAppName(template, 'A & B <tool>'), '<title>A &amp; B &lt;tool&gt;</title><h1>A &amp; B &lt;tool&gt;</h1>');
});
