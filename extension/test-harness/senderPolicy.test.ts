import { describe, expect, it } from 'vitest';
import { isAllowedFromSender } from '../src/background/senderPolicy.js';

const extensionId = 'lmhkpmbekcpmknklioeibfkpmmfibljd';
const extensionPage = { id: extensionId };
const webPage = {
  id: extensionId,
  tab: { id: 7 } as chrome.tabs.Tab,
};

describe('isAllowedFromSender', () => {
  it.each(['OPTIONS', 'OPEN_OPTIONS'])(
    'allows %s from extension pages',
    (type) => {
      expect(isAllowedFromSender(type, extensionPage, extensionId)).toBe(true);
    },
  );

  it.each(['OPTIONS', 'OPEN_OPTIONS'])(
    'rejects %s relayed from a web page',
    (type) => {
      expect(isAllowedFromSender(type, webPage, extensionId)).toBe(false);
    },
  );

  it('rejects OPTIONS from another extension', () => {
    expect(
      isAllowedFromSender('OPTIONS', { id: 'otherextension' }, extensionId),
    ).toBe(false);
  });

  it.each(['OPEN', 'ERROR', 'STOP', 'GET_REPORT', undefined])(
    'leaves %s from web pages to the existing handling',
    (type) => {
      expect(isAllowedFromSender(type, webPage, extensionId)).toBe(true);
    },
  );
});
