"""Build a photo-guided explanatory model without changing source meshes."""
import json
from pathlib import Path
import numpy as np
import trimesh

ROOT = Path(__file__).resolve().parents[3]
CREALITY = Path('/Users/mazeny/Desktop/untitled folder/creality')
OUT = ROOT / 'app/static/graduation/placement-assets/graduation-preview.glb'
MANIFEST = ROOT / 'app/static/graduation/assembly-manifest.json'
# Robot: X forward through bumper, Y left, Z up.
# Three.js: world X right, Y up, -Z forward.
WEB = np.array([[0, -1, 0], [0, 0, 1], [-1, 0, 0]], dtype=float)
scene = trimesh.Scene()
records = []

def transform(axes, offset):
    result = np.eye(4)
    result[:3, :3] = axes
    result[:3, 3] = offset
    return result

def add(part, mesh, rgb, kind, source, axes, offset, evidence, confidence, note):
    mesh = mesh.copy()
    bounds = mesh.bounds.copy()
    origin = np.array([*bounds.mean(axis=0)[:2], bounds[0, 2]]) if kind == 'source CAD' else np.zeros(3)
    mesh.apply_translation(-origin)
    mesh.apply_transform(transform(np.array(axes, dtype=float), offset))
    # trimesh reverses face order automatically for a mirrored transform.
    mesh.apply_transform(transform(WEB, [0, 0, 0]))
    mesh.visual.vertex_colors = np.tile(np.array([*rgb, 255], dtype=np.uint8), (len(mesh.vertices), 1))
    scene.add_geometry(mesh, node_name=part, geom_name=part)
    records.append({
        'id':part, 'kind':kind, 'source':source, 'source_bounds_native':bounds.round(2).tolist() if source else None,
        'source_origin_subtracted':origin.round(2).tolist(), 'robot_axes_from_source':axes,
        'robot_translation_mm':offset, 'evidence':evidence, 'confidence':confidence, 'note':note
    })

def source(part, path, axes, offset, rgb, evidence, confidence, note):
    add(part, trimesh.load(path, force='mesh'), rgb, 'source CAD', str(path), axes, offset, evidence, confidence, note)

def box(part, size, offset, rgb, evidence, note):
    add(part, trimesh.creation.box(extents=size), rgb, 'photo reconstructed', None, np.eye(3).tolist(),
        offset, evidence, 'visual reconstruction', note)

def cylinder(part, radius, height, offset, rgb, evidence, note):
    add(part, trimesh.creation.cylinder(radius=radius, height=height, sections=32), rgb,
        'photo reconstructed', None, np.eye(3).tolist(), offset, evidence, 'visual reconstruction', note)

def cylinder_x(part, radius, length, offset, rgb, evidence, note):
    """Add a horizontal cell, axle, or motor along the robot's forward axis."""
    mesh = trimesh.creation.cylinder(radius=radius, height=length, sections=24)
    add(part, mesh, rgb, 'photo reconstructed', None,
        [[0,0,1],[0,1,0],[-1,0,0]], offset, evidence,
        'visual reconstruction', note)

def screw(part, offset, evidence, note):
    cylinder(part, 2.4, 2.0, offset, (178,182,178), evidence, note)
    cylinder(part+'-shaft', 1.1, 5.0, [offset[0],offset[1],offset[2]-3],
             (121,126,125), evidence, note)

# The available export has the correct overall roof and slope but its left
# windows do not match the final build: it has short vertical slots where
# photos 42/58 show one long horizontal window. Remove only that side's
# triangles in the derivative; retain the source file untouched. The photo
# repair below replaces that wall and leaves the rear open.
roof_path = Path('/Users/mazeny/Downloads/Drawing3_new.stl')
roof = trimesh.load(roof_path, force='mesh')
roof_native_bounds = roof.bounds.copy()
roof.apply_translation(-np.array([roof.bounds.mean(axis=0)[0], roof.bounds.mean(axis=0)[1], roof.bounds[0,2]]))
roof.apply_transform(transform([[-1,0,0],[0,-1,0],[0,0,1]], [0,0,0]))
roof_faces = roof.vertices[roof.faces]
roof.update_faces(~np.all(roof_faces[:,:,1] > 55, axis=1))
roof.remove_unreferenced_vertices()
add('roof-shell', roof, (16,18,20), 'photo-corrected source CAD', str(roof_path),
    np.eye(3).tolist(), [0,0,100], 'Photos 42, 47, 58, 68; user-confirmed roof screenshot',
    'photo-guided; physical fit still unmeasured',
    'Source top and right side retained. Left side slots replaced to match the long window in the finished build. Original source bounds: '+str(roof_native_bounds.round(2).tolist()))
for label, size, location in [
    ('upper', [177,8,48], [-23.5,63.5,161]),
    ('lower', [177,8,25], [-23.5,63.5,112.5]),
    ('rear', [65,8,12], [-79.5,63.5,131]),
    ('front', [18,8,12], [56,63.5,131]),
]:
    box('roof-shell-left-'+label, size, location, (16,18,20),
        'Photos 42 and 58; user-confirmed roof screenshot',
        'Photo-reconstructed left wall: preserves a single long horizontal opening.')
box('roof-window-interior', [94,2,11], [0,55,131], (29,41,45),
    'Photos 42 and 58',
    'Dark interior electronics volume visible through the open left window; not exterior glazing.')
side_poly = [(65,0),(65,56),(112.5,0)]
v = np.array([[x,y,z] for y in (59.5,67.5) for x,z in side_poly], dtype=float)
f = np.array([[0,1,2],[3,5,4],[0,3,4],[0,4,1],[1,4,5],[1,5,2],[2,5,3],[2,3,0]])
add('roof-shell-left-slope', trimesh.Trimesh(vertices=v,faces=f,process=False),
    (16,18,20), 'photo reconstruction', None, np.eye(3).tolist(), [0,0,100],
    'Photos 42 and 58; user-confirmed roof screenshot', 'visual reconstruction',
    'Front extension reconnects the repaired left wall to the bumper area.')
def nose_surface(label, points, rgb=(53,56,60)):
    vertices = np.array(points, dtype=float)
    faces = np.array([[0,i,i+1] for i in range(1,len(vertices)-1)])
    add('front-nose-'+label,
        trimesh.Trimesh(vertices=vertices, faces=faces, process=False), rgb,
        'photo reconstruction', None, np.eye(3).tolist(), [0,0,0],
        'Finished robot photos 42, 66, 68', 'visual reconstruction',
        'Visible nose surface rebuilt from final photos; front.3mf kept as comparison evidence.')
# The current front.3mf is an unfolded/alternate print configuration and
# collides with the roof when placed as a whole. Use the photographed outer
# silhouette for this explanatory render. Bumper = positive robot X.
nose_surface('top', [[66,-60,126],[138,-60,112],[138,60,112],[66,60,126]], (59,62,66))
def front_x(z): return 138+(112-z)*.44
def front_strip(label, y0, y1, z0, z1):
    nose_surface(label, [[front_x(z0),y0,z0],[front_x(z0),y1,z0],
                         [front_x(z1),y1,z1],[front_x(z1),y0,z1]], (55,58,62))
nose_surface('face-lower',[[front_x(89),-60,89],[front_x(89),60,89],
                           [front_x(62),50,62],[front_x(62),-50,62]],(55,58,62))
front_strip('face-upper',-60,60,101,112)
front_strip('face-slot-left',-60,-20.5,89,101)
front_strip('face-slot-right',20.5,60,89,101)
for side in (-1,1):
    y=side*60
    nose_surface('side-'+('right' if side<0 else 'left'),
                 [[66,y,126],[138,y,112],[160,y,62],[102,y,62],[66,y,98]], (47,50,54))
box('front-nose-lower-bumper',[14,100,12],[153,0,58],(43,46,50),
    'Photos 42 and 66','Dark lower bumper volume under the sloping front cover.')
box('front-nose-aperture-shadow',[1.2,41,11],[147,0,95],(9,10,11),
    'Finished front photo 66','Dark backing of the rectangular front aperture; no camera identity inferred.')
cylinder('front-nose-top-hole',9,1.5,[106,0,118],(13,15,17),
         'Finished front photo 66','Dark circular opening in the nose top; visual recess, not an installed sensor.')
for y in (-27,27):
    for z in (90,105):
        cylinder_x('front-nose-aperture-fixing-%s-%s'%(y,z),1.1,1.2,
                   [front_x(z)+1.8,y,z],(14,16,18),
                   'Finished front photo 66','Small dark fixing beside the rectangular nose aperture; diameter estimated from photo.')
for x in (92,119):
    for y in (-18,18):
        screw('fastener-nose-%s-%s'%(x,y),[x,y,126-(x-66)*14/72+1],
              'Finished front photo 66','Visible nose top fixing; size estimated.')
source('lower-frame', CREALITY/'ROSMASTER+M1-V1.01 2.STL',
       [[0,-1,0],[1,0,0],[0,0,1]], [0,0,25], (39,42,46),
       'Photos 21, 46, 74; thesis Figs 3.1-3.2', 'frame candidate',
       'One frame revision. The ROSMASTER filename indicates unresolved provenance.')
# In the finished rear view the lower enclosure is continuous down to the
# chassis bottom. The source frame leaves a pale projecting ledge visible.
# Keep the source mesh for the assembly replay, but close its photographed
# rear face with a dark, thin panel rather than exposing that ledge.
box('lower-frame-rear-fascia',[6,126,70],[-134,0,60],(26,29,32),
    'Finished rear photo 63; user-marked rear photo',
    'Continuous black rear enclosure, from chassis bottom to electronics shelf. Thickness and hidden fastening are estimated.')
for side in (-1,1):
    box('lower-frame-side-panel-%s'%side,[178,5,38],[-2,side*69,72],(41,44,48),
        'Finished side photos 42 and 58; open lower chassis photo 22',
        'Photo-reconstructed outer side rail conceals the battery bay in the finished build. Source frame omitted its closed side face.')
    box('lower-frame-side-seam-%s'%side,[171,1,2],[-2,side*72,91],(60,63,66),
        'Finished side photo 58','Long top edge of the lower printed side rail.')
    box('lower-frame-rear-clamp-%s'%side,[8,7,28],[-64,side*75,85],(139,146,148),
        'Finished side photo 58','Silver rear wheel/frame bracket outside the lower rail.')
source('main-deck', CREALITY/'Body1619.3mf',
       [[0,1,0],[1,0,0],[0,0,-1]], [0,0,102], (24,27,30),
       'Photos 21, 31, 53, 63', 'photo inferred',
       'Deck above frame; rear flange extends below open rear bay.')
source('battery-support', CREALITY/'Body1620.3mf',
       [[0,1,0],[1,0,0],[0,0,-1]], [0,0,53], (47,49,52),
       'Photos 1, 2, 74', 'photo inferred', 'Central support below deck.')

# No source CAD was found for these visible pieces. Their dimensions are inferred.
# The lower support follows the Mega's footprint and sits just above the deck;
# the wider upper shelf carries the Pi. The old full-width lower shelf cut
# through the Mega and its motor-driver shield in the rear view.
for z,center,size in ((103.5,-59,(110,62)),(148,-69,(90,94))):
    width,depth=size
    box('rear-acrylic-'+str(z), [width,depth,2.5], [center,0,z], (148,160,168),
        'Photos 31, 53, 63', 'Clear electronics support; broad face is translucent in the viewer.')
    for x,label in ((center-width/2,'rear'),(center+width/2,'front')):
        box('rear-acrylic-edge-%s-%s'%(z,label),[2,depth,2.5],[x,0,z],(174,186,191),
            'Open rear photos 35 and 63','Visible bright acrylic edge; thickness estimated.')
    for y,label in ((-depth/2,'right'),(depth/2,'left')):
        box('rear-acrylic-edge-%s-%s'%(z,label),[width,2,2.5],[center,y,z],(174,186,191),
            'Open rear photos 35 and 63','Visible side edge of the clear shelf; thickness estimated.')
for x in (-108,-30):
    for y in (-43,43):
        cylinder('rear-post-%s-%s'%(x,y), 2.2, 46, [x,y,125], (164,136,87),
                 'Photos 31, 53, 63', 'Brass standoff.')
# Lower power bay. The four installed cells are confirmed by photo 74; the
# candidate CAD tray alone did not describe the actual two-by-two pack.
for side in (-1, 1):
    box('power-holder-%s'%side, [79,40,7], [0,side*22,55], (24,26,29),
        'Photos 22 and 74; thesis Fig. 3.16',
        'One of two black two-cell holders in the lower chassis.')
    for slot in (-1, 1):
        y=side*22+slot*9
        cylinder_x('power-cell-%s-%s'%(side,slot), 9, 66, [0,y,65],
                   (35,88,163), 'Photo 74; thesis Fig. 3.16 and Table 4.1',
                   'One of four installed blue 18650 cells; 2S2P is the electrical configuration.')
        cylinder_x('power-cell-contact-%s-%s'%(side,slot), 5, 1.2, [34,y,65],
                   (186,187,180), 'Photo 74', 'Visible metal contact.')
box('power-bms-board',[45,12,2],[-13,-50,66],(40,111,78),
    'Photos 22 and 74; thesis Fig. 3.15',
    'Long narrow BMS beside the cell holders; the exposed photo establishes its long axis, dimensions remain estimated.')
for row,x in enumerate((-27,-14,-1)):
    for column,y in enumerate((-53,-47)):
        box('power-bms-chip-%s-%s'%(row,column),[7,4,1.5],[x,y,68],(30,35,35),
            'Photo 22; thesis Fig. 3.15','Two rows of power devices along the long narrow BMS board.')
for x in (7,12):
    box('power-bms-solder-pad-%s'%x,[3,5,.4],[x,-50,67.2],(183,181,150),
        'Photo 22','Visible wire-termination pad; exact trace and contact position estimated.')
box('power-boost-board',[30,26,2],[39,-40,68],(30,117,74),
    'Photo 22; thesis Fig. 3.12','Green boost converter; mount inferred from exposed underside.')
cylinder('power-boost-coil',8,5,[40,-40,72],(197,138,55),
         'Photo 22; thesis Fig. 3.12','Copper-coloured inductor on boost converter.')
for x in (29,50):
    cylinder('power-boost-capacitor-%s'%x,3.8,7,[x,-47,72],(104,114,119),
             'Photo 22; thesis Fig. 3.12','One of the two metal-capped capacitors on the green converter board.')
for x in (27,52):
    box('power-boost-terminal-%s'%x,[7,8,6],[x,-32,72],(38,100,152),
        'Photo 22','Blue screw-terminal block at a converter board end.')
box('power-buck-board',[37,20,2],[-45,34,70],(139,50,43),
    'Thesis Fig. 3.13 and Table 4.1','Dual-USB buck converter. Exact finished mount remains unverified.')
for i in (-1,1):
    box('power-buck-usb-%s'%i,[9,7,5],[-59,34+i*5,74],(158,164,161),
        'Thesis Fig. 3.13','USB port detail on buck board.')
box('power-buck-controller',[9,8,2],[-39,34,72],(31,33,36),
    'Thesis Fig. 3.13','Main controller package; exact converter revision remains unverified.')
box('power-charge-board',[28,17,2],[-73,8,65],(39,112,81),
    'Photo 22; thesis Fig. 3.14','Type-C charging module near rear connector end.')
box('power-charge-usbc',[7,9,3],[-88,8,67],(149,157,158),
    'Photos 22 and 35; thesis Fig. 3.14','Type-C connector.')
box('power-charge-rear-usbc',[1.5,14,7],[-138,0,52],(142,151,155),
    'Photos 35 and 63','Visible rear panel USB-C connector surround; exact depth is estimated.')
box('power-charge-rear-usbc-slot',[1,10,3],[-139,0,52],(14,17,19),
    'Photos 35 and 63','Dark inset of the rear USB-C opening.')
for y in (-42,42):
    cylinder_x('lower-frame-rear-panel-hole-%s'%y,2.4,1.2,[-138,y,52],(12,14,16),
               'Finished rear photo 63','Small rear panel opening on either side of the USB-C port.')
box('power-voltage-board',[31,13,2],[65,0,69],(38,111,172),
    'Photo 22; thesis Fig. 3.19',
    'Long blue voltage sensor between the forward motor pair; long axis follows the exposed photo.')
box('power-voltage-terminal',[7,10,5],[52,0,73],(37,82,117),
    'Photo 22','Two-terminal voltage sensor connector at one end of the board.')
cylinder('power-voltage-trimmer',3.2,3,[69,0,72],(173,177,170),
         'Photo 22','Central adjustment component on the blue voltage sensor board.')
box('power-switch',[5,13,17],[49,-75,78],(184,44,39),
    'Photos 22 and 58','Side power switch; position approximate.')

# Controller stack: the blue shield plugs onto the Arduino Mega, not the Pi.
# In the rear photos this stack sits under the clear Pi shelf, with its USB-B
# connector facing the open rear. The former center (-9 mm) placed most of
# the 101 mm board beyond that shelf and left the blue cable unattached.
def controller_at(x,y,z): return [x-50,y,z-3]
box('control-arduino-board',[101,53,2],controller_at(-9,0,109),(30,85,142),
    'Photo 5; thesis Fig. 3.7','Arduino Mega 2560 on the upper deck.')
# The Mega outline follows Arduino's 99 x 53 mm mechanical drawing; the
# representative socket/connector heights remain photo-guided. The linked
# Sketchfab mesh is purchase-only and is not shipped in this portfolio.
box('control-arduino-main-ic',[13,13,1.5],controller_at(-10,0,111),(31,33,37),
    'Arduino Mega 2560 Rev3 datasheet; photo 5','ATmega package, visible in the separated board stage.')
box('control-arduino-usb-b',[12,13,9],controller_at(-59,14,116),(167,174,177),
    'Arduino Mega 2560 Rev3 board drawing; rear photo 63','USB-B connector on the rear end of the Mega.')
box('control-arduino-barrel-jack',[12,10,10],controller_at(-59,-16,116),(34,36,39),
    'Arduino Mega 2560 Rev3 board drawing','Power jack on the rear edge; hidden in the finished build.')
for side in (-1,1):
    box('control-arduino-socket-%s'%side,[85,4,6],controller_at(-8,side*23,113),(25,27,31),
        'Arduino Mega 2560 Rev3 board drawing','Long black socket/header row under the motor shield.')
for x in (-48,30):
    box('control-arduino-end-header-%s'%x,[4,37,5],controller_at(x,0,113),(24,26,29),
        'Arduino Mega 2560 Rev3 board drawing','Short socket/header row under the shield.')
for x in (-50,41):
    for y in (-23,23):
        screw('fastener-arduino-%s-%s'%(x,y),controller_at(x,y,112),
              'Photo 5; Arduino Mega board drawing','Estimated mounting screw; final hole location needs measurement.')
box('control-shield-board',[88,50,3],controller_at(-9,0,115),(28,72,130),
    'Photo 5; thesis Fig. 3.8','Motor driver shield stacked on Mega headers.')
for x in (-29,23):
    box('control-shield-heatsink-%s'%x,[25,13,8],controller_at(x,0,122),(193,153,52),
        'Photo 5','Gold heat sink on motor driver shield.')
    for fin in range(5):
        box('control-shield-heatsink-%s-fin-%s'%(x,fin),[1.5,13,2.5],
            controller_at(x-10+fin*5,0,127),(214,177,66),
            'Photo 5','Raised fin on one of the two gold motor-driver heat sinks.')
for y in (-20,20):
    box('control-shield-terminal-%s'%y,[42,7,8],controller_at(-6,y,122),(36,101,171),
        'Photo 5','Blue motor terminal block.')
    for x in (-21,-11,-1,9):
        cylinder('control-shield-terminal-screw-%s-%s'%(y,x),1.6,0.8,
                 controller_at(x,y,126.5),(159,166,169),'Photo 5',
                 'Visible terminal screw; spacing estimated from the shield photograph.')
for x in (-49,31):
    for y in (-20,20):
        box('control-shield-header-%s-%s'%(x,y),[3,5,5],controller_at(x,y,112),(35,37,38),
            'Thesis Figs. 3.7–3.8','Inter-board header linking shield to Mega.')

# The top rear shelf is clear in the open and finished rear photos.
box('compute-pi-board',[85,56,2],[-69,0,153],(35,96,69),
    'Photos 35 and 63; thesis Fig. 3.9; official Raspberry Pi 4B mechanical drawing',
    '85 x 56 mm Raspberry Pi 4 on transparent upper shelf.')
for y in (-24,24):
    for x in (-105,-33):
        screw('fastener-pi-%s-%s'%(x,y),[x,y,157],
              'Official Raspberry Pi 4 mechanical drawing; photos 35 and 63',
              'M2.5-size visual estimate at a Pi mounting point.')
for i,y in enumerate((20,5)):
    box('compute-pi-usb-%d'%i,[10,12,12],[-113,y,161],(150,159,163),
        'Photos 35 and 63; Raspberry Pi 4B mechanical drawing',
        'One of the rear-facing paired USB socket blocks; the blue lead uses the left block.')
    for z in (158,164):
        box('compute-pi-usb-%d-inset-%s'%(i,z),[.7,8,3],[-118.4,y,z],(27,71,115),
            'Rear photo 63','Recessed blue USB opening on the stacked socket.')
box('compute-pi-ethernet',[15,17,15],[-114,-18,163],(151,158,161),
    'Photos 35 and 63; Raspberry Pi 4B mechanical drawing','Rear-facing Ethernet port beside the paired USB sockets.')
box('compute-pi-ethernet-inset',[.8,12,7],[-122,-18,164],(27,31,33),
    'Rear photo 63','Dark Ethernet socket opening.')
box('compute-pi-gpio-header',[48,5,7],[-57,24,158],(27,30,31),
    'Official Raspberry Pi 4B mechanical drawing','40-pin GPIO header along the long edge; contact pins are simplified.')
box('compute-cooler-heatsink',[36,33,9],[-69,0,161],(48,52,54),
    'Thesis Fig. 3.10; photo 35','Pi heat sink; no separate electronic HAT identified.')
cylinder('compute-cooler-fan',15,4,[-69,0,168],(35,38,40),
         'Thesis Fig. 3.10','Pi cooling fan above the heat sink.')
for x in (-108,-30):
    for y in (-43,43):
        screw('fastener-shelf-%s-%s'%(x,y),[x,y,151],
              'Photos 35 and 63','Visible standoff-top fastener, estimated size.')

# Only the principal observed cable runs are drawn. These tubes are
# explanatory geometry, not a claim about the exact electrical connector pins.
def cable(part, points, radius, rgb, evidence, note):
    # One continuous Catmull-Rom tube avoids the visible joints of separate
    # cylinders. The sampled path is a photo-guided visual route, not a wiring
    # diagram or a physically measured cable length.
    control=np.array(points,dtype=float);curve=[]
    for j in range(len(control)-1):
        p0=control[max(0,j-1)];p1=control[j]
        p2=control[j+1];p3=control[min(len(control)-1,j+2)]
        for u in np.linspace(0,1,9,endpoint=False):
            curve.append(.5*((2*p1)+(-p0+p2)*u+(2*p0-5*p1+4*p2-p3)*u*u+(-p0+3*p1-3*p2+p3)*u*u*u))
    curve.append(control[-1]);curve=np.array(curve)
    rings=[];sides=12
    for i,p in enumerate(curve):
        tangent=curve[min(i+1,len(curve)-1)]-curve[max(i-1,0)]
        tangent/=np.linalg.norm(tangent)
        ref=np.array([0.,1.,0.])
        if abs(np.dot(ref,tangent))>.95: ref=np.array([1.,0.,0.])
        normal=np.cross(tangent,ref);normal/=np.linalg.norm(normal)
        binormal=np.cross(tangent,normal)
        rings.extend(p+radius*(np.cos(a)*normal+np.sin(a)*binormal)
                     for a in np.linspace(0,2*np.pi,sides,endpoint=False))
    faces=[]
    for i in range(len(curve)-1):
        for j in range(sides):
            a=i*sides+j;b=i*sides+(j+1)%sides
            c=(i+1)*sides+j;d=(i+1)*sides+(j+1)%sides
            faces.extend(([a,b,c],[b,d,c]))
    faces.extend(([0,j+1,j] for j in range(1,sides-1)))
    end=(len(curve)-1)*sides
    faces.extend(([end,end+j,end+j+1] for j in range(1,sides-1)))
    add(part,trimesh.Trimesh(vertices=np.array(rings),faces=np.array(faces),process=False),
        rgb,'photo reconstructed',None,np.eye(3).tolist(),[0,0,0],evidence,
        'visual reconstruction',note)
box('wiring-usb-blue-pi-plug',[8,10,6],[-122,20,164],(34,45,57),
    'Finished rear photo 63; user-marked rear photo','Plug seated in the upper Pi USB-A port; housing size estimated.')
box('wiring-usb-blue-arduino-plug',[9,11,9],[-119,14,113],(31,107,182),
    'Finished rear photo 63; user-marked rear photo','Blue plug seated in the lower Arduino USB-B connector; housing size estimated.')
cable('wiring-usb-blue',[[-126,20,164],[-132,19,149],[-136,7,128],[-138,-9,110],
                         [-139,-16,103],[-138,-9,100],[-135,2,102],[-131,12,108],[-124,14,113]],
      2.5,(64,140,208),'Photos 35 and 63; user-marked rear photo',
      'Visible blue USB lead loops down from the Pi to the Arduino Mega. Route inferred from the finished rear view; plug ends are connected.')
cable('wiring-battery-red',[[-26,-20,65],[-30,-29,77],[2,-36,86],[22,-18,107]],
      1.4,(175,45,37),'Photos 22, 74, 35','Representative pack-to-control cable route.')
cable('wiring-battery-black',[[-27,20,65],[-38,29,78],[-20,36,86],[23,19,107]],
      1.4,(31,31,33),'Photos 22, 74, 35','Representative return cable route.')
for x in (-95,95):
    for y in (-60,60):
        screw('fastener-frame-%s-%s'%(x,y),[x,y,103],
              'Photos 22 and 35; candidate deck CAD','Estimated deck-to-frame fixing at visible corner region.')
box('lidar-base', [55.6,55.6,23.1], [17,0,197.55], (60,64,69),
    'Photos 42, 58, 66, 68; SLAMTEC RPLIDAR C1 datasheet Fig. 4-1',
    'RPLIDAR C1 base; 55.6 mm square and 23.1 mm tall per manufacturer drawing.')
cylinder('lidar-drum', 25.5, 18.2, [17,0,218.2], (85,90,96),
         'Photos 42, 58, 66, 68; SLAMTEC RPLIDAR C1 datasheet Fig. 4-1',
         'Cylindrical optical enclosure; overall installed LiDAR height 41.3 mm.')
cylinder('lidar-optical-band',25.6,6,[17,0,219.7],(29,32,38),
         'Photos 58 and 66; SLAMTEC RPLIDAR C1 datasheet Fig. 4-1',
         'Dark scanning window on the upper optical enclosure.')
cylinder('lidar-top-cap',25.5,2.4,[17,0,226.1],(150,154,153),
         'Photo 66; SLAMTEC RPLIDAR C1 datasheet Fig. 4-1',
         'Light circular top of the optical enclosure.')
cylinder('lidar-top-mark',17,.3,[17,0,227.45],(86,91,91),
         'Photo 66','Concentric printed top mark; fine lettering is omitted.')
cylinder('lidar-top-mark-center',6,.4,[17,0,227.55],(143,147,146),
         'Photo 66','Central top mark, visually inferred.')
for x in (17-21.5,17+21.5):
    for y in (-21.5,21.5):
        screw('fastener-lidar-%s-%s'%(x,y),[x,y,210.1],
              'Photos 58 and 66; SLAMTEC RPLIDAR C1 datasheet Fig. 4-1',
              'Four base mounting points on 43 mm centers; visible screw style estimated.')

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_bytes(scene.export(file_type='glb'))
MANIFEST.write_text(json.dumps({
    'coordinate_system': {'x':'forward through sloping front bumper','y':'robot left','z':'up','units':'mm'},
    'status':'Photo-guided explanatory assembly; transforms need physical measurement.',
    'front':'sloping bumper', 'rear':'open electronics compartment',
    'wheel_centres_robot_mm': {'FL':[95,91,40],'FR':[95,-91,40],'RR':[-95,-91,40],'RL':[-95,91,40]},
    'wheel_nominal_mm':{'diameter':80,'width':37},
    'wheel_geometry':'Browser reconstruction from photos and thesis; not part-level source CAD.',
    'excluded_revision':'UpChass.3mf pending proof it belongs in the finished assembly.',
    'front_source_comparison':str(CREALITY/'front.3mf')+' is retained as evidence but not rendered because its exported configuration clashes with the photographed final nose.',
    'parts':records,
}, indent=2)+'\n')
print(OUT, OUT.stat().st_size, 'bytes')
print(MANIFEST, len(records), 'records')
