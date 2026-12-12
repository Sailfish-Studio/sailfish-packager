import {test} from 'vitest';
import assert from 'node:assert';
import escapeXML from "../../src/common/escape-xml.ts";

test('escapeXML', () => {
  assert.deepStrictEqual(escapeXML('abc<>"\'&def'), 'abc&lt;&gt;&quot;&apos;&amp;def')
});
