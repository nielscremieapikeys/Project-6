"""Optional Blender 5.x scene builder; not executed in the current environment.
Run: blender -b -t 4 --python blender_scene.py -- /absolute/output/dir
Imports exact committed OBJ positions with explicit project -> Blender transform.
Only visible 01-front candidate skins. No hidden structures or other departments.
"""
import bpy, sys, math
from pathlib import Path
from mathutils import Vector

here=Path(__file__).resolve().parent
out=Path(sys.argv[sys.argv.index("--")+1]) if "--" in sys.argv else here/"blender-output"
out.mkdir(parents=True,exist_ok=True)
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
scene.unit_settings.system="METRIC"
scene.unit_settings.scale_length=1.0

def material(name,color,metal,rough,emission=0):
    m=bpy.data.materials.new(name)
    m.use_nodes=True
    p=m.node_tree.nodes.get("Principled BSDF")
    p.inputs["Base Color"].default_value=(*color,1)
    p.inputs["Metallic"].default_value=metal
    p.inputs["Roughness"].default_value=rough
    p.inputs["Emission Color"].default_value=(*color,1)
    p.inputs["Emission Strength"].default_value=emission
    return m
mats={n:material(n,*p) for n,p in {
    "silver":((.45,.48,.53),.78,.26,0),
    "light_region":((.9,.94,1),.08,.25,2),
    "dark":((.014,.017,.023),.15,.36,0),
    "splitter":((.04,.045,.052),.2,.38,0)}.items()}
# OBJ indices are global within each per-part file, object sections are contiguous.
def load(path):
    vertices=[]; normals=[]; groups=[]; current=None; active="silver"
    for line in path.read_text().splitlines():
        fields=line.split()
        if not fields: continue
        k=fields[0]
        if k=="o":
            current={"name":fields[1],"faces":[],"materials":[]}
            groups.append(current)
        elif k in ("v","vn"):
            x,y,z=map(float,fields[1:4])
            (vertices if k=="v" else normals).append((x,-z,y))
        elif k=="usemtl": active=fields[1]
        elif k=="f":
            ids=[tuple(int(i)-1 for i in f.split("//")) for f in fields[1:]]
            assert all(a==b for a,b in ids)
            current["faces"].append(tuple(a for a,b in ids))
            current["materials"].append(active)
    for g in groups:
        used=sorted(set(i for f in g["faces"] for i in f))
        remap={i:j for j,i in enumerate(used)}
        mesh=bpy.data.meshes.new(g["name"])
        mesh.from_pydata([vertices[i] for i in used],[],[tuple(remap[i] for i in f) for f in g["faces"]])
        mesh.update()
        obj=bpy.data.objects.new(g["name"],mesh)
        scene.collection.objects.link(obj)
        for m in mats.values(): mesh.materials.append(m)
        names=list(mats)
        for p,n in zip(mesh.polygons,g["materials"]):
            p.material_index=names.index(n)
            p.use_smooth=True
        mesh.normals_split_custom_set_from_vertices([normals[i] for i in used])
        obj["project_status"]="P1-A provisional visible skin, not approved"
        assert len(mesh.polygons)==len(g["faces"])
for path in sorted((here/"models").glob("*_p1a_r1.obj")): load(path)
assert sum(len(o.data.polygons) for o in scene.objects if o.type=="MESH")==31976

def aim(obj,target):
    obj.rotation_euler=(Vector(target)-obj.location).to_track_quat("-Z","Y").to_euler()
def area(name,position,energy,size):
    light=bpy.data.lights.new(name,"AREA")
    light.energy=energy
    light.shape="DISK"
    light.size=size
    obj=bpy.data.objects.new(name,light)
    scene.collection.objects.link(obj);obj.location=position;aim(obj,(0,1.6,.45))
area("Key_softbox",(-3,4,4),1500,4)
area("Fill_softbox",(3,2,3),1000,3)
area("Rim_softbox",(0,-1,4),1100,3)
scene.world=bpy.data.worlds.new("Neutral studio")
scene.world.use_nodes=True
scene.world.node_tree.nodes["Background"].inputs[0].default_value=(.18,.18,.18,1)
scene.world.node_tree.nodes["Background"].inputs[1].default_value=.45
camera=bpy.data.cameras.new("Control_camera")
camera.type="ORTHO";camera.ortho_scale=2.75
obj=bpy.data.objects.new("Control_camera",camera);scene.collection.objects.link(obj);scene.camera=obj
scene.render.engine="CYCLES";scene.cycles.samples=48
scene.render.resolution_x=1200;scene.render.resolution_y=800;scene.render.resolution_percentage=100
scene.render.image_settings.file_format="PNG"
target=Vector((0,1.615,.48))
for name,d in {"front":(0,1,.08),"quarter":(-.65,1,.42),"side":(-1,0,0),"rear":(0,-1,0),"top":(0,0,1)}.items():
    obj.location=target+Vector(d).normalized()*6
    aim(obj,target)
    scene.render.filepath=str(out/(name+".png"))
    bpy.ops.render.render(write_still=True)
obj.location=target+Vector((-.65,1,.42)).normalized()*6
aim(obj,target)
bpy.ops.wm.save_as_mainfile(filepath=str(out/"01-front_p1a_r1.blend"))
