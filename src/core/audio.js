/* core/audio.js: one responsibility; public QIT APIs retained. */
(function (QIT) {
"use strict";
QIT.audioCtx = null;
QIT.getAudioContext = function () {
  if (!QIT.audioCtx) {
    var AudioContextClass = window.AudioContext || window.webkitAudioContext;
    QIT.audioCtx = new AudioContextClass();
  }
  if (QIT.audioCtx.state === 'suspended') {
    QIT.audioCtx.resume();
  }
  return QIT.audioCtx;
};
QIT.toggleAudioMute = function () {
  QIT.audioMuted = !QIT.audioMuted;
  try {
    localStorage.setItem(QIT.LS.MUTED, QIT.audioMuted);
  } catch (e) {}
  var btn = document.getElementById('audio-toggle-btn');
  if (btn) btn.innerText = QIT.audioMuted ? '' : '';
  QIT.showToast(QIT.audioMuted ? QIT._t(' Đã tắt âm thanh') : QIT._t(' Đã bật âm thanh'), 'info');
};
QIT.onVolumeSliderInput = function (val) {
  var pct = parseInt(val, 10);
  QIT.audioVolume = pct / 100;
  try {
    localStorage.setItem(QIT.LS.VOLUME, QIT.audioVolume);
  } catch (e) {}
  var modalLabel = document.getElementById('modal-volume-val');
  if (modalLabel) modalLabel.textContent = pct + '%';
};
QIT.playScanSound = function () {
  var type = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'PASS';
  if (QIT.audioMuted) return;
  try {
    var ctx = QIT.getAudioContext();
    var now = ctx.currentTime;
    var vol = typeof QIT.audioVolume === 'number' && QIT.audioVolume >= 0 ? QIT.audioVolume : 1.3;
    if (type === 'PASS') {
      // Chuông kép điều hòa thanh thoát (Harmonic Dual Chime - Foster Acoustic Style)
      // Note 1: D5 (587.33 Hz)
      var osc1 = ctx.createOscillator();
      var gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(587.33, now);
      gain1.gain.setValueAtTime(0.35 * vol, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.36);

      // Note 2: A5 (880.00 Hz) sau 45ms (Quãng 5 chuẩn xác, âm vang trong trẻo)
      var osc2 = ctx.createOscillator();
      var gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(880.00, now + 0.045);
      gain2.gain.setValueAtTime(0.38 * vol, now + 0.045);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.045);
      osc2.stop(now + 0.43);
      if (QIT.CFG.VOICE_ALERTS_ENABLED) QIT.speakVoice(QIT._t('Đạt'));
    } else if (type === 'FAIL') {
      // Cảnh báo âm học công nghiệp Foster (Damped Acoustic Minor Dyad) dứt khoát, không rè chát
      var _osc = ctx.createOscillator();
      var _gain = ctx.createGain();
      _osc.type = 'triangle';
      _osc.frequency.setValueAtTime(329.63, now); // E4
      _gain.gain.setValueAtTime(0.48 * vol, now);
      _gain.gain.exponentialRampToValueAtTime(0.005, now + 0.22);
      _osc.connect(_gain);
      _gain.connect(ctx.destination);
      _osc.start(now);
      _osc.stop(now + 0.23);
      var _osc2 = ctx.createOscillator();
      var _gain2 = ctx.createGain();
      _osc2.type = 'sine';
      _osc2.frequency.setValueAtTime(261.63, now + 0.035); // C4
      _gain2.gain.setValueAtTime(0.42 * vol, now + 0.035);
      _gain2.gain.exponentialRampToValueAtTime(0.005, now + 0.28);
      _osc2.connect(_gain2);
      _gain2.connect(ctx.destination);
      _osc2.start(now + 0.035);
      _osc2.stop(now + 0.29);
      if (QIT.CFG.VOICE_ALERTS_ENABLED) QIT.speakVoice(QIT._t('Lỗi'));
    } else if (type === 'CLICK') {
      // Âm xúc giác cơ học siêu nhẹ (Tactile Mechanical Soft-Click)
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.012);
      gain.gain.setValueAtTime(0.06 * vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.012);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.015);
    } else if (type === 'NOT_FOUND') {
      var _osc3 = ctx.createOscillator();
      var _gain3 = ctx.createGain();
      _osc3.type = 'triangle';
      _osc3.frequency.setValueAtTime(350, now);
      _osc3.frequency.setValueAtTime(450, now + 0.1);
      _gain3.gain.setValueAtTime(0.5 * vol, now);
      _gain3.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
      _osc3.connect(_gain3);
      _gain3.connect(ctx.destination);
      _osc3.start(now);
      _osc3.stop(now + 0.23);
      if (QIT.CFG.VOICE_ALERTS_ENABLED) QIT.speakVoice(QIT._t('Không tìm thấy'));
    } else if (type === 'DUPLICATE') {
      var _osc4 = ctx.createOscillator();
      var _gain4 = ctx.createGain();
      _osc4.type = 'sine';
      _osc4.frequency.setValueAtTime(700, now);
      _gain4.gain.setValueAtTime(0.3 * vol, now);
      _gain4.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
      _osc4.connect(_gain4);
      _gain4.connect(ctx.destination);
      _osc4.start(now);
      _osc4.stop(now + 0.09);
      if (QIT.CFG.VOICE_ALERTS_ENABLED) QIT.speakVoice(QIT._t('Trùng'));
    }
  } catch (e) {
    console.warn('Audio play error:', e);
  }
};
QIT.speakVoice = function (text) {
  if ('speechSynthesis' in window && text) {
    try {
      window.speechSynthesis.cancel();
      var utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = QIT.CFG.VOICE_LANG || 'vi-VN';
      utterance.rate = 1.2;
      utterance.volume = Math.min(1.0, QIT.audioVolume);
      window.speechSynthesis.speak(utterance);
    } catch (e) {}
  }
};
})(window.QIT);
