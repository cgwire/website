#!/usr/bin/env bash
# Copies each studio's "elementKey" value into a new "slug" property,
# placed directly after "elementKey". Edits the file in place.
#
# Usage: ./add-slug.sh path/to/file.json [more.json ...]
# Requires: jq

set -euo pipefail

if ! command -v jq >/dev/null 2>&1; then
  echo "Error: jq is required (e.g. apt install jq / brew install jq)" >&2
  exit 1
fi

if [ "$#" -lt 1 ]; then
  echo "Usage: $0 file.json [file2.json ...]" >&2
  exit 1
fi

for file in "$@"; do
  if [ ! -f "$file" ]; then
    echo "Skipping '$file': not found" >&2
    continue
  fi

  tmp="$(mktemp "${file}.XXXXXX")"
  trap 'rm -f "$tmp"' EXIT

  jq '
    if (.studios | type) == "object" then
      .studios |= map_values(
        if type == "object" and has("elementKey") then
          to_entries
          | map(
              if .key == "elementKey" then ., {key: "slug", value: .value}
              elif .key == "slug" then empty   # drop any old slug
              else . end
            )
          | from_entries
        else . end
      )
    else . end
  ' "$file" > "$tmp"

  mv "$tmp" "$file"
  trap - EXIT
  echo "Updated: $file"
done