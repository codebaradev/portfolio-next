# Portfolio

## Tasks

- [ ] add lanyard in HERO Section
- [ ] add icon in each technology logo

## Production with Nginx

The production Compose stack publishes the app on loopback only
(`127.0.0.1:3000`), so Nginx on the host terminates TLS and proxies requests
to it.

### 1. Start the production stack

```bash
docker compose -f compose.yaml -f compose.prod.yaml up -d --build
```

Confirm the container is healthy and listening on loopback:

```bash
docker compose -f compose.yaml -f compose.prod.yaml ps
curl -I http://127.0.0.1:3000
```

### 2. Configure Nginx

Install Nginx (and Certbot for HTTPS), then create
`/etc/nginx/sites-available/portfolio`:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name example.com www.example.com;

    # Keep ACME challenge reachable for Certbot.
    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
    }

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 60s;
    }

    # Next.js hashed static assets can be cached aggressively.
    location /_next/static/ {
        proxy_pass http://127.0.0.1:3000;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
}
```

Replace `example.com` / `www.example.com` with your domain, then enable the
site and reload Nginx:

```bash
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/portfolio
sudo nginx -t
sudo systemctl reload nginx
```

If your server uses UFW, allow HTTP/HTTPS:

```bash
sudo ufw allow 'Nginx Full'
```

### 3. Enable HTTPS

Make sure both DNS records point to the server, then:

```bash
sudo certbot --nginx -d example.com -d www.example.com
```

Certbot updates the Nginx config with the TLS certificate and HTTP -> HTTPS
redirect. Renewal is handled by the installed systemd timer
(`certbot.timer`); verify it with:

```bash
sudo systemctl status certbot.timer
sudo certbot renew --dry-run
```

### Notes

- Do not bind the app port to `0.0.0.0`; Nginx is the public entrypoint.
- If Nginx runs in another container instead of on the host, attach it to the
  Compose network and proxy to `http://app:3000` instead of
  `http://127.0.0.1:3000`.
- Every request hits the single Next.js container; scale or add caching only
  when needed.