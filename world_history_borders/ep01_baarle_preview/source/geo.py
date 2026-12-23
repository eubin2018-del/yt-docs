import json
def polys(g): return g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
def simp(r,e):
    o=[];l=None
    for x,y in r:
        k=(round(x/e),round(y/e))
        if k!=l:o.append([round(x,6),round(y,6)]);l=k
    return o
far={'nl':[],'be':[]};near={'nl':[],'be':[]}
bn=None
for f,k in(('../nld2.json','nl'),('../bel4.json','be')):
    for x in json.load(open(f))['features']:
        n=x['properties']['shapeName']
        if n=='Baarle-Nassau': bn=polys(x['geometry']);
        for p in polys(x['geometry']):
            r=simp(p[0],.004)
            if len(r)>3: far[k].append(r)
            xs=[a[0] for a in p[0]];ys=[a[1] for a in p[0]]
            if n not in('Baarle-Nassau','Baarle-Hertog') and max(xs)>4.4 and min(xs)<5.5 and max(ys)>51.15 and min(ys)<51.75: near[k].append(simp(p[0],.00005))
bn.sort(key=lambda p:-len(p[0]))
main=bn[0]
out={'far':far,'near':near,'outer':main[0],'holes':main[1:],'nlin':[p[0] for p in bn[1:]]}
bh=[x for x in json.load(open('../bel4.json'))['features'] if x['properties']['shapeName']=='Baarle-Hertog'][0]
out['bh']=[p[0] for p in polys(bh['geometry'])]
json.dump(out,open('geo.json','w'))
c=[q for h in main[1:] for q in h]
print(len(main)-1,len(bn)-1,min(a[0] for a in c),max(a[0] for a in c),min(a[1] for a in c),max(a[1] for a in c))
