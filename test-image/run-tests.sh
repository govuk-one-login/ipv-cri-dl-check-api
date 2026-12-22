#!/usr/bin/env bash
set -euo pipefail

# @quality_gate_integration_test @quality_gate_regression_test @quality_gate_post_merge

if [[ -n "${DL_CHECK_API_BASE_URL:-}" ]]; then
  api_base_url="${DL_CHECK_API_BASE_URL%/}"
else
  : "${CFN_DrivingLicenceCheckApiId:?API Gateway ID is not configured}"
  : "${TEST_ENVIRONMENT:?Test environment is not configured}"

  aws_region="${AWS_REGION:-${AWS_DEFAULT_REGION:-eu-west-2}}"

  api_base_url="https://${CFN_DrivingLicenceCheckApiId}.execute-api.${aws_region}.amazonaws.com/${TEST_ENVIRONMENT}"
fi

echo "Running DL Check API smoke tests"

for endpoint in match image; do
  echo "Testing POST /${endpoint}"

  status_code=$(curl \
    --silent \
    --show-error \
    --output /dev/null \
    --write-out "%{http_code}" \
    --max-time 30 \
    --header "Content-Type: application/json" \
    --data '{}' \
    "${api_base_url}/${endpoint}")

  if [[ "$status_code" == "501" ]]; then
    echo "PASS: POST /${endpoint} returned HTTP 501"
  else
    echo "FAIL: POST /${endpoint} returned HTTP ${status_code}, expected 501"
    exit 1
  fi
done

echo "All DL Check API smoke tests passed"