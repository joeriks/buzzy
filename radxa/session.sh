#!/bin/bash
# Håller spelet igång på TV:n och startar om det efter en uppdatering eller en krasch.
# Kopieras till ~/button-bonkers/session.sh, utanför versionerna, så att en trasig version alltid kan bytas ut.
# Startas av "publicera --starta" eller av Openbox, och avslutas av "publicera --stoppa".
BAS="$(cd "$(dirname "$0")" && pwd)"
DATA="${XDG_DATA_HOME:-$HOME/.local/share}/button-bonkers"
mkdir -p "$DATA"
exec 9>"$DATA/session.las"
flock -n 9 || exit 0  # kör redan
exec >"$DATA/session.log" 2>&1
rm -f "$DATA/stopp"
while [ ! -e "$DATA/stopp" ]; do
  echo "--- $(date '+%F %T') start"
  bash "$BAS/aktuell/radxa/kor.sh" 9>&-
  # Utan skärm finns inget att köra på, till exempel efter utloggning
  if command -v xset >/dev/null && ! xset q >/dev/null 2>&1; then echo "Ingen skärm"; break; fi
  sleep 1
done
rm -f "$DATA/stopp"
