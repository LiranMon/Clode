#!/usr/bin/env python3
"""Inject src/*.js, src/games.css and src/games.html into game.html between @@ markers."""
import os,re
D=os.path.dirname(os.path.abspath(__file__));G=os.path.join(D,'..','game.html')
JS=['engine.js','people.js','b3d.js','burger.js','tex3d.js','kitchen3d.js','carwash.js','tex3d_b.js','car3d_glb.js','carwash3d.js','fire.js','fire3d.js','spot.js']
s=open(G).read()
def put(tag,content,o,c):
    global s
    a=s.index(o.format(tag+'-begin'))+len(o.format(tag+'-begin'));b=s.index(o.format(tag+'-end'))
    s=s[:a]+'\n'+content+'\n'+s[b:]
js='\n'.join(open(os.path.join(D,f)).read() for f in JS if os.path.exists(os.path.join(D,f)))
put('js',js,'/*@@{}@@*/','')
put('css',open(os.path.join(D,'games.css')).read(),'/*@@{}@@*/','')
put('vendor','<script>'+open(os.path.join(D,'vendor','three.min.js')).read()+'</script>\n<script>'+open(os.path.join(D,'vendor','gltfloader.js')).read()+'</script>','<!--@@{}@@-->','')
put('html',open(os.path.join(D,'games.html')).read(),'<!--@@{}@@-->','')
open(G,'w').write(s);print('injected',len(js))
