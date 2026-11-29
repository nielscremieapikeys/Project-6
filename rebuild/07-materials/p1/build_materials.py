"""Detached P1-A preview material library. Blender 4.x. No model or assignment."""
import argparse
import json
from pathlib import Path
import sys

HERE = Path(__file__).resolve().parent

def build_materials(catalog=None):
    import bpy
    if bpy.app.version < (4, 0, 0):
        raise RuntimeError("Blender 4.x or newer required")
    catalog = catalog or json.loads((HERE / "materials.json").read_text())
    rows = [m for m in catalog["materials"] if m["status"] == "PREVIEW_ONLY"]
    if [m["id"] for m in rows] != [128,129,130,131,132,137,138]:
        raise ValueError("Unexpected preview IDs")
    # Fail closed rather than alter any existing datablock or auto-suffix names.
    if any(bpy.data.materials.get(m["name"]) is not None for m in rows):
        raise RuntimeError("Preview names already exist; use a clean file")
    created = []
    try:
        for row in rows:
            p = row["parameters"]
            mat = bpy.data.materials.new(row["name"])
            created.append(mat)
            mat.use_nodes = True
            mat.use_fake_user = True
            mat.diffuse_color = (*p["base_color_linear"], 1.0)
            nodes = mat.node_tree.nodes
            nodes.clear()
            shader = nodes.new("ShaderNodeBsdfPrincipled")
            shader.name = "Artistic preview only"
            shader.location = (-260, 0)
            output = nodes.new("ShaderNodeOutputMaterial")
            output.location = (120, 0)
            values = {
                "Base Color": (*p["base_color_linear"], 1.0),
                "Metallic": p["metallic"],
                "Roughness": p["roughness"],
                "Coat Weight": p["coat_weight"],
                "Coat Roughness": 0.24,
                "Transmission Weight": 0.0,
                "Emission Color": (*p["emission_color_linear"], 1.0),
                "Emission Strength": p["emission_strength"],
            }
            for name, value in values.items():
                shader.inputs[name].default_value = value
            mat.node_tree.links.new(shader.outputs["BSDF"], output.inputs["Surface"])
            mat["project6_part_id"] = row["id"]
            mat["project6_revision"] = "R01"
            mat["project6_status"] = "UNAPPROVED_UNASSIGNED_ARTISTIC_PREVIEW"
            mat["project6_source_main"] = catalog["source_main"]
            mat["project6_feature_ids"] = json.dumps(row["feature_ids"])
            mat["project6_annotation_ids"] = json.dumps(row["annotation_ids"])
            mat["project6_limitations"] = row["limitations"]
        return created
    except Exception:
        for mat in created:
            bpy.data.materials.remove(mat)
        raise

def main():
    import bpy
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", required=True, type=Path)
    args = parser.parse_args(sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else [])
    out = args.output.resolve()
    if out.suffix != ".blend" or out.exists():
        raise ValueError("Output must be a new .blend file")
    out.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    mats = build_materials()
    assert len(mats) == 7 and not bpy.data.objects
    bpy.ops.wm.save_as_mainfile(filepath=str(out))

if __name__ == "__main__":
    main()
