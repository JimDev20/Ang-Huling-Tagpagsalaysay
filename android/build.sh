#!/usr/bin/env bash
# Builds Gabo.apk with only the Android SDK (runs on GitHub, see .github/workflows/apk.yml)
set -Eeuo pipefail
trap 'echo "::error title=Build::line $LINENO: $BASH_COMMAND"' ERR
cd "$(dirname "$0")/.."
VER=${1:-1}; O=build-apk; rm -rf $O; mkdir -p $O/assets/game $O/classes $O/dex
BT=$(ls -d "$ANDROID_HOME"/build-tools/* | grep -v rc | sort -V | tail -1)
JAR=$ANDROID_HOME/platforms/android-34/android.jar; [ -f "$JAR" ] || JAR=$(ls "$ANDROID_HOME"/platforms/android-[0-9]*/android.jar | sort -V | tail -1)
G=$O/assets/game
get(){ curl -sfL --retry 3 "$1" -o "$G/$2"; echo "$3  $G/$2" | sha256sum -c -; }
F=https://raw.githubusercontent.com/google/fonts/main/ofl
get https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js three.min.js 9274bbcec8d96168626c732b5d31c775aa8cfb7eaa0599bec0c175908a2c1ce2
get $F/lilitaone/LilitaOne-Regular.ttf LilitaOne.ttf f5b641c45c69d772ee4eda687bc9fda411d5cad6b0b45371491da4580cbc8d59
get "$F/baloo2/Baloo2%5Bwght%5D.ttf" Baloo2.ttf d47a6852548059b1db49a1319d06d499d546c3fa2237cf9eee9c43c8abb025c2
get $F/baloo2/OFL.txt OFL-Baloo2.txt ad09b05dc8bc678c9daf7c4c5f7ef1f55e5726127f4330b2e98e40b9dffcb860
get $F/lilitaone/OFL.txt OFL-LilitaOne.txt 255d5debbb80eb2ea762644311f266a279e8778f00156655a516e2b7781a63e1
node test/build.js
cp game/laro.js android/fonts.css $G/
sed -e 's#https://cdnjs[^"]*three.min.js#three.min.js#' -e 's#https://fonts.googleapis[^"]*#fonts.css#' game/index.html > $G/index.html
if grep -n 'src="http\|href="http' $G/index.html; then echo "still loads from the internet"; exit 1; fi
"$BT/aapt2" compile --dir android/res -o $O/res.zip
"$BT/aapt2" link -o $O/a.apk -I "$JAR" --manifest android/AndroidManifest.xml -A $O/assets --min-sdk-version 26 --target-sdk-version 34 --version-code "$VER" --version-name "1.$VER" $O/res.zip
javac --release 11 -cp "$JAR" -d $O/classes $(find android/src -name '*.java')
"$BT/d8" --release --min-api 26 --lib "$JAR" --output $O/dex $(find $O/classes -name '*.class')
(cd $O/dex && zip -q ../a.apk classes.dex)
"$BT/zipalign" -f 4 $O/a.apk $O/b.apk
"$BT/apksigner" sign --ks android/test.keystore --ks-type PKCS12 --ks-pass pass:android --ks-key-alias gabo --out Gabo.apk $O/b.apk
"$BT/apksigner" verify Gabo.apk
"$BT/aapt2" dump badging Gabo.apk | grep -E "^package|dkVersion|permission|label:" ; ls -l Gabo.apk
