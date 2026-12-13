import sys,re
t=open('bank.js').read()
def block(prefix):
    i=t.index(prefix); s=t.rindex('\nq(',0,i)+1
    m=re.search(r'\n(q\(|\n// -|\];)',t[i:]); e=i+m.start()+1
    return s,e
def rep(prefix,new):
    global t
    s,e=block(prefix); t=t[:s]+new.strip()+'\n'+t[e:]
exec(open(sys.argv[1]).read())
open('bank.js','w').write(t)
