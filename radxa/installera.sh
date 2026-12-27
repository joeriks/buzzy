#!/bin/bash
# Engångsinstallation på Radxan. Körs av publicera.py --installera, eller för hand:
#   sudo bash ~/button-bonkers/aktuell/radxa/installera.sh [--ta-bort]
# Den lägger till fyra filer och ändrar inga befintliga. Inga paket installeras.
set -eu
SESSION=/usr/local/bin/button-bonkers-session
XSESSION=/usr/share/xsessions/button-bonkers.desktop
UDEV=/etc/udev/rules.d/70-button-bonkers.rules
LIGHTDM=/etc/lightdm/lightdm.conf.d/90-button-bonkers.conf
[ "$(id -u)" = 0 ] || { echo "Kör med sudo."; exit 1; }

if [ "${1:-}" = --ta-bort ]; then
  rm -f "$SESSION" "$XSESSION" "$UDEV" "$LIGHTDM"
  udevadm control --reload
  echo "Borttaget. Inloggningsskärmen är tillbaka efter omstart. Spelet och sparade val finns kvar i hemkatalogen."
  exit 0
fi

ANV="${SUDO_USER:-}"
[ -n "$ANV" ] && [ "$ANV" != root ] || { echo "Kör med sudo från den vanliga användaren, inte som root."; exit 1; }
for p in chromium openbox lightdm python3; do
  command -v "$p" >/dev/null || [ -x "/usr/sbin/$p" ] || { echo "Saknas: $p"; exit 1; }
done
HAR="$(cd "$(dirname "$0")" && pwd)"

install -m 755 "$HAR/session.sh" "$SESSION"
mkdir -p /usr/share/xsessions /etc/lightdm/lightdm.conf.d
cat > "$XSESSION" <<EOF
[Desktop Entry]
Name=Button Bonkers
Exec=$SESSION
Type=Application
EOF
# Bara den som är inloggad vid skärmen får läsa, och bara Buzz-kontrollerna (hidraw behövs för lamporna)
cat > "$UDEV" <<'EOF'
SUBSYSTEM=="input", KERNEL=="event*", ATTRS{idVendor}=="054c", ATTRS{idProduct}=="0002|1000", TAG+="uaccess"
SUBSYSTEM=="hidraw", KERNEL=="hidraw*", ATTRS{idVendor}=="054c", ATTRS{idProduct}=="0002|1000", TAG+="uaccess"
EOF
cat > "$LIGHTDM" <<EOF
[Seat:*]
autologin-user=$ANV
autologin-user-timeout=0
autologin-session=button-bonkers
EOF
udevadm control --reload
udevadm trigger --subsystem-match=input --subsystem-match=hidraw

# lightdm.conf läses sist och vinner över filen ovan
if grep -Eqs '^[[:space:]]*autologin-(user|session)[[:space:]]*=' /etc/lightdm/lightdm.conf; then
  echo "OBS: /etc/lightdm/lightdm.conf har egna rader för autologin som vinner över spelets:"
  grep -En '^[[:space:]]*autologin-' /etc/lightdm/lightdm.conf
  echo "Kommentera bort dem om spelet inte startar av sig självt."
fi
echo "Klart. Starta om med: sudo reboot"
