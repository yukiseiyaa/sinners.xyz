const text = 'yob0o';
let position = 0;

function typeWriter() {
  const target = document.getElementById('typewriter');
  if (!target) return;
  if (position < text.length) {
    target.textContent += text[position];
    position += 1;
    setTimeout(typeWriter, 120);
  }
}

function toggleAudio(audio, button) {
  if (!audio || !button) return;

  if (audio.muted) {
    audio.muted = false;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        button.textContent = 'Mute sound';
      }).catch(() => {
        audio.muted = true;
        button.textContent = 'Tap to enable sound';
      });
    } else {
      button.textContent = 'Mute sound';
    }
  } else {
    audio.muted = true;
    button.textContent = 'Tap to enable sound';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  typeWriter();

  const audio = document.getElementById('background-audio');
  const audioToggle = document.getElementById('audio-toggle');

  if (audioToggle && audio) {
    audioToggle.addEventListener('click', () => toggleAudio(audio, audioToggle));
    audioToggle.style.display = 'block';
    audioToggle.textContent = audio.muted ? 'Tap to enable sound' : 'Mute sound';
  }

  if (audio) {
    const promise = audio.play();
    if (promise !== undefined) {
      promise.catch(() => {
        if (audioToggle) {
          audioToggle.style.display = 'block';
        }
      });
    }
  }
});
