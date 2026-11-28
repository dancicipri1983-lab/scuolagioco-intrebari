#!/usr/bin/env bash
set -euo pipefail

original=it.cipri.scuolagioco
preview="$original.preview"
activity=it.cipri.scuolagioco.MainActivity

adb install apk/ScuolaGioco.apk
adb install ScuolaGioco-Preview.apk

for application in "$original" "$preview"; do
  adb shell pm path "$application" | tr -d '\r' | grep '^package:'
  adb shell am force-stop "$application"
  adb logcat -c
  launch=$(adb shell am start -W -n "$application/$activity" | tr -d '\r')
  printf '%s\n' "$launch"
  grep -q '^Status: ok$' <<< "$launch"
  ui=''
  for attempt in {1..5}; do
    adb shell uiautomator dump /sdcard/scuolagioco-window.xml || continue
    ui=$(adb shell cat /sdcard/scuolagioco-window.xml)
    if [[ "$ui" == *android.webkit.WebView* && "$ui" == *"package=\"$application\""* ]]; then
      break
    fi
  done
  [[ "$ui" == *android.webkit.WebView* && "$ui" == *"package=\"$application\""* ]]
  logs=$(adb logcat -d -b crash)
  if [[ "$logs" == *"Process: $application,"* ]]; then
    printf '%s\n' "$logs"
    exit 1
  fi
done

echo 'Original and Preview installed together and each displayed its WebView.'
