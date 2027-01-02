// Messages that only the extension's own pages (options page, DevTools UI) may
// send. Messages relayed from a web page arrive with `sender.tab` set.
const EXTENSION_PAGE_ONLY = new Set(['OPTIONS', 'OPEN_OPTIONS']);

export function isAllowedFromSender(
  type: string | undefined,
  sender: Pick<chrome.runtime.MessageSender, 'id' | 'tab'>,
  extensionId: string,
) {
  if (type === undefined || !EXTENSION_PAGE_ONLY.has(type)) return true;
  return sender.tab === undefined && sender.id === extensionId;
}
