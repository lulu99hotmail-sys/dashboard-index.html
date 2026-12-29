// Raqeeb gate - SENDER (right side of the gate)
// Board: ESP32 Dev Module, "esp32 by Espressif" core 3.x
// Connect the antenna BEFORE powering the board.
#include <WiFi.h>
#include <esp_now.h>
#include <esp_wifi.h>

const uint8_t CHANNEL = 1;  // must match the receiver
const uint8_t ALL[6] = {0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF};
const char MSG[] = "RAQEEB";

void setup() {
  Serial.begin(115200);
  WiFi.mode(WIFI_STA);
  WiFi.setTxPower(WIFI_POWER_11dBm);  // enough for a small gate
  esp_wifi_set_channel(CHANNEL, WIFI_SECOND_CHAN_NONE);
  if (esp_now_init() != ESP_OK) ESP.restart();
  esp_now_peer_info_t peer = {};
  memcpy(peer.peer_addr, ALL, 6);
  peer.channel = CHANNEL;
  esp_now_add_peer(&peer);
}

void loop() {
  esp_now_send(ALL, (const uint8_t*)MSG, sizeof(MSG));
  delay(20);  // about 50 packets a second
}
