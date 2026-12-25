#!/bin/zsh
cd "${0:A:h}"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
work=$(mktemp -d)
trap 'rm -f "$work/vision"; rmdir "$work"' EXIT
echo "Demonic Wizard · Preparing Mac tools…"
if swiftc vision.swift -o "$work/vision"; then
 python3 server.py "$work/vision"
else
 python3 server.py
fi
