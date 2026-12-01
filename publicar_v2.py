# Copia dist de karting-vendrell a v2/ con rutas reescritas y noindex.
import shutil,re,pathlib
S=pathlib.Path('C:/Aurel/karting-vendrell/dist'); D=pathlib.Path('C:/Aurel/karting-vendrell-vista/v2'); P='/karting-vendrell/v2'
shutil.rmtree(D); shutil.copytree(S,D,ignore=shutil.ignore_patterns('.htaccess','*.php','sitemap.xml'))
for f in D.rglob('*'):
  if f.suffix=='.html':
    s=f.read_text(encoding='utf-8'); s=re.sub(r'((?:href|src|data-src|srcset|content|action|poster)=")/(?!/)',r'\1'+P+'/',s)
    s=re.sub(r'<meta name="robots"[^>]*>','',s); s=s.replace('<head>','<head><meta name="robots" content="noindex,nofollow">',1); f.write_text(s,encoding='utf-8')
  elif f.suffix=='.css': f.write_text(re.sub(r'url\((["\']?)/(?!/)',r'url(\1'+P+'/',f.read_text(encoding='utf-8')),encoding='utf-8')
  elif f.suffix=='.js': f.write_text(f.read_text(encoding='utf-8').replace("'/assets/","'"+P+"/assets/"),encoding='utf-8')
(D/'robots.txt').write_text('User-agent: *\nDisallow: /\n')
