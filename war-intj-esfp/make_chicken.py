# 크크크 골드 조각(북채 2·날개 1·순살 덩어리 2)을 Blender로 모델링 → img/chicken.glb
# 튀김옷: 광고주 콤보 사진에서 딴 부스러기 질감(img/crust.jpg) + 울퉁불퉁한 표면(디스플레이스 2겹)
import bpy,math,random,sys,os
OUT=sys.argv[-1];HERE=os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True)
img=bpy.data.images.load(os.path.join(HERE,'img','crust.jpg'))
m=bpy.data.materials.new('crust');m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF']
tx=nt.nodes.new('ShaderNodeTexImage');tx.image=img;nt.links.new(tx.outputs['Color'],b.inputs['Base Color']);CR=m
def meta(name,balls,res=0.0032,thr=0.6):
    mb=bpy.data.metaballs.new(name);mb.resolution=res;mb.threshold=thr
    for (co,rad,sc) in balls:
        e=mb.elements.new();e.co=co;e.radius=rad;e.type='ELLIPSOID';e.size_x,e.size_y,e.size_z=sc
    ob=bpy.data.objects.new(name,mb);bpy.context.scene.collection.objects.link(ob)
    bpy.context.view_layer.objects.active=ob;ob.select_set(True);bpy.ops.object.convert(target='MESH');ob=bpy.context.active_object;ob.select_set(False);return ob
def crumble(ob,seed):
    bpy.context.view_layer.objects.active=ob
    for k,(kind,sc,st) in enumerate([('CLOUDS',0.03,0.010),('STUCCI',0.006,0.004)]):
        tex=bpy.data.textures.new('n%d_%d'%(seed,k),kind);tex.noise_scale=sc
        md=ob.modifiers.new('d%d'%k,'DISPLACE');md.texture=tex;md.strength=st;md.mid_level=0.5;md.texture_coords='GLOBAL'
        bpy.ops.object.modifier_apply(modifier='d%d'%k)
    md=ob.modifiers.new('dec','DECIMATE');md.ratio=0.55;bpy.ops.object.modifier_apply(modifier='dec')
def finish(ob):
    bpy.context.view_layer.objects.active=ob;ob.select_set(True);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=1.15,island_margin=0.005);bpy.ops.object.mode_set(mode='OBJECT')
    for p in ob.data.polygons:p.use_smooth=True
    ob.data.materials.append(CR);ob.select_set(False);return ob
P=[]
# 북채: 통통한 살 + 짧고 굵은 목 + 둥근 끝(사진처럼 끝까지 튀김옷)
for i,R in enumerate([0.062,0.057]):
    P.append(finish(meta('drum%d'%i,[((0,0,0),R*1.3,(1.5,1.1,1.08)),((-0.065,0,0.004),R*0.95,(1.3,0.92,0.92)),((-0.115,0,0),R*0.58,(1.4,0.78,0.78)),((-0.155,0,0),R*0.58,(1.0,0.9,0.9))])))
    crumble(P[-1],i)
# 날개: 통통한 두 마디
P.append(meta('wing',[((0,0,0),0.065,(1.35,0.8,1.05)),((0.06,0,0.02),0.058,(1.3,0.78,1.0)),((0.1,0,0.035),0.042,(1.1,0.72,0.9))]));crumble(P[-1],7);finish(P[-1])
# 순살·허벅지 덩어리
for i in range(2):
    random.seed(20+i);bl=[((random.uniform(-0.03,0.03),random.uniform(-0.01,0.01),random.uniform(-0.02,0.02)),random.uniform(0.05,0.065),(random.uniform(1.0,1.35),random.uniform(0.85,1.0),random.uniform(0.9,1.15))) for _ in range(3)]
    P.append(meta('lump%d'%i,bl));crumble(P[-1],30+i);finish(P[-1])
for i,o in enumerate(P):o.location=(i*0.4,0,0)
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=OUT,export_format='GLB',use_selection=True,export_apply=True,export_image_format='JPEG')
for o in P:print(o.name,len(o.data.polygons))
