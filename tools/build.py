"""Writes the HTML pages from one shared header and footer. Run: python3 tools/build.py"""
from html import escape
ORG='https://github.com/PercentLinux'; CODE='https://github.com/IrahaX/percent-linux'
PUR='https://github.com/IrahaX/Percent-User-Repo'; ISSUES=ORG+'/Percent.github.io/issues'

def t(tag,en,fa,attrs=''): return f'<{tag} {attrs} data-fa="{escape(fa)}">{en}</{tag}>'
NAV=[('showroom.html','Showroom','نمایشگاه'),('apps.html','Apps','برنامه‌ها'),('versions.html','Versions','نسخه‌ها')]
LANG='<div class="langs"><button data-lang="en">English</button><button data-lang="fa" lang="fa">فارسی</button></div>'

def page(file,title,body):
    nav=''.join(t('a',en,fa,f'href="{h}"'+(' aria-current="page"' if h==file else '')) for h,en,fa in NAV)
    def col(h,hf,items): return '<div>'+t('h3',h,hf)+''.join(t('a',en,fa,f'href="{u}"') for u,en,fa in items)+'</div>'
    foot=('<footer id="index"><div class="cols">'
      +col('Percent','Percent',NAV)
      +col('Build','ساخت',[(CODE,'Source','سورس'),(CODE+'/tree/main/docs','Documentation','مستندات'),(PUR,'PUR recipes','دستورهای PUR'),('index.html#get','Build a rootfs','ساخت rootfs')])
      +col('Talk','گفتگو',[(ORG,'GitHub','GitHub'),(ISSUES,'Report a problem','گزارش مشکل')])
      +'</div><canvas class="photo foot" data-src="assets/photos/abbey.jpg" aria-hidden="true"></canvas><div class="fine">'
      +t('p','Percent 2026, MIT','Percent 2026، پروانه MIT')
      +t('p','Photos are dithered in your browser. <a href="CREDITS.md">Image credits</a>','عکس‌ها در مرورگر تو dither می‌شوند.')
      +LANG+'</div></footer>')
    html=f'''<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="Percent Linux 0.1 Astraea, a Debian 13 based Linux distribution in early development.">
<link rel="icon" href="assets/mark.svg">
<link rel="stylesheet" href="style.css">
</head>
<body data-page="{file[:-5]}">
<header class="nav"><a class="brand" href="index.html"><img src="assets/percent-logo.png" alt="" width="34" height="28"><b>Percent</b></a>
<nav>{nav}{t('a','More','بیشتر','href="#index"')}</nav><button class="globe" id="globe" aria-label="Change language">⊕</button></header>
<main>
{body}
</main>
{foot}
<script src="photo.js"></script>
<script src="app.js"></script>
</body>
</html>
'''
    open(file,'w').write(html)

def lead(en,fa): return t('p',en,fa,'class="lead"')
def photo(src,alt,cls=''): return f'<canvas class="photo {cls}" data-src="assets/{src}.jpg" role="img" aria-label="{alt}" tabindex="0"></canvas>'

# ---------- home
rows=''.join(f'<tr><th>{n}</th>{t("td",d,df)}<td>{a}</td></tr>' for n,d,df,a in [
 ('Root filesystem','Debian 13 base with Percent identity, built on your machine','پایه Debian 13 با هویت Percent، روی سیستم خودت ساخته می‌شود','<a href="#build">Build</a>'),
 ('Offline image','A bootable USB image','ایمیج USB قابل بوت',t('span','Not yet','هنوز نه','class="no"')),
 ('Installer','A terminal installer written in Go','نصب‌کننده ترمینالی با Go',t('span','Not yet','هنوز نه','class="no"'))])
feats=''.join('<div>'+t('h3',h,hf)+t('p',a,b)+'</div>' for h,hf,a,b in [
 ('Debian','Debian','Trixie underneath, for AMD64.','زیرش Trixie است، برای AMD64.'),
 ('%Shell','%Shell','One desktop look, starting on Hyprland.','یک ظاهر دسکتاپ یکدست، با شروع از Hyprland.'),
 ('Aqua','Aqua','Each app gets its own version policy.','هر برنامه سیاست نسخه خودش را دارد.'),
 ('Your call','با تو','Updates you read and approve first.','به‌روزرسانی را اول می‌خوانی و تأیید می‌کنی.')])
page('index.html','Percent Linux 0.1 Astraea',f"""
<section class="hero">
  <div>
    <h1 dir="ltr">Percent Linux<br>0.1 Astraea</h1>
    {lead('A Debian based distribution that stays in your hands. Patience is a virtue, and this one is still being built.','توزیعی بر پایه Debian که اختیارش با توست. صبر فضیلت است، و این یکی هنوز در حال ساخت است.')}
    <div class="row">{t('a','Get Percent','Percent را بگیر','class="btn" href="#get"')}{t('a','Look inside','داخلش را ببین','class="text" href="showroom.html"')}</div>
  </div>
  <figure><canvas id="mosaic" data-src="assets/photos/abbey.jpg" role="img" aria-label="A ruined abbey in green mosaic dithering"></canvas>{t('figcaption','Touch a tile. Click to shuffle.','روی کاشی‌ها دست بکش. کلیک کن تا به هم بریزند.')}</figure>
</section>
<canvas class="dither" aria-hidden="true"></canvas>
<section><div class="feats">{feats}</div></section>
<section id="get">
  <div class="split">
    <div>{t('h2','Get Percent','Percent را بگیر')}
    {lead('There is no download yet. Today you can build the root filesystem yourself.','هنوز دانلودی نیست. امروز می‌توانی root filesystem را خودت بسازی.')}</div>
    {photo('photos/rocket','A rocket lifting off')}
  </div>
  <table>{rows}</table>
  <div id="build">{t('h4','On Debian 13 or a compatible host','روی Debian 13 یا سیستم سازگار')}
  <div class="cmd" dir="ltr"><pre id="snip">sudo apt install git debootstrap make
git clone {CODE}
cd percent-linux
make check && make rootfs && make validate</pre><button class="text" id="copy">Copy</button></div>
  {t('p','You get a root filesystem in build/rootfs, not an ISO.','خروجی یک root filesystem در build/rootfs است، نه ISO.','class="small"')}</div>
</section>
<canvas class="dither flip" aria-hidden="true"></canvas>
<section id="progress">
  <div class="split"><div>{t('h2','Still in the works','هنوز روی کار')}
  {lead('0.1 is the first bootstrap milestone. Tap a square to read each baseline task.','0.1 اولین مرحله بوت‌استرپ است. روی هر خانه بزن تا کار پایه را بخوانی.')}</div>
  <div class="count"><output id="pct">0%</output>{t('span','of baseline tasks done','از کارهای پایه انجام شده')}</div></div>
  <div id="cells"></div><p id="task" class="small" aria-live="polite"></p>
</section>
<section>
  {t('h2','Go back in time','برگرد به عقب')}
  {lead('Each update should make a new generation you can return to. Try the idea here. It is a design goal and is not built yet.','هر به‌روزرسانی باید نسلی تازه بسازد که بتوانی به آن برگردی. ایده را اینجا امتحان کن. هدف طراحی است و هنوز ساخته نشده.')}
  <div class="gens" id="gens" dir="ltr"></div>
  <div class="row">{t('button','Update','به‌روزرسانی','class="btn" id="upd"')}{t('button','Break it','خرابش کن','class="text" id="brk"')}{t('button','Roll back','برگرد','class="text" id="back"')}</div>
  <p id="gmsg" class="small" aria-live="polite"></p>
</section>""")

# ---------- showroom: a viewer with a filmstrip
SHOTS=[('hero','The desktop','دسکتاپ'),('panels','Widgets and panels','ویجت‌ها و پنل‌ها'),('island-details','Inside the island','داخل island'),('launcher-and-dock','Launcher and dock','اجراکننده و داک'),('notes-and-tasks','Notes and tasks','یادداشت و کارها'),('settings','Settings','تنظیمات'),('liquid-glass','Three surfaces','سه جور سطح'),('lock-and-login','Lock and login','قفل و ورود')]
strip=''.join(f'<button data-i="{i}" data-en="{en}" data-fa="{fa}" data-img="assets/shots/{n}.jpg" aria-label="{en}"><img src="assets/shots/{n}.jpg" alt="" loading="lazy"></button>' for i,(n,en,fa) in enumerate(SHOTS))
page('showroom.html','Showroom | Percent',f"""
<section class="top">
  {t('h1','Showroom','نمایشگاه')}
  {lead('Screenshots from the %Shell repository. %Shell builds on Impasto, and it is not yet packaged for Percent.','اسکرین‌شات‌های مخزن %Shell. پایه‌اش Impasto است و هنوز برای Percent بسته‌بندی نشده.')}
  <div class="viewer" dir="ltr">
    <canvas class="photo" id="view" data-src="assets/shots/hero.jpg" data-clear role="img" aria-label="%Shell screenshot" tabindex="0"></canvas>
    <div class="row vbar"><button class="btn" id="prev" aria-label="Previous">&lt;</button><span id="cap"></span><button class="btn" id="next" aria-label="Next">&gt;</button></div>
    <div class="strip" id="strip">{strip}</div>
  </div>
</section>
<canvas class="dither" aria-hidden="true"></canvas>
<section>
  {t('h2','Try a workspace','یک ورک‌اسپیس امتحان کن')}
  {lead('Open windows, close them and switch workspaces. This part is a web simulation.','پنجره باز کن، ببند و ورک‌اسپیس عوض کن. این بخش شبیه‌سازی وب است.')}
  <div class="screen" dir="ltr">
    <div class="bar"><button id="launch" aria-label="Open a window">%</button><div id="ws"></div><button id="flt">float</button><span id="clock"></span></div>
    <div id="desk"></div><div id="apps" hidden></div>
  </div>
</section>""")

# ---------- apps
APPS=[('shots/panels','%Shell','Bar, island, launcher and widgets. In development, not yet packaged for Debian.','نوار، island، اجراکننده و ویجت. در حال توسعه و هنوز برای Debian بسته‌بندی نشده.','https://github.com/IrahaX/percent-shell'),
 ('photos/stars','Aqua','Preview changes before APT runs them, and hold packages. Per-app version policies come next.','تغییرها را پیش از اجرای APT ببین و بسته‌ها را نگه دار. سیاست نسخه برای هر برنامه قدم بعدی است.','#aqua'),
 ('photos/brick','PUR','The Percent User Repository: community package recipes.','مخزن کاربران Percent: دستور ساخت بسته از طرف جامعه.',PUR),
 ('photos/rocket','Installer','A terminal installer for Percent. Planned, not ready.','نصب‌کننده ترمینالی Percent. برنامه‌ریزی شده و آماده نیست.',CODE)]
cards=''.join(f'<article class="app">{photo(a,n)}<div><h3 dir="ltr">{n}</h3>{t("p",d,df)}{t("a","Open","باز کن",f"class=text href=\"{u}\"")}</div></article>' for a,n,d,df,u in APPS)
page('apps.html','Apps | Percent',f"""
<section class="top">
  {t('h1','Apps','برنامه‌ها')}
  {lead('The pieces that make Percent its own, and how far along each one is. Tap a picture to see it in colour.','تکه‌هایی که Percent را Percent می‌کنند، و اینکه هرکدام کجای راه است. روی عکس بزن تا رنگی شود.')}
  <div class="apps-list">{cards}</div>
</section>
<section id="aqua">
  <h2 dir="ltr">Aqua</h2>
  {lead('Pick a policy for each app. This is the target design, and the terminal is a web demo.','برای هر برنامه یک سیاست انتخاب کن. این طراحی هدف است و ترمینال یک دموی وب است.')}
  <div id="policies"></div>
  <div class="term" dir="ltr"><div id="out" aria-live="polite"></div><form id="term"><span>$</span><input id="in" autocomplete="off" spellcheck="false" placeholder="help" aria-label="Terminal input"></form></div>
</section>""")

# ---------- versions
def digit(n,en,fa): return f'<div><b dir="ltr">{n}</b>{t("p",en,fa)}</div>'
page('versions.html','Versions | Percent',f'''
<section class="intro top">
  {t('h1','Versions','نسخه‌ها')}
  <canvas class="photo wide" data-src="assets/photos/stars.jpg" role="img" aria-label="Deep field of galaxies" tabindex="0"></canvas>
  <div class="now"><strong dir="ltr">Percent Linux 0.1 Astraea</strong>{t('p','The first reproducible bootstrap: a minimal Debian root filesystem with Percent identity and build tooling.','اولین بوت‌استرپ تکرارپذیر: یک root filesystem مینیمال Debian با هویت Percent و ابزار ساخت.')}</div>
  {t('h2','What the numbers mean','عددها یعنی چه')}
  <div class="digits" dir="ltr">{digit('0.','Major. A big platform or compatibility change.','Major: تغییر بزرگ پلتفرم یا سازگاری.')}{digit('1.','Minor. New features you will notice.','Minor: قابلیت‌های تازه‌ای که می‌بینی.')}{digit('0','Patch. Fixes only.','Patch: فقط رفع اشکال.')}</div>
  {t('h2','The letters','حرف‌ها')}
  {lead('A release also carries a channel and a type. Tap one of each.','هر انتشار یک کانال و یک نوع هم دارد. از هرکدام یکی را بزن.')}
  <output class="label" id="label" dir="ltr">1.0.0 U N</output>
  <div class="codes" id="chan" dir="ltr"></div><div class="codes" id="type" dir="ltr"></div>
  <p id="meaning" class="small" aria-live="polite"></p>
</section>
''')
