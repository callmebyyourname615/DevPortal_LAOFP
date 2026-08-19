# Dev Portal API Integration

This portal uses `../Shared_BFF` for Switching Core access.

Run BFF:

```bash
cd /Users/macbookpro/Desktop/LAOFP_Portal/Shared_BFF
npm run dev
```

Run portal:

```bash
cd /Users/macbookpro/Desktop/LAOFP_Portal/Dev_Portal
npm run dev
```

Browser calls:

```text
/portal-api/dev-portal/auth/*
/portal-api/dev-portal/smos/*
```

Shared_BFF forwards allowed `/smos/*` paths to Switching Core with mTLS and session token.

Allowed first endpoints:

```text
/api/admin/api-keys*
/api/connector-configs*
/api/routing-rules*
/v1/operator/report-delivery-schedules*
/v1/reports/*
```
