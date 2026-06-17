# Avenir Server Preparation

Ansible playbook for preparing a fresh Ubuntu/Debian VPS for the Avenir stack:

- Docker Engine with Compose plugin
- nginx reverse proxy for the public Next.js app and Strapi admin/API
- certbot for Let's Encrypt certificates
- UFW firewall with SSH/HTTP/HTTPS open
- fail2ban
- swap file for safer builds on small VPS instances
- application directories under `/opt/avenir`

## Server Size

Recommended production VPS: `4 vCPU / 8 GB RAM / 80 GB NVMe`.

Minimum for a small launch: `2 vCPU / 4 GB RAM / 40 GB NVMe`, preferably with Docker images built in CI instead of on the server.

## Usage

Copy the inventory example and edit host/domain values:

```bash
cp deploy/ansible/inventory.example.yml deploy/ansible/inventory.yml
```

Run the playbook:

```bash
ansible-playbook -i deploy/ansible/inventory.yml deploy/ansible/prepare-server.yml
```

If SSH uses a non-standard port, set it in the inventory:

```yaml
all:
  hosts:
    avenir-production:
      ansible_host: 203.0.113.10
      ansible_user: root
      ansible_port: 2222
      ssh_port: 2222
      app_domain: avenir-team.ru
      cms_domain: cms.avenir-team.ru
```

## TLS

The playbook installs HTTP-only nginx configs first, so nginx can start before certificates exist. After DNS records point to the server, issue certificates:

```bash
certbot --nginx -d avenir-team.ru -d www.avenir-team.ru -d cms.avenir-team.ru
```

## Deployment Layout

Use `/opt/avenir` on the server:

- `/opt/avenir/releases` for release bundles or checked-out project code
- `/opt/avenir/env` for production env files and secrets
- `/opt/avenir/backups/postgres` for database dumps
- `/opt/avenir/shared/cms-uploads` as a fallback persistent uploads directory if S3 is unavailable

Do not commit production secrets. Put Strapi/DB/S3 values into server-side env files.
