let isEnabled = true;
let blockedCount = 0;

chrome.runtime.onInstalled.addListener(() => {
  console.log('SamedBlocker installed');

  chrome.storage.local.set({
    enabled: true,
    blockedCount: 0
  });

  updateRules();
});

chrome.storage.onChanged.addListener((changes, namespace) => {
  if (changes.enabled) {
    isEnabled = changes.enabled.newValue;
    updateRules();
  }
});

async function updateRules() {
  const rules = await chrome.declarativeNetRequest.getDynamicRules();

  if (isEnabled) {
    chrome.declarativeNetRequest.updateEnabledRulesets({
      enableRulesetIds: ['ruleset_1']
    });
  } else {
    chrome.declarativeNetRequest.updateEnabledRulesets({
      disableRulesetIds: ['ruleset_1']
    });
  }
}

chrome.declarativeNetRequest.onRuleMatchedDebug.addListener((details) => {
  blockedCount++;
  chrome.storage.local.set({ blockedCount });

  chrome.action.setBadgeText({
    text: blockedCount.toString(),
    tabId: details.request.tabId
  });
  chrome.action.setBadgeBackgroundColor({
    color: '#FF0000',
    tabId: details.request.tabId
  });
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'loading') {
    chrome.action.setBadgeText({ text: '0', tabId });
  }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getStats') {
    chrome.storage.local.get(['blockedCount', 'enabled'], (data) => {
      sendResponse(data);
    });
    return true;
  }

  if (request.action === 'toggleEnabled') {
    isEnabled = !isEnabled;
    chrome.storage.local.set({ enabled: isEnabled });
    sendResponse({ enabled: isEnabled });
    return true;
  }
});
