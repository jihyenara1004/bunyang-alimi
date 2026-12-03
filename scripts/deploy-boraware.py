"""Append canonical Boraware protection to the CURRENT live shared JS only.

Run in AWS CloudShell from repository root; default is read-only.
Does not deploy repository HTML, menus, forms, or older copies over production.
"""
import argparse
import hashlib
import json
import pathlib
import subprocess
import tempfile
import time
import urllib.request
from datetime import datetime, timezone

ROOT = pathlib.Path(__file__).resolve().parent.parent
BUCKET = 'bunyang-alimi-site-801178768218'
KEY = 'outputs/portal/lead-form.js'
DISTRIBUTION = 'E32LEWGSB3SNIZ'
PUBLIC = 'https://bunyang-alimi.com/' + KEY
META = ('ContentType', 'CacheControl', 'ContentDisposition', 'ContentLanguage', 'Expires', 'Metadata')
sha = lambda data: hashlib.sha256(data).hexdigest()

def prepare(before, protection):
    text = before.decode('utf-8')
    if 'boraware' in text or 'protect_id' in text:
        raise RuntimeError('Existing tracking code found; inspect it before changing production.')
    after = before + b'\n\n// BEGIN GENERATED BORAWARE PROTECTION\n' + protection.rstrip() + b'\n// END GENERATED BORAWARE PROTECTION\n'
    assert after.startswith(before)
    return after

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--apply', action='store_true')
    args = parser.parse_args()
    subprocess.run(['node', str(ROOT / 'scripts/test-shared-build.mjs')], cwd=ROOT, check=True)
    subprocess.run(['node', str(ROOT / 'scripts/check-boraware.mjs')], cwd=ROOT, check=True)
    import boto3
    if boto3.client('sts').get_caller_identity()['Account'] != '801178768218':
        raise RuntimeError('Wrong AWS account')
    s3 = boto3.client('s3', region_name='ap-southeast-2')
    obj = s3.get_object(Bucket=BUCKET, Key=KEY)
    if obj.get('ContentEncoding'):
        raise RuntimeError('Encoded object requires separate review')
    before = obj['Body'].read()
    after = prepare(before, (ROOT / 'outputs/portal/boraware-protection.js').read_bytes())
    with tempfile.NamedTemporaryFile(suffix='.js') as temp:
        temp.write(after); temp.flush()
        subprocess.run(['node', '--check', temp.name], check=True)
    report = {'bucket': BUCKET, 'key': KEY, 'beforeSha256': sha(before),
              'afterSha256': sha(after), 'existingBytesPreserved': True, 'status': 'prepared'}
    print(json.dumps(report), flush=True)
    if not args.apply:
        return
    release = datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%SZ')
    backup = ROOT / '.deploy-backups' / ('boraware-' + release)
    backup.mkdir(parents=True)
    (backup / 'lead-form.before.js').write_bytes(before)
    (backup / 'lead-form.after.js').write_bytes(after)
    (backup / 'metadata.json').write_text(json.dumps({k: obj[k] for k in META if k in obj}, default=str))
    report_path = backup / 'report.json'
    # If-Match rejects a concurrent edit instead of overwriting it.
    s3.put_object(Bucket=BUCKET, Key=KEY, Body=after, IfMatch=obj['ETag'],
                  **{k: obj[k] for k in META if k in obj})
    report['status'] = 'uploaded'
    report_path.write_text(json.dumps(report, indent=2))
    if sha(s3.get_object(Bucket=BUCKET, Key=KEY)['Body'].read()) != sha(after):
        raise RuntimeError('S3 readback mismatch; do not blindly retry')
    cf = boto3.client('cloudfront')
    inv = cf.create_invalidation(DistributionId=DISTRIBUTION, InvalidationBatch={
        'CallerReference': 'boraware-' + release,
        'Paths': {'Quantity': 1, 'Items': ['/' + KEY + '*']}})['Invalidation']['Id']
    report['invalidationId'] = inv
    report_path.write_text(json.dumps(report, indent=2))
    for _ in range(120):
        if cf.get_invalidation(DistributionId=DISTRIBUTION, Id=inv)['Invalidation']['Status'] == 'Completed':
            break
        time.sleep(5)
    else:
        raise RuntimeError('Cache invalidation still pending; resume verification only')
    with urllib.request.urlopen(PUBLIC, timeout=30) as response:
        public = response.read()
    if sha(public) != sha(after):
        raise RuntimeError('Public JS differs; upload completed, verification pending')
    report['status'] = 'public-verified'
    report_path.write_text(json.dumps(report, indent=2))
    print(json.dumps(report), flush=True)

if __name__ == '__main__':
    main()
