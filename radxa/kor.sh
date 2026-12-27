#!/bin/bash
# Kör en spelomgång på konsolen: tjänsten och Chromium i helskärm. Startas om av session.sh när den avslutas.
# Inställningarna ligger i ~/.config/button-bonkers/installningar.env och rörs aldrig av uppdateringar.
set -u
HAR="$(cd "$(dirname "$0")/.." && pwd)"
DATA="${XDG_DATA_HOME:-$HOME/.local/share}/button-bonkers"
INST="${XDG_CONFIG_HOME:-$HOME/.config}/button-bonkers/installningar.env"
mkdir -p "$DATA"

PORT=8321 SKARM=1920x1080 GRAFIK=auto LJUD=auto EXTRA=
[ -f "$INST" ] && . "$INST"
FRAGA=konsol
# aktivera.py matning lägger en tillfällig fil här för att prova en viss grafikväg
if [ -f "$DATA/matning.env" ]; then . "$DATA/matning.env"; FRAGA="konsol&matning=$GRAFIK"; fi

SERVER= WEBB=
stada() {
  trap - EXIT TERM INT HUP
  [ -n "$WEBB" ] && kill "$WEBB" 2>/dev/null && wait "$WEBB" 2>/dev/null
  [ -n "$SERVER" ] && kill "$SERVER" 2>/dev/null
  rm -f "$DATA/kor.pid"
  exit 0
}
trap stada EXIT TERM INT HUP
echo $$ > "$DATA/kor.pid"

# Skärmen: rätt upplösning, ingen skärmsläckare
if command -v xrandr >/dev/null; then
  UT=$(xrandr | awk '/ connected/{print $1; exit}')
  NU=$(xrandr | awk '/ connected/{f=1; next} f && /\*/{print $1; exit}')
  if [ -n "$UT" ] && [ "$NU" != "$SKARM" ]; then xrandr --output "$UT" --mode "$SKARM" --rate 60 || xrandr --output "$UT" --mode "$SKARM" || true; fi
fi
command -v xset >/dev/null && xset s off -dpms s noblank

# Ljudet: LJUD=auto väljer en HDMI-utgång i PulseAudio, annars namnet på en utgång (pactl) eller ALSA-enhet (hw:..., plughw:...)
LJUDFLAGGA=()
case "$LJUD" in
  *hw:*) LJUDFLAGGA=("--alsa-output-device=$LJUD") ;;
  *) if command -v pactl >/dev/null && pactl info >/dev/null 2>&1; then
       [ "$LJUD" = auto ] && LJUD=$(pactl list short sinks | awk 'tolower($2) ~ /hdmi/{print $2; exit}')
       if [ -n "$LJUD" ]; then pactl set-default-sink "$LJUD"; pactl set-sink-mute "$LJUD" 0; fi
     fi ;;
esac

case "$GRAFIK" in
  auto) G=(--ignore-gpu-blocklist) ;;
  egl) G=(--ignore-gpu-blocklist --enable-gpu-rasterization --use-gl=egl) ;;
  angle) G=(--ignore-gpu-blocklist --enable-gpu-rasterization --use-gl=angle --use-angle=gles-egl) ;;
  mjukvara) G=(--disable-gpu) ;;
  *) echo "Okänd GRAFIK=$GRAFIK, kör auto"; G=(--ignore-gpu-blocklist) ;;
esac

python3 "$HAR/radxa/server.py" --port "$PORT" --mapp "$HAR" --data "$DATA" &
SERVER=$!
for _ in $(seq 50); do
  python3 -c "import urllib.request as u;u.urlopen('http://127.0.0.1:$PORT/lage',timeout=1)" 2>/dev/null && break
  kill -0 "$SERVER" 2>/dev/null || { echo "Tjänsten startade inte"; SERVER=; exit 1; }
  sleep .2
done

CHROMIUM=$(command -v chromium || command -v chromium-browser) || { echo "Chromium saknas"; exit 1; }
# Sparade val (nivå, musik, spelade frågor) ligger i profilen, utanför versionerna
"$CHROMIUM" --kiosk --no-first-run --no-default-browser-check --noerrdialogs --disable-session-crashed-bubble \
  --autoplay-policy=no-user-gesture-required --user-data-dir="$DATA/profil" --password-store=basic \
  --disable-background-networking --disable-component-update --disable-sync --disable-features=Translate \
  --enable-speech-dispatcher "${G[@]}" ${LJUDFLAGGA[@]+"${LJUDFLAGGA[@]}"} $EXTRA "http://127.0.0.1:$PORT/?$FRAGA" &
WEBB=$!
wait "$WEBB"
WEBB=
