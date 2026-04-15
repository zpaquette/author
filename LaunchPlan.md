# Launch Plan — Author Website on AWS

This guide walks through hosting the Vue 3 SPA on your Route 53 domain using S3 + CloudFront.

> **Replace `YOUR_DOMAIN` with your actual domain (e.g. `zacharypaquette.com`) throughout.**

---

## Phase 1 — SSL Certificate (ACM)

> Must be done in **us-east-1** regardless of where your bucket/users are — CloudFront requires it.

1. Open **AWS Console → Certificate Manager** — confirm region is **US East (N. Virginia) us-east-1**
2. Click **Request** → **Request a public certificate** → Next
3. Add domain names:
   - `YOUR_DOMAIN`
   - `www.YOUR_DOMAIN`
4. Validation method: **DNS validation** (recommended)
5. Click **Request**
6. On the certificate detail page, click **Create records in Route 53** — AWS will add the CNAME records automatically
7. Wait for status to change to **Issued** (usually 1–5 minutes)

---

## Phase 2 — S3 Bucket

1. Open **AWS Console → S3** → **Create bucket**
2. Bucket name: `YOUR_DOMAIN` (e.g. `zacharypaquette.com`)
3. Region: pick any (e.g. `us-east-1`)
4. **Uncheck** "Block all public access" — acknowledge the warning
5. Leave all other defaults → **Create bucket**
6. Open the bucket → **Properties** tab → scroll to **Static website hosting** → **Edit**
   - Enable: **Enabled**
   - Index document: `index.html`
   - Error document: `index.html`
   - Save
7. Go to **Permissions** tab → **Bucket policy** → **Edit**, paste:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR_DOMAIN/*"
    }
  ]
}
```

> Replace `YOUR_DOMAIN` in the ARN. Save.

---

## Phase 3 — Build & Upload

Run these commands from the repo root:

```bash
# Build the site
npm run build

# Upload to S3 (requires AWS CLI configured)
aws s3 sync dist/ s3://YOUR_DOMAIN --delete
```

> The `--delete` flag removes files from S3 that no longer exist in `dist/`.
>
> If you don't have the AWS CLI: install it at https://aws.amazon.com/cli/ and run `aws configure`.

---

## Phase 4 — CloudFront Distribution

1. Open **AWS Console → CloudFront** → **Create distribution**

2. **Origin domain**: paste the S3 **website endpoint** URL
   - Find it in: S3 bucket → Properties → Static website hosting → copy the endpoint
   - It looks like: `YOUR_DOMAIN.s3-website-us-east-1.amazonaws.com`
   - **Do NOT use the REST endpoint** (`.s3.amazonaws.com`) — that breaks SPA routing

3. **Origin protocol policy**: HTTP only (the S3 website endpoint only serves HTTP; CloudFront handles HTTPS)

4. **Viewer protocol policy**: Redirect HTTP to HTTPS

5. **Compress objects automatically**: Yes

6. **Default root object**: `index.html`

7. **Alternate domain names (CNAMEs)**: Add both:
   - `YOUR_DOMAIN`
   - `www.YOUR_DOMAIN`

8. **Custom SSL certificate**: Select the cert you created in Phase 1

9. Click **Create distribution**

10. After it's created, open the distribution → **Error pages** tab → **Create custom error response**:
    - HTTP error code: **404**
    - Response page path: `/index.html`
    - HTTP response code: **200**
    - Save

    > This is critical — without it, refreshing any route other than `/` returns a 404.

11. Note your **Distribution domain name** (e.g. `d1abc123xyz.cloudfront.net`) — you'll need it next.

---

## Phase 5 — Route 53 DNS

1. Open **AWS Console → Route 53 → Hosted zones** → click your domain
2. **Create record** for the apex domain:
   - Record name: *(leave blank for apex)*
   - Record type: **A**
   - Toggle **Alias**: on
   - Route traffic to: **Alias to CloudFront distribution**
   - Select your distribution from the dropdown
   - Save
3. **Create record** for `www`:
   - Record name: `www`
   - Record type: **A**
   - Toggle **Alias**: on
   - Route traffic to: **Alias to CloudFront distribution**
   - Select same distribution
   - Save

---

## Phase 6 — Verify

1. Wait ~5–15 minutes for the CloudFront distribution to finish deploying (status: **Deployed**)
2. Open `https://YOUR_DOMAIN` in your browser — you should see the site over HTTPS
3. Test a deep link by navigating directly to `https://YOUR_DOMAIN/blog` — should load, not 404
4. Test `https://YOUR_DOMAIN/books` and `https://YOUR_DOMAIN/about`
5. Confirm the padlock/cert is valid

---

## Phase 7 — Future Deploys

Every time you push changes:

```bash
# 1. Build
npm run build

# 2. Sync to S3
aws s3 sync dist/ s3://YOUR_DOMAIN --delete

# 3. Invalidate CloudFront cache so visitors get the new files immediately
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

> Find `YOUR_DIST_ID` in the CloudFront console (e.g. `E1A2B3C4D5E6F7`).

---

## Quick Reference

| Thing | Where to find it |
|---|---|
| ACM cert | AWS Console → Certificate Manager → us-east-1 |
| S3 website endpoint | S3 bucket → Properties → Static website hosting |
| CloudFront dist ID | CloudFront → Distributions |
| Route 53 records | Route 53 → Hosted zones → YOUR_DOMAIN |
