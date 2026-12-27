#!/bin/bash
# Den grafiska sessionen som LightDM startar. Installeras som /usr/local/bin/button-bonkers-session.
# Ligger utanför versionerna, så en trasig version kan alltid bytas ut.
DATA="${XDG_DATA_HOME:-$HOME/.local/share}/button-bonkers"
KATALOG="${XDG_CONFIG_HOME:-$HOME/.config}/button-bonkers/katalog"
mkdir -p "$DATA"
exec >"$DATA/session.log" 2>&1
BAS=$(cat "$KATALOG" 2>/dev/null)
BAS="${BAS:-$HOME/button-bonkers}"
xsetroot -solid '#33203a' 2>/dev/null
openbox &
WM=$!
# Loopen lever så länge fönsterhanteraren gör det
while kill -0 "$WM" 2>/dev/null; do
  echo "--- $(date '+%F %T') start"
  bash "$BAS/aktuell/radxa/kor.sh"
  sleep 1
done
