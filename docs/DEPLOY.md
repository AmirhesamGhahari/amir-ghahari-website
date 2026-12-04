# Launching amir-ghahari.ca on AWS

Regions: the site (S3, CloudFront config, pipeline) lives in **ca-central-1**. Two things are fixed by AWS: the ACM certificate for CloudFront must be in **us-east-1**, and Route 53 is global. So there are 4 stacks: dns, cert (us-east-1), site and cicd (ca-central-1). Cost is typically
well under a few dollars a month: Route 53 zone ≈ $0.50, the rest is pay-per-use.

## 0. Prerequisites

- AWS CLI v2 configured for the target account (`aws sts get-caller-identity` must succeed).
- The domain `amir-ghahari.ca` registered (anywhere).
- The site code pushed to a GitHub repo (for the pipeline step).

## 1. DNS stack — hosted zone

```bash
./infra/deploy.sh dns
```

It prints four nameservers. Put them in **your registrar's nameserver settings**:

- Registered elsewhere (CIRA-accredited registrar, GoDaddy, Namecheap…): replace the NS records there.
- Registered in Route 53: Registered domains → *amir-ghahari.ca* → *Name servers* → paste the new zone's four values.
  (Registering a domain in Route 53 also creates a hosted zone automatically — use **the one from this stack**, or
  edit the script to import the existing zone ID instead of creating a new one.)

Wait until `dig NS amir-ghahari.ca +short` returns the new nameservers (minutes to a few hours).

## 2. Certificate stack (us-east-1)

```bash
./infra/deploy.sh cert
```

The certificate validates itself through DNS records in the zone, so this only completes once step 1 has propagated.

## 3. Site stack (ca-central-1) — bucket and CDN

```bash
./infra/deploy.sh site
```

Creating a CloudFront distribution takes ~5–10 min.

## 4. First upload (no pipeline yet)

```bash
./infra/deploy.sh publish
```

Open https://amir-ghahari.ca.

## 5. CI/CD — push to deploy

```bash
GITHUB_REPO=your-repo-name NOTIFY_EMAIL=you@example.com ./infra/deploy.sh cicd
```

Then, **once**: AWS Console → Developer Tools → Settings → Connections → `amir-ghahari-ca-cicd-github` →
**Update pending connection** → authorise GitHub. From then on each push to `main` runs
`buildspec.yml`: `npm ci` → `astro build` → `s3 sync` (immutable cache for hashed assets, revalidate for HTML) →
CloudFront invalidation.

## Operations cheat-sheet

```bash
./infra/deploy.sh outputs                                   # all stack outputs
aws codepipeline get-pipeline-state --name amir-ghahari-ca-cicd-pipeline --region ca-central-1
aws logs tail /aws/codebuild/amir-ghahari-ca-cicd --follow --region ca-central-1
```

## Teardown

The bucket and hosted zone have `DeletionPolicy: Retain`. To remove everything: empty the bucket
(`aws s3 rm s3://amir-ghahari-ca-site --recursive`, plus old versions), delete stacks in reverse order (cicd → site → dns),
then delete the retained bucket and zone manually.

## Retiring the old amir-ghahari.dev stacks

You no longer own `.dev`, so the old stacks (foundation / website / cicd-backend, plus the API and DynamoDB contact table)
can be deleted from the account when convenient. The contact table has `Retain` — export it first if you want the messages.

## Moving regions / starting over

`./infra/deploy.sh teardown <old-region>` deletes the cicd, site and cert stacks in that region (plus buckets and the distribution) and keeps the hosted zone, so nameservers stay valid. Wait for it to finish before deploying the new site stack — two distributions cannot share the `amir-ghahari.ca` alias.
