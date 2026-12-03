#!/usr/bin/env bash
set -euo pipefail

client="${1:-}"
bundle="${2:-}"
endpoint="${3:-}"
skill=particle-dance-convert
server=particle-dance

case "$client" in
  codex)
    skills="$HOME/.agents/skills"
    legacy="${CODEX_HOME:-$HOME/.codex}/skills/$skill"
    if [[ -f "$legacy/SKILL.md" ]]; then skills="$(dirname "$legacy")"; fi
    ;;
  claude) skills="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills" ;;
  *) echo '请选择 codex 或 claude。' >&2; exit 2 ;;
esac
if [[ "$bundle" != https://* || "$endpoint" != https://* ]]; then
  echo '安装包和 MCP 地址必须使用 HTTPS。' >&2
  exit 2
fi

if ! command -v "$client" >/dev/null; then
  echo "请先安装 $client，并确认终端可以运行该命令。" >&2
  exit 1
fi

destination="$skills/$skill"
if [[ ! -f "$destination/SKILL.md" ]]; then
  if [[ -e "$destination" || -L "$destination" ]]; then
    echo "已存在同名目录，请检查：$destination" >&2
    exit 1
  fi
  for program in curl unzip node npm; do
    if ! command -v "$program" >/dev/null; then
      echo "缺少 $program。请安装 Node.js 22 或更新版本及 unzip 后重试。" >&2
      exit 1
    fi
  done
  if ! node -e 'process.exit(Number(process.versions.node.split(".")[0]) < 22 ? 1 : 0)'; then
    echo '请安装 Node.js 22 或更新版本后重试。' >&2
    exit 1
  fi

  mkdir -p "$skills"
  stage="$(mktemp -d "$skills/.particle-dance-install.XXXXXXXX")"
  trap 'rm -rf "$stage"' EXIT
  curl --proto '=https' --proto-redir '=https' --fail --silent --show-error --location --output "$stage/skill.zip" "$bundle"
  unzip -q "$stage/skill.zip" -d "$stage"
  test -f "$stage/$skill/SKILL.md"
  (cd "$stage/$skill" && npm ci --ignore-scripts --no-audit --no-fund)
  if [[ -e "$destination" || -L "$destination" ]]; then
    echo "安装期间出现同名目录，请检查：$destination" >&2
    exit 1
  fi
  mv "$stage/$skill" "$destination"
  echo "已安装 Skill：$destination"
else
  echo "已保留现有 Skill：$destination"
fi

echo '接下来请按提示完成飞书授权。安装后可新开会话，使用 particle-dance-convert。'
if [[ "$client" == codex ]]; then
  if existing="$(codex mcp get "$server" --json 2>/dev/null)"; then
    if ! printf '%s' "$existing" | node -e 'const value = JSON.parse(require("node:fs").readFileSync(0, "utf8")); process.exit(value.enabled && value.transport?.url === process.argv[1] ? 0 : 1)' "$endpoint"; then
      echo "请检查 Codex 中已有的 $server 配置，再重试授权。" >&2
      exit 1
    fi
  else
    # Codex can initiate OAuth as part of add.
    codex mcp add "$server" --url "$endpoint"
    echo '如尚未完成授权，请运行 codex mcp login particle-dance。'
    exit 0
  fi
else
  if existing="$(claude mcp get "$server" 2>/dev/null)"; then
    if ! printf '%s\n' "$existing" | awk -v url="$endpoint" '$1 == "URL:" && $2 == url { found = 1 } END { exit !found }'; then
      echo "请检查 Claude Code 中已有的 $server 配置，再重试授权。" >&2
      exit 1
    fi
  else
    claude mcp add --scope user --transport http "$server" "$endpoint"
  fi
fi

"$client" mcp login "$server"
