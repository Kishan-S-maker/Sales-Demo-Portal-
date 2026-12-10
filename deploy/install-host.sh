#!/usr/bin/env bash
set -euo pipefail
cd /home/roamware/sales-demo-portal-main/sales-demo-portal-main
[[ $EUID -eq 0 ]] || { echo 'Run with sudo bash deploy/install-host.sh'; exit 1; }
test -f apps/portal/dist/index.html
test -f apps/admin/dist/index.html
test -f apps/api/dist/server.js
if ! rpm -q postgresql-server postgresql-contrib >/dev/null; then
    dnf install -y postgresql-server postgresql postgresql-contrib
fi
if [[ ! -f /var/lib/pgsql/data/PG_VERSION ]]; then
    postgresql-setup --initdb
fi
systemctl enable --now postgresql
sqlfile=$(mktemp /tmp/sales-demo-db.XXXXXX)
trap 'rm -f "$sqlfile"' EXIT
node deploy/bootstrap-db.cjs "$sqlfile"
chown postgres:postgres "$sqlfile"
runuser -u postgres -- psql -v ON_ERROR_STOP=1 -f "$sqlfile"
systemctl reload postgresql
runuser -u roamware -- npm run db:migrate
runuser -u roamware -- npm run db:seed
install -d -m 755 /var/www/mobileum-sales/sales-demo /var/www/mobileum-sales/sales-demo-admin
cp -a apps/portal/dist/. /var/www/mobileum-sales/sales-demo/
cp -a apps/admin/dist/. /var/www/mobileum-sales/sales-demo-admin/
chmod -R a+rX /var/www/mobileum-sales
if command -v restorecon >/dev/null; then restorecon -R /var/www/mobileum-sales; fi
config=/etc/nginx/conf.d/wholesale.conf
backup="${config}.sales-demo-backup-$(date +%Y%m%d%H%M%S)"
cp -p "$config" "$backup"
install -m 644 deploy/nginx-sales-demo.conf /etc/nginx/default.d/sales-demo.conf
python3 - <<'PY'
from pathlib import Path
p=Path('/etc/nginx/conf.d/wholesale.conf')
s=p.read_text()
line='    include /etc/nginx/default.d/sales-demo.conf;'
if line not in s:
    anchor='    server_name 10.10.51.76;'
    if anchor not in s: raise SystemExit('Expected IP server block not found')
    p.write_text(s.replace(anchor,anchor+'\n'+line,1))
PY
if ! nginx -t; then
    cp -p "$backup" "$config"
    rm /etc/nginx/default.d/sales-demo.conf
    exit 1
fi
install -m 644 deploy/mobileum-sales-demo-api.service /etc/systemd/system/mobileum-sales-demo-api.service
systemctl daemon-reload
systemctl enable --now mobileum-sales-demo-api
systemctl restart mobileum-sales-demo-api
systemctl reload nginx
curl --fail --retry 10 --retry-connrefused --retry-delay 1 http://127.0.0.1:4023/api/health
curl --fail -H 'Host: 10.10.51.76' http://127.0.0.1/sales-demo/api/health
echo 'Portal: http://10.10.51.76/sales-demo/'
echo 'Admin: http://10.10.51.76/sales-demo-admin/'
