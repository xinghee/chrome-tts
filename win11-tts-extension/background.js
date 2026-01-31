chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "read-selection",
    title: "Read with Windows 11 TTS",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "read-selection") {
    const text = info.selectionText;
    if (text) {
      speakText(text);
    }
  }
});

function speakText(text) {
  chrome.storage.sync.get(['preferredVoice'], (result) => {
    const options = {};
    if (result.preferredVoice) {
      options.voiceName = result.preferredVoice;
    }

    // Stop any current speech before starting new one
    chrome.tts.stop();

    chrome.tts.speak(text, options, (error) => {
      if (error) {
        console.error('TTS error:', error);
      }
    });
  });
}
