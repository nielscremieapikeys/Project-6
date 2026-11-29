"""Project-6 P1-A: generate non-production datum guides, never part meshes.
Usage: blender -b --python shared/p1/create_datum_guides.py -- /absolute/output.blend
Requires Blender; creates a new named guide collection without deleting scene objects.
"""
import bpy
import json
import math
import sys
from pathlib import Path

contract = json.loads(Path(__file__).with_name("DATUM_CONTRACT.json").read_text(encoding="utf-8"))
assert contract["release"] == "P1-A"
name = "PROJECT6_P1A_GUIDES_NOT_PRODUCTION"
if bpy.data.collections.get(name):
    raise RuntimeError("Guide collection already exists; use a fresh Blender scene.")
col = bpy.data.collections.new(name)
bpy.context.scene.collection.children.link(col)
bpy.context.scene.unit_settings.system = "METRIC"
bpy.context.scene.unit_settings.scale_length = 1.0

def b(v):
    x, y, z = v
    return (x, -z, y)

def line(name, points, closed=False):
    c = bpy.data.curves.new(name, "CURVE")
    c.dimensions = "3D"
    c.bevel_depth = 0
    spline = c.splines.new("POLY")
    spline.points.add(len(points)-1)
    for p, v in zip(spline.points, points):
        p.co = (*b(v), 1)
    spline.use_cyclic_u = closed
    obj = bpy.data.objects.new(name, c)
    col.objects.link(obj)
    obj["status"] = "guide only; not a production part"
    return obj

def empty(name, p):
    obj = bpy.data.objects.new(name, None)
    obj.empty_display_type = "PLAIN_AXES"
    obj.empty_display_size = 0.08
    obj.location = b(p)
    col.objects.link(obj)
    obj["status"] = "provisional datum"
    return obj

x0,x1 = contract["envelope"]["x"]
y0,y1 = contract["envelope"]["y"]
z0,z1 = contract["envelope"]["z"]
for i, y in enumerate((y0,y1)):
    line(f"GUIDE_envelope_{i}", [(x0,y,z0),(x1,y,z0),(x1,y,z1),(x0,y,z1)],True)
for i,(x,z) in enumerate(((x0,z0),(x1,z0),(x1,z1),(x0,z1))):
    line(f"GUIDE_vertical_{i}",[(x,y0,z),(x,y1,z)])
empty("DATUM_origin",(0,0,0))
for key,(x,y,z) in contract["wheel_centers"].items():
    axle=contract["axles"][key.split("_")[0]]
    r=axle["radius"]
    empty("DATUM_"+key,(x,y,z))
    for side,dx in enumerate((-axle["tire_width"]/2,axle["tire_width"]/2)):
        line(f"GUIDE_{key}_ring_{side}",[(x+dx,y+r*math.sin(t*2*math.pi/96),z+r*math.cos(t*2*math.pi/96)) for t in range(96)],True)
for key,a in contract["axles"].items():
    line("GUIDE_"+key+"_axle",[(-a["track"]/2,a["radius"],a["z"]),(a["track"]/2,a["radius"],a["z"])])
line("GUIDE_centerline",[(0,0,z0),(0,0,z1)])
assert len(col.objects)==22, len(col.objects)
if "--" not in sys.argv or len(sys.argv[sys.argv.index("--")+1:])!=1:
    raise RuntimeError("Pass exactly one output .blend path after --")
out=Path(sys.argv[sys.argv.index("--")+1]).expanduser().resolve()
if out.suffix.lower()!=".blend" or out.exists():
    raise RuntimeError("Output must be a new .blend file.")
out.parent.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=str(out))
print("P1-A guide scene saved:",out)
