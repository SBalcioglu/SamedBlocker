document.addEventListener('DOMContentLoaded', async () => {
  const toggleButton = document.getElementById('toggleButton');
  const statusText = document.getElementById('statusText');
  const statusIndicator = document.getElementById('statusIndicator');
  const blockedCount = document.getElementById('blockedCount');

  async function loadStats() {
    return new Promise((resolve) => {
      chrome.runtime.sendMessage({ action: 'getStats' }, (response) => {
        resolve(response);
      });
    });
  }

  async function updateUI() {
    const stats = await loadStats();

    if (stats) {
      blockedCount.textContent = stats.blockedCount || 0;

      if (stats.enabled) {
        statusText.textContent = 'Active';
        statusIndicator.classList.remove('disabled');
        toggleButton.textContent = 'Disable SamedBlocker';
      } else {
        statusText.textContent = 'Disabled';
        statusIndicator.classList.add('disabled');
        toggleButton.textContent = 'Enable SamedBlocker';
      }
    }
  }

  toggleButton.addEventListener('click', async () => {
    chrome.runtime.sendMessage({ action: 'toggleEnabled' }, (response) => {
      updateUI();
    });
  });

  updateUI();

  setInterval(updateUI, 1000);
});
