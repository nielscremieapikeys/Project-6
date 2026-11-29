import bpy,json,sys
from pathlib import Path
from mathutils import Vector
args=sys.argv[sys.argv.index('--')+1:]
data=json.loads(Path(args[0]).read_text());out=Path(args[1]);out.mkdir(parents=True,exist_ok=True)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene;scene.unit_settings.system='METRIC'
def xyz(p): return (p[0],-p[2],p[1])
def mat(name,color,metal,rough):
    m=bpy.data.materials.new(name);m.use_nodes=True
    bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(*color,1)
    bs.inputs['Metallic'].default_value=metal;bs.inputs['Roughness'].default_value=rough
    return m
mats={'rubber':mat('preview_rubber',(.025,.025,.025),0,.58),'lip':mat('preview_dark_alloy_edge',(.15,.15,.15),.78,.24),'blade':mat('preview_graphite_regions',(.055,.06,.065),.65,.29)}
for q in data['meshes']:
    mesh=bpy.data.meshes.new(q['name']);mesh.from_pydata([xyz(p) for p in q['vertices']],[],q['faces']);mesh.update()
    if mesh.validate(verbose=True): raise ValueError('Invalid mesh '+q['name'])
    ob=bpy.data.objects.new(q['name'],mesh);scene.collection.objects.link(ob);ob.location=xyz(q['center'])
    ob.data.materials.append(mats[q['material']]);ob['part_id']=q['part'];ob['status']='P1-A open provisional candidate'
    for poly in mesh.polygons: poly.use_smooth=True
scene.render.engine='CYCLES';scene.cycles.samples=48;scene.world.color=(.35,.35,.35)
def light(name,loc,power,size):
    bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.name=name;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.rotation_euler=(Vector((0,0,.35))-o.location).to_track_quat('-Z','Y').to_euler()
light('key',(3,-3,5),1200,5);light('fill',(-4,1,3),950,4);light('rim',(0,4,4),1000,3)
bpy.ops.object.camera_add();cam=bpy.context.object;scene.camera=cam;cam.data.type='ORTHO'
scene.render.resolution_x=1000;scene.render.resolution_y=600;scene.render.resolution_percentage=100
def view(name,loc,target,scale):
    cam.location=loc;cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.ortho_scale=scale
    scene.render.filepath=str(out/(name+'.png'));bpy.ops.render.render(write_still=True)
for name,loc in [('front',(0,7,.38)),('rear',(0,-7,.38)),('left',(-7,0,.38)),('right',(7,0,.38)),('top',(0,0,7)),('quarter',(-5,-6,3))]:view(name,loc,(0,0,.38),4.9)
view('close_front',(-4,1.411,.359),(-.815,1.411,.359),.9)
view('close_rear',(-4,-1.478,.386),(-.815,-1.478,.386),.95)
bpy.ops.wm.save_as_mainfile(filepath=str(out/'05-wheels-p1a-r01.blend'))
