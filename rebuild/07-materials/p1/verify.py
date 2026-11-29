"""Run from repository root with Python 3: python rebuild/07-materials/p1/verify.py."""
import ast, csv, hashlib, json, math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
HERE = Path(__file__).resolve().parent
def load(p):
    return json.loads(p.read_text(encoding="utf-8"))
def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()

def main():
    c = load(HERE / "materials.json")
    rows = c["materials"]
    assert [r["id"] for r in rows] == list(range(128,139))
    p = [r for r in rows if r["status"] == "PREVIEW_ONLY"]
    b = [r for r in rows if r["status"] == "BLOCKED"]
    assert [r["id"] for r in p] == [128,129,130,131,132,137,138]
    assert [r["id"] for r in b] == [133,134,135,136]
    assert all(r["parameters"] is None and r["name"] is None for r in b)
    assert len({r["name"] for r in p}) == 7
    with (HERE.parent / "part-feature-map.csv").open(encoding="utf-8", newline="") as f:
        source = {int(r["part"]):r for r in csv.DictReader(f)}
    for r in rows:
        s = source[r["id"]]
        for field, key in [("feature_ids","direct_feature_ids"),("context_feature_ids","context_feature_ids"),("annotation_ids","original_annotation_ids"),("p0_frames","frames")]:
            assert r[field] == json.loads(s[key]), (r["id"],field)
        assert r["observation"] == s["observation"]
        assert r["limitations"] == s["limits"]
    for r in p:
        v = r["parameters"]
        for k in ("base_color_linear","emission_color_linear"):
            assert len(v[k]) == 3 and all(math.isfinite(x) and 0 <= x <= 1 for x in v[k])
        for k in ("metallic","roughness","coat_weight"):
            assert math.isfinite(v[k]) and 0 <= v[k] <= 1
        assert math.isfinite(v["emission_strength"]) and v["emission_strength"] >= 0
        assert (v["emission_strength"] > 0) == (r["id"] in (137,138))
    d = load(ROOT / "shared/p1/DATUM_CONTRACT.json")
    assert d["units"] == "m" and d["physical_calibration"] is None
    assert d["axes"]["blender_transform"] == "(x,y,z) -> (x,-z,y)"
    h = load(HERE.parent / "source-hashes.json")
    assert len(h["originalPhotos"]) == 6 and len(h["v3SourceFrames"]) == 16
    for x in h["originalPhotos"]:
        assert sha(ROOT / x["path"]) == x["source_sha256"], x["path"]
    for x in h["v3SourceFrames"]:
        assert sha(ROOT / x["path"]) == x["sha256"], x["path"]
    ast.parse((HERE / "build_materials.py").read_text(encoding="utf-8"))
    print("PASS: 11 IDs, P0 provenance, preview ranges, datum, 22 raw hashes, Python syntax")

if __name__ == "__main__":
    main()
