#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include "DHT.h"
#define DHTPIN 4
#define DHTTYPE DHT11

#include <WiFi.h>
#include <HTTPClient.h>

const char* ssid = "YOUR_WIFI_USERNAME";
const char* password = "YOUR_WIFI_PASSWORD";

const char* scriptURL = "https://script.google.com/macros/s/YOUR_APPSCRIPT_URL/exec";

#define SCREEN_WIDTH 128 // OLED display width, in pixels
#define SCREEN_HEIGHT 32 // OLED display height, in pixels

// Declaration for an SSD1306 display connected to I2C (SDA, SCL pins)
Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, -1);

DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(115200);
  
  Serial.println(F("DHT test"));

  if(!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) { 
    Serial.println(F("SSD1306 allocation failed"));
    for(;;);
  }
  delay(1000);
  
  display.clearDisplay();
  display.setTextSize(1);
  display.setTextColor(WHITE, BLACK); 
  
  dht.begin();

  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("Connected to WiFi!");
}

void loop() {
  delay(2000);
  float hum = dht.readHumidity();
  float temp = dht.readTemperature();
  
  if (isnan(hum) || isnan(temp)) {
    Serial.println(F("Failed to read"));
    return;
  }
  Serial.print(F("Humidity: "));
  Serial.print(hum);
  Serial.print(F("%  Temperature: "));
  Serial.println(temp);

  display.setCursor(0, 2);
  display.print(temp);
  display.print(" C");
  display.setCursor(0, 18);
  display.print(hum);
  display.print(" %");
  display.display();

  // WIFI SETUP
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;

    http.begin(scriptURL);
    http.setFollowRedirects(HTTPC_STRICT_FOLLOW_REDIRECTS);
    http.addHeader("Content-Type", "application/json");

    String jsonData = "{\"temp\": " + String(temp) + ", \"hum\": " + String(hum) + "}";

    Serial.print("Sending Data: ");
    Serial.println(jsonData);

    // http post req
    int httpResponse = http.POST(jsonData);

    Serial.println("HTTP response code: " + String(httpResponse));
    http.end();    
  } else {
    Serial.println("WiFi Disconnected!");
  }
  
  delay(58000); // Adjust delay as per choice
}
