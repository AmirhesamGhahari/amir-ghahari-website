#!/usr/bin/env bash
# Deploys / updates the three CloudFormation stacks for amir-ghahari.ca.
#   ./infra/deploy.sh dns        # 1) hosted zone  -> prints the 4 nameservers
#   ./infra/deploy.sh site       # 2) bucket + certificate + CloudFront + DNS records
#   ./infra/deploy.sh cicd       # 3) CodePipeline (needs GITHUB_REPO)
#   ./infra/deploy.sh publish    # build + upload the site by hand (no pipeline needed)
#   ./infra/deploy.sh outputs    # show stack outputs
# All stacks live in us-east-1 (CloudFront requires its ACM certificate there).
set -euo pipefail

REGION="${AWS_REGION:-us-east-1}"
DOMAIN="${DOMAIN:-amir-ghahari.ca}"
DNS_STACK="${DNS_STACK:-amir-ghahari-ca-dns}"
SITE_STACK="${SITE_STACK:-amir-ghahari-ca-site}"
CICD_STACK="${CICD_STACK:-amir-ghahari-ca-cicd}"
BUCKET="${BUCKET:-amir-ghahari-ca-site}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(dirname "$HERE")"

cf() { aws cloudformation "$@" --region "$REGION"; }
out() { cf describe-stacks --stack-name "$1" --query "Stacks[0].Outputs[?OutputKey=='$2'].OutputValue" --output text; }

case "${1:-}" in
  dns)
    cf deploy --stack-name "$DNS_STACK" --template-file "$HERE/01-dns.yaml" \
      --parameter-overrides DomainName="$DOMAIN" --no-fail-on-empty-changeset
    echo; echo "Set these nameservers at your registrar:"; out "$DNS_STACK" NameServers
    echo; echo "Check propagation with:  dig NS $DOMAIN +short   (then run: $0 site)"
    ;;
  site)
    ZONE="$(out "$DNS_STACK" HostedZoneId)"
    echo "Hosted zone: $ZONE  (ACM validates via DNS, so nameservers must already be delegated)"
    cf deploy --stack-name "$SITE_STACK" --template-file "$HERE/02-site.yaml" \
      --parameter-overrides DomainName="$DOMAIN" HostedZoneId="$ZONE" BucketName="$BUCKET" \
      --no-fail-on-empty-changeset
    out "$SITE_STACK" SiteUrl
    ;;
  cicd)
    : "${GITHUB_REPO:?Set GITHUB_REPO to the repository name that holds this site, e.g. GITHUB_REPO=amir-ghahari-ca}"
    cf deploy --stack-name "$CICD_STACK" --template-file "$HERE/03-cicd.yaml" --capabilities CAPABILITY_IAM \
      --parameter-overrides SiteStackName="$SITE_STACK" GitHubRepo="$GITHUB_REPO" \
        GitHubOwner="${GITHUB_OWNER:-AmirhesamGhahari}" GitHubBranch="${GITHUB_BRANCH:-main}" \
        NotificationEmail="${NOTIFY_EMAIL:-}" --no-fail-on-empty-changeset
    echo; echo "ONE-TIME STEP: Console > Developer Tools > Settings > Connections > '${CICD_STACK}-github' > Update pending connection."
    ;;
  publish)
    cd "$ROOT"; npm ci; npm run build
    BUCKET_NAME="$(out "$SITE_STACK" BucketName)"; DIST_ID="$(out "$SITE_STACK" DistributionId)"
    aws s3 sync dist/ "s3://$BUCKET_NAME/" --delete --exclude "*.html" --exclude "*.xml" --exclude "*.txt" --cache-control "public,max-age=31536000,immutable"
    aws s3 sync dist/ "s3://$BUCKET_NAME/" --exclude "*" --include "*.html" --include "*.xml" --include "*.txt" --cache-control "public,max-age=0,must-revalidate"
    aws cloudfront create-invalidation --distribution-id "$DIST_ID" --paths "/*" --query 'Invalidation.Id' --output text
    ;;
  outputs)
    for s in "$DNS_STACK" "$SITE_STACK" "$CICD_STACK"; do echo "== $s"; cf describe-stacks --stack-name "$s" --query 'Stacks[0].Outputs' --output table 2>/dev/null || echo "(not deployed)"; done
    ;;
  *) sed -n '2,10p' "$0"; exit 1 ;;
esac
