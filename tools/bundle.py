import subprocess,json,re,pathlib
TOOLS=pathlib.Path(__file__).resolve().parent
root=str(TOOLS.parent/'design-system'/'components')
idx=open(f'{root}/src/index.jsx').read()
names=[n.strip() for n in re.search(r'window\.Still = \{([^}]*)\}',idx).group(1).split(',') if n.strip() and n.strip()[0].isupper()]
js=subprocess.run(['npx','esbuild',f'{root}/src/index.jsx','--bundle','--format=iife','--jsx-factory=React.createElement','--jsx-fragment=React.Fragment','--loader:.jsx=jsx','--loader:.js=jsx','--target=es2018'],capture_output=True,text=True,check=True,cwd=str(TOOLS)).stdout
head='/* @ds-bundle: '+json.dumps({"format":4,"namespace":"Still","components":[{"name":n} for n in names]})+' */\n/* still. by Testpress. Icons: Phosphor Icons (MIT). */\n'
open(f'{root}/bundle.js','w').write(head+js); print(len(names),'components')
