"""Blender 4.x importer; run after generate.mjs. Preview only, no thickness."""
import bpy, pathlib
base=pathlib.Path(__file__).resolve().parent
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
bpy.context.scene.unit_settings.system='METRIC'
bpy.context.scene.unit_settings.length_unit='METERS'
for f in sorted((base/'meshes').glob('*.obj')):
    verts=[]; faces=[]
    for line in f.read_text().splitlines():
        if line.startswith('v '):
            x,y,z=map(float,line.split()[1:]); verts.append((x,-z,y))
        elif line.startswith('f '):
            faces.append(tuple(int(v)-1 for v in line.split()[1:]))
    mesh=bpy.data.meshes.new(f.stem); mesh.from_pydata(verts,[],faces); mesh.update()
    ob=bpy.data.objects.new(f.stem,mesh); bpy.context.collection.objects.link(ob)
    mat=bpy.data.materials.new(f.stem+'_PREVIEW'); mat.diffuse_color=(.23,.18,.13,1) if 'GUIDE' not in f.stem else (.35,.38,.42,1); mat.use_nodes=True
    bs=mat.node_tree.nodes.get('Principled BSDF'); bs.inputs['Base Color'].default_value=mat.diffuse_color; bs.inputs['Roughness'].default_value=.22
    ob.data.materials.append(mat)
    for p in mesh.polygons:p.use_smooth=True
bpy.ops.wm.save_as_mainfile(filepath=str(base/'roof_glass_p1a_r1.blend'))
