function populateVoiceList() {
  chrome.tts.getVoices((voices) => {
    const voiceSelect = document.getElementById('voice');
    const currentVoice = voiceSelect.value;

    // Clear existing options except the first one
    voiceSelect.innerHTML = '<option value="">Default</option>';

    // Sort voices to put "Natural" ones at the top
    voices.sort((a, b) => {
      const aNatural = a.voiceName.includes('Natural');
      const bNatural = b.voiceName.includes('Natural');
      if (aNatural && !bNatural) return -1;
      if (!aNatural && bNatural) return 1;
      return a.voiceName.localeCompare(b.voiceName);
    });

    voices.forEach((voice) => {
      const option = document.createElement('option');
      option.value = voice.voiceName;
      option.textContent = `${voice.voiceName} (${voice.lang})`;

      if (voice.voiceName.includes('Natural')) {
        option.textContent += ' ✨';
      }

      voiceSelect.appendChild(option);
    });

    // Restore previous selection if it still exists
    chrome.storage.sync.get(['preferredVoice'], (result) => {
      if (result.preferredVoice) {
        voiceSelect.value = result.preferredVoice;
      }
    });
  });
}

function saveOptions() {
  const voiceName = document.getElementById('voice').value;
  chrome.storage.sync.set({
    preferredVoice: voiceName
  }, () => {
    const status = document.getElementById('status');
    status.textContent = 'Options saved.';
    setTimeout(() => {
      status.textContent = '';
    }, 2000);
  });
}

// Initialize
populateVoiceList();

// Some browsers might load voices asynchronously
if (speechSynthesis.onvoiceschanged !== undefined) {
  speechSynthesis.onvoiceschanged = populateVoiceList;
}

document.getElementById('save').addEventListener('click', saveOptions);
