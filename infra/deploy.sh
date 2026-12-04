#!/usr/bin/env bash
# Deploys / updates the CloudFormation stacks for amir-ghahari.ca.
#
#   ./infra/deploy.sh dns             # 1) Route 53 hosted zone (global service) -> prints nameservers
#   ./infra/deploy.sh cert            # 2) ACM certificate (always us-east-1: CloudFront requirement)
#   ./infra/deploy.sh site            # 3) S3 + CloudFront + DNS records (ca-central-1)
#   ./infra/deploy.sh cicd            # 4) CodePipeline (ca-central-1; needs GITHUB_REPO)
#   ./infra/deploy.sh publish         # build + upload the site by hand
#   ./infra/deploy.sh outputs         # show stack outputs
#   ./infra/deploy.sh teardown <region>   # DELETE site/cicd/cert stacks + buckets in <region> (keeps the DNS zone)
set -euo pipefail

DOMAIN="${DOMAIN:-amir-ghahari.ca}"
DNS_REGION="${DNS_REGION:-us-east-1}"        # zone is global; keep wherever the dns stack already is
CERT_REGION="us-east-1"                      # fixed: CloudFront only reads ACM certs from us-east-1
SITE_REGION="${SITE_REGION:-ca-central-1}"
CICD_REGION="${CICD_REGION:-$SITE_REGION}"
DNS_STACK="${DNS_STACK:-amir-ghahari-ca-dns}"
CERT_STACK="${CERT_STACK:-amir-ghahari-ca-cert}"
SITE_STACK="${SITE_STACK:-amir-ghahari-ca-site}"
CICD_STACK="${CICD_STACK:-amir-ghahari-ca-cicd}"
BUCKET="${BUCKET:-amir-ghahari-ca-site}"
GITHUB_REPO="${GITHUB_REPO:-amir-ghahari-website}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(dirname "$HERE")"

out()    { aws cloudformation describe-stacks --region "$1" --stack-name "$2" --query "Stacks[0].Outputs[?OutputKey=='$3'].OutputValue" --output text; }
exists() { aws cloudformation describe-stacks --region "$1" --stack-name "$2" >/dev/null 2>&1; }

empty_bucket() {  # empty_bucket <bucket> <region>  (handles versioned buckets)
  local b="$1" r="$2" payload
  aws s3 rm "s3://$b" --recursive --region "$r" >/dev/null 2>&1 || true
  for kind in Versions DeleteMarkers; do
    while :; do
      payload="$(aws s3api list-object-versions --bucket "$b" --region "$r" --max-items 500 \
        --query "{Objects: ${kind}[].{Key:Key,VersionId:VersionId}}" --output json 2>/dev/null || echo '{"Objects":null}')"
      echo "$payload" | grep -q '"Key"' || break
      aws s3api delete-objects --bucket "$b" --region "$r" --delete "$payload" >/dev/null
    done
  done
}

case "${1:-}" in
  dns)
    aws cloudformation deploy --region "$DNS_REGION" --stack-name "$DNS_STACK" --template-file "$HERE/01-dns.yaml" \
      --parameter-overrides DomainName="$DOMAIN" --no-fail-on-empty-changeset
    echo; echo "Set these nameservers at your registrar:"; out "$DNS_REGION" "$DNS_STACK" NameServers
    echo; echo "Check propagation:  dig NS $DOMAIN +short    (then run: $0 cert)"
    ;;
  cert)
    ZONE="$(out "$DNS_REGION" "$DNS_STACK" HostedZoneId)"
    echo "Hosted zone: $ZONE - ACM validates through DNS, so the nameservers must already be delegated."
    aws cloudformation deploy --region "$CERT_REGION" --stack-name "$CERT_STACK" --template-file "$HERE/02-certificate.yaml" \
      --parameter-overrides DomainName="$DOMAIN" HostedZoneId="$ZONE" --no-fail-on-empty-changeset
    out "$CERT_REGION" "$CERT_STACK" CertificateArn
    ;;
  site)
    ZONE="$(out "$DNS_REGION" "$DNS_STACK" HostedZoneId)"
    CERT_ARN="$(out "$CERT_REGION" "$CERT_STACK" CertificateArn)"
    aws cloudformation deploy --region "$SITE_REGION" --stack-name "$SITE_STACK" --template-file "$HERE/02-site.yaml" \
      --parameter-overrides DomainName="$DOMAIN" HostedZoneId="$ZONE" CertificateArn="$CERT_ARN" BucketName="$BUCKET" \
      --no-fail-on-empty-changeset
    out "$SITE_REGION" "$SITE_STACK" SiteUrl
    ;;
  cicd)
    aws cloudformation deploy --region "$CICD_REGION" --stack-name "$CICD_STACK" --template-file "$HERE/03-cicd.yaml" \
      --capabilities CAPABILITY_IAM \
      --parameter-overrides SiteStackName="$SITE_STACK" GitHubRepo="$GITHUB_REPO" \
        GitHubOwner="${GITHUB_OWNER:-AmirhesamGhahari}" GitHubBranch="${GITHUB_BRANCH:-main}" \
        NotificationEmail="${NOTIFY_EMAIL:-}" --no-fail-on-empty-changeset
    echo; echo "ONE-TIME STEP: Console (region $CICD_REGION) > Developer Tools > Settings > Connections > '${CICD_STACK}-github' > Update pending connection."
    echo "Then: CodePipeline > ${CICD_STACK}-pipeline > Release change."
    ;;
  publish)
    cd "$ROOT"; npm ci; npm run build
    BUCKET_NAME="$(out "$SITE_REGION" "$SITE_STACK" BucketName)"; DIST_ID="$(out "$SITE_REGION" "$SITE_STACK" DistributionId)"
    aws s3 sync dist/ "s3://$BUCKET_NAME/" --region "$SITE_REGION" --delete --exclude "*.html" --exclude "*.xml" --exclude "*.txt" --cache-control "public,max-age=31536000,immutable"
    aws s3 sync dist/ "s3://$BUCKET_NAME/" --region "$SITE_REGION" --exclude "*" --include "*.html" --include "*.xml" --include "*.txt" --cache-control "public,max-age=0,must-revalidate"
    aws cloudfront create-invalidation --distribution-id "$DIST_ID" --paths "/*" --query 'Invalidation.Id' --output text
    ;;
  outputs)
    for pair in "$DNS_REGION:$DNS_STACK" "$CERT_REGION:$CERT_STACK" "$SITE_REGION:$SITE_STACK" "$CICD_REGION:$CICD_STACK"; do
      echo "== ${pair#*:} (${pair%%:*})"
      aws cloudformation describe-stacks --region "${pair%%:*}" --stack-name "${pair#*:}" --query 'Stacks[0].Outputs' --output table 2>/dev/null || echo "(not deployed)"
    done
    ;;
  teardown)
    R="${2:?Usage: $0 teardown <region>   e.g. $0 teardown us-east-1}"
    echo "This DELETES the cicd, site and cert stacks in $R, plus their S3 buckets and CloudFront distribution."
    echo "The Route 53 hosted zone / dns stack is NOT touched (so your nameservers stay valid)."
    read -r -p "Type the domain name ($DOMAIN) to confirm: " ANSWER
    [ "$ANSWER" = "$DOMAIN" ] || { echo "Aborted."; exit 1; }
    if exists "$R" "$CICD_STACK"; then
      AB="$(aws cloudformation describe-stack-resources --region "$R" --stack-name "$CICD_STACK" --query "StackResources[?LogicalResourceId=='ArtifactBucket'].PhysicalResourceId" --output text)"
      [ -n "$AB" ] && [ "$AB" != "None" ] && empty_bucket "$AB" "$R"
      aws cloudformation delete-stack --region "$R" --stack-name "$CICD_STACK"
      aws cloudformation wait stack-delete-complete --region "$R" --stack-name "$CICD_STACK"; echo "deleted $CICD_STACK"
    fi
    if exists "$R" "$SITE_STACK"; then
      SB="$(out "$R" "$SITE_STACK" BucketName)"
      echo "Deleting $SITE_STACK (CloudFront takes ~10-20 min to disable and delete)..."
      aws cloudformation delete-stack --region "$R" --stack-name "$SITE_STACK"
      aws cloudformation wait stack-delete-complete --region "$R" --stack-name "$SITE_STACK"; echo "deleted $SITE_STACK"
      if [ -n "$SB" ] && [ "$SB" != "None" ]; then empty_bucket "$SB" "$R"; aws s3api delete-bucket --bucket "$SB" --region "$R" && echo "deleted bucket $SB"; fi
    fi
    if exists "$R" "$CERT_STACK"; then
      aws cloudformation delete-stack --region "$R" --stack-name "$CERT_STACK"
      aws cloudformation wait stack-delete-complete --region "$R" --stack-name "$CERT_STACK"; echo "deleted $CERT_STACK"
    fi
    echo "Teardown finished in $R."
    ;;
  *) sed -n '2,12p' "$0"; exit 1 ;;
esac
