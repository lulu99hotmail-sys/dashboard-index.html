// Raqeeb gate - RECEIVER (left side, USB cable to the Raspberry Pi)
// Board: ESP32 Dev Module, "esp32 by Espressif" core 3.x
// Library: "Adafruit VL53L0X" (Library Manager)
// VL53L0X wiring: VIN->3V3, GND->GND, SDA->GPIO21, SCL->GPIO22
#include <WiFi.h>
#include <esp_now.h>
#include <esp_wifi.h>
#include <Wire.h>
#include <Adafruit_VL53L0X.h>

const uint8_t CHANNEL = 1;  // must match the sender
Adafruit_VL53L0X tof;
bool tofOk = false;

portMUX_TYPE mux = portMUX_INITIALIZER_UNLOCKED;
volatile long sumRssi = 0;
volatile int count = 0;

void onPacket(const esp_now_recv_info_t* info, const uint8_t* data, int len) {
  if (len != 7 || memcmp(data, "RAQEEB", 7) != 0) return;
  portENTER_CRITICAL(&mux);
  sumRssi += info->rx_ctrl->rssi;
  count++;
  portEXIT_CRITICAL(&mux);
}

void setup() {
  Serial.begin(115200);
  Wire.begin(21, 22);
  tofOk = tof.begin();
  WiFi.mode(WIFI_STA);
  esp_wifi_set_ps(WIFI_PS_NONE);
  esp_wifi_set_channel(CHANNEL, WIFI_SECOND_CHAN_NONE);
  if (esp_now_init() != ESP_OK) ESP.restart();
  esp_now_register_recv_cb(onPacket);
}

void loop() {
  delay(100);
  portENTER_CRITICAL(&mux);
  long s = sumRssi;
  int n = count;
  sumRssi = 0;
  count = 0;
  portEXIT_CRITICAL(&mux);

  int mm = -1;  // -1 = sensor not found
  if (tofOk) {
    VL53L0X_RangingMeasurementData_t m;
    tof.rangingTest(&m, false);
    mm = (m.RangeStatus == 4) ? 9999 : m.RangeMilliMeter;  // 9999 = nothing in front
  }
  if (n > 0) Serial.printf("{\"rssi\":%.2f,\"n\":%d,\"mm\":%d}\n", (float)s / n, n, mm);
  else Serial.printf("{\"rssi\":null,\"n\":0,\"mm\":%d}\n", mm);
}
