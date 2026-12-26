import pathlib,base64
r=pathlib.Path(__file__).resolve().parent
core=(r/'_build/js/debug/build/duel.js').read_text()
assert 'song_start' in core and 'song_add_track' in core
(r/'web/core.mjs').write_text(core)
(r/'lan-text/web/core.mjs').write_text(core)
app=(r/'web/songs-app.mjs').read_text().replace("import * as core from './core.mjs';","import * as core from 'data:text/javascript;base64,"+base64.b64encode(core.encode()).decode()+"';")
manifest=(r/'web/catalog-manifest.mjs').read_text()
app=app.replace("from './catalog-manifest.mjs'","from 'data:text/javascript;base64,"+base64.b64encode(manifest.encode()).decode()+"'")
html=(r/'web/index.html').read_text().replace('<link rel="stylesheet" href="./style.css">','<style>'+(r/'web/style.css').read_text()+'</style>').replace('<script type="module" src="./songs-app.mjs"></script>','<script type="module">'+app+'</script>')
(r/'dist/index.html').write_text(html)
print('built offline HTML:',len(html.encode()),'bytes')
