const TURN_USER = "006c5fa78ebe5a310d9ff80f";
const TURN_PASS = "HmV7Dlp68VechB1k";

function applyTurn() {
  if (typeof ICE === "undefined") return;
  ICE.iceServers = [
    { urls: "stun:stun.relay.metered.ca:80" },
    { urls: "turn:global.relay.metered.ca:80", username: TURN_USER, credential: TURN_PASS },
    { urls: "turn:global.relay.metered.ca:80?transport=tcp", username: TURN_USER, credential: TURN_PASS },
    { urls: "turn:global.relay.metered.ca:443", username: TURN_USER, credential: TURN_PASS },
    { urls: "turns:global.relay.metered.ca:443?transport=tcp", username: TURN_USER, credential: TURN_PASS }
  ];
}
applyTurn();

const origGUM = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
navigator.mediaDevices.getUserMedia = function (c) {
  c = c || {};
  if (c.audio) {
    c.audio = { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 };
  }
  if (c.video) {
    c.video = { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 24, max: 30 } };
  }
  return origGUM(c);
};
