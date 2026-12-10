#!/usr/bin/env bash
# Teste bad_user_agents.conf dans un vrai conteneur nginx:alpine (même image que docker-compose.yml).
# Usage : nginx/test-bad-user-agents.sh   — code de sortie 1 si un User-Agent n'a pas le résultat attendu.
set -u
cd "$(dirname "$0")"
NAME=bad-ua-test PORT=18080
CONF=$(mktemp)
trap 'docker rm -f $NAME >/dev/null 2>&1; rm -f "$CONF"' EXIT

# Même map et même blocage que nginx.conf, sans TLS ni upstream
cat > "$CONF" <<'EOF'
events {}
http {
  map $http_user_agent $bad_bot { include /etc/nginx/bad_user_agents.conf; }
  server {
    listen 80;
    if ($bad_bot) { return 444; }
    location / { return 200 "ok\n"; }
  }
}
EOF
chmod 644 "$CONF"
docker run -d --name $NAME -p 127.0.0.1:$PORT:80 \
  -v "$CONF":/etc/nginx/nginx.conf:ro -v "$PWD/bad_user_agents.conf":/etc/nginx/bad_user_agents.conf:ro \
  nginx:alpine >/dev/null || exit 1
for _ in $(seq 20); do curl -s -o /dev/null -A ok http://127.0.0.1:$PORT/ && break; sleep 0.3; done

fail=0
check() {  # check <blocked|ok> <user-agent>
  if curl -s -o /dev/null -A "$2" http://127.0.0.1:$PORT/; then got=ok; else got=blocked; fi  # 444 = connexion fermée sans réponse
  [ "$got" = "$1" ] && mark=PASS || { mark=FAIL; fail=1; }
  printf '%s  %-7s  %s\n' "$mark" "$got" "$2"
}

check blocked "ia_archiver/8.9 (Windows NT 3.1; en-US;)"
check blocked "Mozilla/5.0 (compatible; archive.org_bot; Archive-It;  http://archive-it.org/files/site-owners.html)"
check blocked "Mozilla/5.0 (compatible; special_archiver/3.3.0 bot@archive.org +https://archive.org/details/archive.org_bot)"
check blocked "Mozilla/5.0 (Windows NT 6.1; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/109.0.0.0 Safari/537.36"
check blocked "Mozilla/5.0 (Windows NT 5.1; rv:52.0) Gecko/20100101 Firefox/52.0"
check blocked "Mozilla/4.0 (compatible; MSIE 6.0; Windows 98)"
check blocked "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_9_5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/49.0 Safari/537.36"
check blocked "Mozilla/5.0 (Linux; Android 4.4.2; Nexus 5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/38.0 Mobile Safari/537.36"
check blocked "Mozilla/5.0 (iPhone; CPU iPhone OS 9_3_5 like Mac OS X) AppleWebKit/601.1.46 (KHTML, like Gecko) Mobile/13G36"
check blocked "Mozilla/5.0 (X11; U; Linux i686; en-US) Gecko/20100423 Ubuntu/10.04 (lucid) Firefox/3.6.3"
check blocked "Mozilla/5.0 (X11; U; SunOS sun4u; en-US; rv:1.9) Gecko Firefox/3.0"
check blocked "sqlmap/1.8 (https://sqlmap.org)"
check blocked ""
check ok "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36"
check ok "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Safari/605.1.15"
check ok "Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1"
check ok "Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Mobile Safari/537.36"
check ok "Mozilla/5.0 (X11; Linux x86_64; rv:145.0) Gecko/20100101 Firefox/145.0"
check ok "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"
check ok "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)"
check ok "iOS/26.1 (23B85) dataaccessd/1.0"
check blocked "curl/8.5.0"
check blocked "Wget/1.21.4"
check blocked "python-requests/2.32.3"
check blocked "Go-http-client/2.0"
check blocked "node"
check blocked "axios/1.7.7"
check blocked "PostmanRuntime/7.43.0"
check blocked "Java/17.0.12"
check blocked "Mozilla/5.0 (compatible; Discordbot/2.0; +https://discordapp.com)"
check blocked "Slackbot-LinkExpanding 1.0 (+https://api.slack.com/robots)"
check blocked "Twitterbot/1.0"
check blocked "WhatsApp/2.23.20.0"
check blocked "TelegramBot (like TwitterBot)"
check blocked "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)"
check blocked "Mozilla/5.0 (compatible; YandexBot/3.0; +http://yandex.com/bots)"
check blocked "Mozilla/5.0 (compatible; Baiduspider/2.0; +http://www.baidu.com/search/spider.html)"
check ok "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 YaBrowser/24.10.0.0 Safari/537.36"
check blocked "http.rb/5.2.0 (Mastodon/4.3.2; +https://mastodon.social/)"
check ok "okhttp/4.12.0"
check ok "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36 Node"
check ok "Microsoft Office/16.0 (Windows NT 10.0; Microsoft Outlook 16.0.17928; Pro)"
check ok "LinkedInBot/1.0 (compatible; Mozilla/5.0; Apache-HttpClient +http://www.linkedin.com)"
exit $fail
