"""Verify an interface envelope and print its release number."""
import argparse
import base64
import json
from pathlib import Path
import subprocess
import tempfile

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("package", type=Path)
parser.add_argument("public_key", type=Path, help="PEM public key")
args = parser.parse_args()

raw = args.package.read_bytes()
if len(raw) > 400_000:
    parser.error("Package exceeds the Android loader's limit.")
envelope = json.loads(raw)
payload = base64.b64decode(envelope["payload"], validate=True)
signature = base64.b64decode(envelope["signature"], validate=True)
with tempfile.TemporaryDirectory() as temporary:
    signature_path = Path(temporary) / "signature"
    signature_path.write_bytes(signature)
    result = subprocess.run(["openssl", "dgst", "-sha256", "-verify", str(args.public_key),
                             "-signature", str(signature_path)], input=payload,
                            stdout=subprocess.DEVNULL)
if result.returncode != 0:
    parser.error("Invalid package signature.")
bundle = json.loads(payload)
version = bundle.get("version")
if (bundle.get("format") != 1 or bundle.get("channel") != "scuolagioco-production"
        or type(version) is not int or not 1 <= version <= 2**53 - 1
        or not isinstance(bundle.get("js"), str) or not isinstance(bundle.get("css"), str)):
    parser.error("Invalid package metadata.")
print(version)
