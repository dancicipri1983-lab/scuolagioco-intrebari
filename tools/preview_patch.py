"""Build the Preview assets from the tracked APK, with checked integration points."""
import argparse
import json
from pathlib import Path
import re
import shutil
import xml.etree.ElementTree as ET

REPO = Path(__file__).resolve().parents[1]
ANDROID = "{http://schemas.android.com/apk/res/android}"


def replace_once(source, old, new):
    if source.count(old) != 1:
        raise ValueError(f"Expected one match for {old[:100]!r}")
    return source.replace(old, new, 1)


def patch_assets(assets):
    index = assets / "index.html"
    source = index.read_text(encoding="utf-8")
    source = replace_once(source, "</head>", '<link rel="stylesheet" href="preview/theme.css"></head>')
    source = replace_once(source, "</script>\n</body>", '</script>\n<script src="preview/pack.js"></script>\n<script src="preview/audio.js"></script>\n<script src="preview/app.js"></script>\n</body>')
    # Keep the original renderer and its wrappers, but track questions at display time.
    source = replace_once(source, "const q=sess.q=genQ();sess.done=false;",
        """const q=sess.q=genQ();sess.done=false;
 if(!q){if(!sess.i)return errBox(t('err_title'));sess.n=sess.i;return result()}
 if(!sess.list||['daily','isl','boss'].includes(sess.kind))qMark(q);""")
    source = replace_once(source, "SM[q.sid]&&!sess.list&&fixLvl(q.sid)==null",
                          "SM[q.sid]&&(!sess.list||sess.kind==='daily')&&sess.kind!=='map'&&fixLvl(q.sid)==null")
    # Production update endpoints distribute an APK with a different application ID.
    source, count = re.subn(r"function updCheck\(\)\{.*?(?=\nfunction updGo\()",
                            "function updCheck(){return Promise.resolve(false)}\n", source, flags=re.S)
    if count != 1:
        raise ValueError("Expected one original web updater")
    index.write_text(source, encoding="utf-8")
    destination = assets / "preview"
    shutil.copytree(REPO / "preview", destination, dirs_exist_ok=True,
                    ignore=shutil.ignore_patterns("*.md", "*.test.*"))
    pack = (REPO / "pack.json").read_text(encoding="utf-8")
    payload = json.dumps(pack, ensure_ascii=True)
    (destination / "pack.js").write_text(f"globalThis.previewPack = {payload};\n", encoding="utf-8")
    shutil.copytree(REPO / "audio" / "lx", assets / "au" / "lx", dirs_exist_ok=True,
                    ignore=shutil.ignore_patterns("*.md"))
    clips = [p.relative_to(assets).as_posix() for p in (assets / "au" / "lx").glob("*/*.mp3")]
    (destination / "audio.js").write_text(f"globalThis.previewAudio = new Set({json.dumps(sorted(clips))});\n")


def patch_manifest(path):
    ET.register_namespace("android", ANDROID[1:-1])
    manifest = ET.parse(path)
    root = manifest.getroot()
    original = root.attrib["package"]
    if original != "it.cipri.scuolagioco":
        raise ValueError(f"Unexpected original package {original}")
    isolated = original + ".preview"
    root.set("package", isolated)
    for component in root.iter():
        name = component.get(ANDROID + "name", "")
        if name.startswith("."):
            component.set(ANDROID + "name", original + name)
        authorities = component.get(ANDROID + "authorities")
        if authorities:
            component.set(ANDROID + "authorities", authorities.replace(original, isolated))
    root.find("application").set(ANDROID + "label", "ScuolaGioco Preview")
    manifest.write(path, encoding="utf-8", xml_declaration=True)


def set_preview_version(path):
    source = path.read_text(encoding="utf-8")
    source, count = re.subn(r"(?m)^(  versionCode: )['\"]?69['\"]?$", r"\g<1>70", source)
    if count != 1:
        raise ValueError("Expected original version code 69")
    source, count = re.subn(r"(?m)^(  versionName: )['\"]?12\.4['\"]?$",
                            r"\g<1>12.4-preview.2", source)
    if count != 1:
        raise ValueError("Expected original version name 12.4")
    path.write_text(source, encoding="utf-8")


def disable_native_updater(decoded):
    updater = decoded / "smali/it/cipri/scuolagioco/UpdCheck.smali"
    text, count = re.subn(
        r"(?ms)^\.method public run\(\)V\n.*?^\.end method",
        ".method public run()V\n    .locals 0\n    return-void\n.end method",
        updater.read_text(encoding="utf-8"),
    )
    if count != 1:
        raise ValueError("Expected one original Android updater")
    updater.write_text(text, encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("decoded", type=Path, nargs="?", default=Path("decoded"))
    parser.add_argument("--assets-only", action="store_true")
    args = parser.parse_args()
    if not args.assets_only:
        patch_manifest(args.decoded / "AndroidManifest.xml")
        disable_native_updater(args.decoded)
        set_preview_version(args.decoded / "apktool.yml")
    patch_assets(args.decoded / "assets")
