# 크크크 골드 조각 3종(북채 2, 날개 1)을 Blender로 모델링 → glTF(glb) 내보내기
import bpy,bmesh,math,random,sys
from mathutils import Vector
OUT=sys.argv[-1]
bpy.ops.wm.read_factory_settings(use_empty=True)
img=bpy.data.images.load(''+__import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)),"img","crust.jpg")+'')
def material():
    m=bpy.data.materials.new('crust');m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF']
    tx=nt.nodes.new('ShaderNodeTexImage');tx.image=img;nt.links.new(tx.outputs['Color'],b.inputs['Base Color']);b.inputs['Roughness'].default_value=0.85;return m
def bonemat():
    m=bpy.data.materials.new('bone');m.use_nodes=True;m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(0.93,0.86,0.72,1);return m
CR=material();BN=bonemat()
def meta(name,balls,res=0.004,thr=0.6):
    mb=bpy.data.metaballs.new(name);mb.resolution=res;mb.threshold=thr
    for (co,rad,sc) in balls:
        e=mb.elements.new();e.co=co;e.radius=rad;e.type='ELLIPSOID';e.size_x,e.size_y,e.size_z=sc
    ob=bpy.data.objects.new(name,mb);bpy.context.scene.collection.objects.link(ob)
    bpy.context.view_layer.objects.active=ob;ob.select_set(True);bpy.ops.object.convert(target='MESH');ob=bpy.context.active_object;ob.select_set(False);return ob
def crumble(ob,seed,strength=0.004,scale=0.008):
    tex=bpy.data.textures.new('n%d'%seed,'CLOUDS');tex.noise_scale=scale;tex.noise_depth=2
    md=ob.modifiers.new('d','DISPLACE');md.texture=tex;md.strength=strength;md.mid_level=0.5
    bpy.context.view_layer.objects.active=ob;bpy.ops.object.modifier_apply(modifier='d')
    md=ob.modifiers.new('dec','DECIMATE');md.ratio=0.45;bpy.ops.object.modifier_apply(modifier='dec')
def uv_mat(ob,mat):
    bpy.context.view_layer.objects.active=ob;ob.select_set(True);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=1.15,island_margin=0.01);bpy.ops.object.mode_set(mode='OBJECT')
    for p in ob.data.polygons:p.use_smooth=True
    ob.data.materials.append(mat);ob.select_set(False)
def bone(L=0.05,r=0.012,z0=0.0):
    bpy.ops.mesh.primitive_cylinder_add(vertices=10,radius=r,depth=L,location=(0,0,0))
    c=bpy.context.active_object;c.rotation_euler=(0,math.radians(90),0)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=r*1.6)
    k=bpy.context.active_object;return c,k
pieces=[]
random.seed(3)
for i,(L,R) in enumerate([(0.17,0.055),(0.15,0.05)]):
    # 북채: 굵은 살 + 가늘어지는 목 (x축 방향)
    balls=[((0.0,0,0),R*1.3,(1.45,1.05,1.0)),((-0.05,0,0),R*0.95,(1.35,0.9,0.88)),((-0.095,0,0),R*0.6,(1.5,0.78,0.78))]
    ob=meta('drum%d'%i,balls);crumble(ob,i);uv_mat(ob,CR)
    c,k=bone(L=0.04);c.location=(-0.15,0,0);k.location=(-0.172,0,0);k.scale=(1.2,1,1)
    for o in(c,k):
        for p in o.data.polygons:p.use_smooth=True
        o.data.materials.append(BN)
    for o in(c,k):o.select_set(True)
    ob.select_set(True);bpy.context.view_layer.objects.active=ob;bpy.ops.object.join();ob.name='drum%d'%i;ob.select_set(False);pieces.append(ob)
# 날개: 두 마디
balls=[((0.0,0,0),0.06,(1.5,0.7,1.05)),((0.05,0,0.02),0.055,(1.45,0.68,1.0)),((0.09,0,0.04),0.04,(1.3,0.62,0.9))]
ob=meta('wing',balls);crumble(ob,9);uv_mat(ob,CR);pieces.append(ob)
for i,o in enumerate(pieces):o.location=(i*0.4,0,0)
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=OUT,export_format='GLB',use_selection=True,export_apply=True,export_image_format='JPEG')
for o in pieces:print(o.name,len(o.data.polygons))
