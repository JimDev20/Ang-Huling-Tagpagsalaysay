#!/usr/bin/env bash
# Installs the app on a phone emulator with no internet, plays a little and takes pictures
set -uo pipefail
adb install -r Gabo.apk || exit 1
adb shell settings put secure immersive_mode_confirmations confirmed
adb shell cmd connectivity airplane-mode enable; adb logcat -c
adb shell am start -W -n io.github.jimdev20.gabo/.MainActivity
for i in $(seq 40); do sleep 5; adb logcat -d -s GABO | grep -q READY && break; done
sleep 20; adb exec-out screencap -p > apk-1.png
R=$(adb shell wm size | grep -o '[0-9]*x[0-9]*' | tail -1); echo "screen $R"
for i in 1 2 3; do adb shell input keyevent KEYCODE_TAB; adb shell input keyevent KEYCODE_ENTER; sleep 6; done; adb shell input tap 1200 400; sleep 20; adb exec-out screencap -p > apk-2.png
adb shell input keyevent KEYCODE_BACK; sleep 3
adb shell dumpsys activity activities | grep -m1 -i resumedactivity
adb shell am start -W -n io.github.jimdev20.gabo/.MainActivity | grep -i launchstate; sleep 6
echo "alive $(adb shell pidof io.github.jimdev20.gabo)"
adb logcat -d -s GABO AndroidRuntime:E > apk.log; cat apk.log
echo "::notice title=App::$(grep -o 'READY.*' apk.log | head -1)"
grep -m5 ERROR apk.log | while read -r l; do echo "::warning title=Error::$l"; done
grep -q 'READY.*three 128' apk.log && ! grep -q 'FATAL EXCEPTION\|renderer gone' apk.log
