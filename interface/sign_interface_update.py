"""Create the signed, shareable interface envelope; keep the signing key private."""
import argparse
import base64
import json
from pathlib import Path
import subprocess

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("version", type=int)
parser.add_argument("--key", required=True, type=Path)
parser.add_argument("--js", type=Path)
parser.add_argument("--css", type=Path)
parser.add_argument("--out", required=True, type=Path)
args = parser.parse_args()
if not 1 <= args.version <= 2**53 - 1 or not (args.js or args.css):
    parser.error("Specify a positive version and a JS or CSS file.")
javascript = args.js.read_text(encoding="utf-8") if args.js else ""
if args.js:
    subprocess.run(["node", "--check", str(args.js)], check=True)
payload = json.dumps({
    "format": 1, "channel": "scuolagioco-production", "version": args.version,
    "js": javascript + "\n;globalThis.sgInterfaceReady = true;\n",
    "css": args.css.read_text(encoding="utf-8") if args.css else "",
}, ensure_ascii=False, separators=(",", ":")).encode()
signature = subprocess.run(["openssl", "dgst", "-sha256", "-sign", str(args.key)],
                           input=payload, stdout=subprocess.PIPE, check=True).stdout
envelope = json.dumps({"payload": base64.b64encode(payload).decode(),
                       "signature": base64.b64encode(signature).decode()}, separators=(",", ":"))
if len(envelope) > 400_000:
    parser.error("Signed package exceeds 400 KB.")
args.out.write_text(envelope, encoding="utf-8")
