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
      +col('Build','ساخت',[(CODE,'Source','سورس'),(CODE+'/tree/main/docs','Documentation','مستندات'),(PUR,'PUR recipes','دستورهای PUR'),('index.html#seat','Build a rootfs','ساخت rootfs')])
      +col('Talk','گفتگو',[(ORG,'GitHub','GitHub'),(ISSUES,'Report a problem','گزارش مشکل')])
      +'</div><canvas class="engrave foot" data-art="waves" data-fit="cover" aria-hidden="true"></canvas><div class="fine">'
      +t('p','Percent 2026, MIT','Percent 2026، پروانه MIT')
      +t('p','The art is rendered from code and engraved live in your browser.','تصویرها با کد ساخته و زنده در مرورگر تو حکاکی می‌شوند.')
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
<script src="art.js"></script>
<script src="app.js"></script>
</body>
</html>
'''
    open(file,'w').write(html)

def lead(en,fa): return t('p',en,fa,'class="lead"')

# ---------- home
rows=''.join(f'<tr><th>{n}</th>{t("td",d,df)}<td>{a}</td></tr>' for n,d,df,a in [
 ('Root filesystem','Debian 13 base with Percent identity, built on your machine','پایه Debian 13 با هویت Percent، روی سیستم خودت ساخته می‌شود','<a href="#build">'+'Build</a>'),
 ('Offline image','A bootable USB image','ایمیج USB قابل بوت',t('span','Not yet','هنوز نه','class="no"')),
 ('Installer','A terminal installer written in Go','نصب‌کننده ترمینالی با Go',t('span','Not yet','هنوز نه','class="no"'))])
feats=''.join(t('li',a,b) for a,b in [
 ('Debian 13 Trixie underneath, for AMD64.','زیرش Debian 13 Trixie است، برای AMD64.'),
 ('%Shell, one desktop look, starting on Hyprland.','%Shell، یک ظاهر دسکتاپ یکدست، با شروع از Hyprland.'),
 ('Aqua, so each app gets its own version policy.','Aqua، تا هر برنامه سیاست نسخه خودش را داشته باشد.'),
 ('Updates you read and approve before they run.','به‌روزرسانی‌هایی که پیش از اجرا می‌خوانی و تأیید می‌کنی.')])
page('index.html','Percent Linux 0.1 Astraea',f'''
<section class="hero">
  <canvas class="engrave scene" data-art="sky" data-figure="astraea" data-fit="cover" role="img" aria-label="Engraving of Astraea holding a balance under the moon"></canvas>
  <div class="target" id="target"><span class="tag">IrahaX</span><a class="frame" href="https://github.com/IrahaX" aria-label="IrahaX on GitHub"><img src="assets/percent-logo.png" alt=""><i></i><i></i><i></i><i></i></a><a class="tag link" href="https://github.com/IrahaX">github.com/IrahaX</a></div>
  <div class="glyphs" id="glyphs" aria-hidden="true"></div>
</section>
<section class="intro">
  {t('h1','Patience is a virtue','صبر، فضیلت است')}
  {lead('Percent Linux 0.1 Astraea is a Debian based distribution that stays in your hands. It is early, and it says so.','Percent Linux 0.1 Astraea توزیعی بر پایه Debian است که اختیارش با توست. اول راه است و همین را هم می‌گوید.')}
  {t('a','Build Percent','Percent را بساز','class="cut" href="#seat"')}
  <ul class="feats">{feats}</ul>
</section>
<section id="seat">
  <div class="head">{t('h2','Take a seat','بفرما بنشین')}<div class="count"><output id="pct">0%</output>{t('a','of baseline tasks done','از کارهای پایه انجام شده','href="versions.html#progress"')}</div></div>
  {lead('Percent is free and open source. There is no download yet. Today you can build its root filesystem.','Percent رایگان و متن‌باز است. هنوز دانلودی ندارد. امروز می‌توانی root filesystem آن را بسازی.')}
  <table>{rows}</table>
  <div id="build">{t('h4','On Debian 13 or a compatible host','روی Debian 13 یا سیستم سازگار')}
  <div class="cmd" dir="ltr"><pre id="snip">sudo apt install git debootstrap make
git clone {CODE}
cd percent-linux
make check && make rootfs && make validate</pre><button class="text" id="copy">Copy</button></div>
  {t('p','You get a root filesystem in build/rootfs, not an ISO.','خروجی یک root filesystem در build/rootfs است، نه ISO.','class="small"')}</div>
</section>
<section>
  {t('h2','Go back in time','برگرد به عقب')}
  {lead('Each update should make a new generation you can return to. Try the idea here. It is a design goal and is not built yet.','هر به‌روزرسانی باید نسلی تازه بسازد که بتوانی به آن برگردی. ایده را اینجا امتحان کن. هدف طراحی است و هنوز ساخته نشده.')}
  <div class="gens" id="gens" dir="ltr"></div>
  <div class="row">{t('button','Update','به‌روزرسانی','class="cut" id="upd"')}{t('button','Break it','خرابش کن','class="text" id="brk"')}{t('button','Roll back','برگرد','class="text" id="back"')}</div>
  <p id="gmsg" class="small" aria-live="polite"></p>
</section>''')

# ---------- showroom
DESKS=[('astraea','Top bar, clock, terminal','نوار بالا، ساعت، ترمینال','astraea','top','#cdc5b9'),
 ('butterfly','Side bar, date, media','نوار کناری، تاریخ، پخش‌کننده','butterfly','side','#d99a8b'),
 ('aqua','Floating dock, one terminal','داک شناور، یک ترمینال','amphora','bottom','#8fc7c2'),
 ('tunnel','No bar, big clock','بدون نوار، ساعت بزرگ','tunnel','none','#c4614f'),
 ('archive','Top bar, two tiles','نوار بالا، دو پنجره','chest','top','#c9a66b'),
 ('keeper','Side bar, app launcher','نوار کناری، اجراکننده','key','side','#a9b88f'),
 ('tide','Bottom bar, media','نوار پایین، پخش‌کننده','waves','bottom','#9fb3d1'),
 ('night','Clock only','فقط ساعت','sky','none','#cdc5b9')]
def shot(i,d,big=False):
    n,c,cf,art,bar,col=d
    return f'<div class="shot bar-{bar}" style="--tint:{col}" dir="ltr"><canvas class="engrave" data-art="{art}" data-color="{col}" data-fit="{"cover" if art in ("sky","tunnel","waves") else "contain"}" data-still></canvas><span class="b"></span><span class="clk">{["09:41","17","23:10","04:04"][i%4]}</span>'+('<span class="tm">percent@astraea ~<br>$ cat /etc/percent-release<br>Astraea 0.1</span>' if i%2==0 else '<span class="md">▶ ▮▮▮▯▯</span>')+'</div>'
thumbs=''.join(f'<a href="#d-{d[0]}" aria-label="{d[0]}.png">{shot(i,d)}</a>' for i,d in enumerate(DESKS))
alls=''.join(f'<li id="d-{d[0]}"><button class="zoom" aria-label="Enlarge {d[0]}">{shot(i,d)}</button>{t("p",d[1],d[2])}<code>{d[0]}.png</code></li>' for i,d in enumerate(DESKS))
page('showroom.html','Showroom | Percent',f'''
<section class="hero hall">
  <canvas class="engrave scene" data-art="tunnel" data-fit="cover" data-accent="#c4614f" aria-hidden="true"></canvas>
  <div class="target float" id="float"><span class="tag" id="fname"></span><a class="frame" id="fframe" href="#all"><span id="fshot"></span><i></i><i></i><i></i><i></i></a><span class="tag dark" id="fcap"></span></div>
  <div hidden id="floatsrc">{''.join(f'<div data-name="{d[0]}.png" data-en="{d[1]}" data-fa="{d[2]}">{shot(i,d)}</div>' for i,d in enumerate(DESKS[:4]))}</div>
</section>
<section class="intro">
  {t('h1','Showroom','نمایشگاه')}
  {lead('Concept desktops for %Shell. They are drawings, not screenshots. Real desktops go here once people run Percent.','طرح‌های مفهومی برای %Shell. این‌ها نقاشی‌اند، نه اسکرین‌شات. وقتی کسی Percent را اجرا کند، دسکتاپ‌های واقعی اینجا می‌آیند.')}
  {t('a','See them all at once','همه را یکجا ببین','class="text" href="#all"')}
  <div class="thumbs">{thumbs}</div>
</section>
<section id="all">
  {t('h2','All eight','هر هشت‌تا')}
  <ul class="all">{alls}</ul>
  {t('a','Send your idea','ایده‌ات را بفرست',f'class="cut" href="{ISSUES}"')}
</section>
<section>
  {t('h2','Sit at one','پشت یکی بنشین')}
  {lead('Open windows, close them and switch workspaces. This is a web simulation of the idea.','پنجره باز کن، ببند و ورک‌اسپیس عوض کن. این شبیه‌سازی وب از ایده است.')}
  <div class="screen" id="screen" dir="ltr">
    <div class="bar"><button id="launch" aria-label="Open a window">%</button><div id="ws"></div><button id="flt">float</button><span id="clock"></span></div>
    <div id="desk"></div><div id="apps" hidden></div>
  </div>
</section>
<dialog id="light"><div id="lightbox"></div><form method="dialog"><button class="text">Close</button></form></dialog>''')

# ---------- apps
APPS=[('butterfly','%Shell','The desktop shell: panels, launcher and widgets. In development, not yet packaged for Debian.','پوسته دسکتاپ: پنل، اجراکننده و ویجت. در حال توسعه و هنوز برای Debian بسته‌بندی نشده.','https://github.com/IrahaX/percent-shell'),
 ('amphora','Aqua','Preview changes before APT runs them, and hold packages. Per-app version policies come next.','تغییرها را پیش از اجرای APT ببین و بسته‌ها را نگه دار. سیاست نسخه برای هر برنامه قدم بعدی است.','#aqua'),
 ('chest','PUR','The Percent User Repository: community package recipes.','مخزن کاربران Percent: دستور ساخت بسته از طرف جامعه.',PUR),
 ('key','Installer','A terminal installer for Percent. Planned, not ready.','نصب‌کننده ترمینالی Percent. برنامه‌ریزی شده و آماده نیست.',CODE)]
cards=''.join(f'<a class="app" href="{u}"><canvas class="engrave" data-art="{a}" data-fit="contain" aria-hidden="true"></canvas><h3 dir="ltr">{n}</h3>{t("p",d,df)}</a>' for a,n,d,df,u in APPS)
page('apps.html','Apps | Percent',f'''
<section class="intro top">
  {t('h1','Apps','برنامه‌ها')}
  {lead('We make these too. All of them are open source, and each one says how far along it is.','این‌ها را هم ما می‌سازیم. همه متن‌بازند و هرکدام می‌گوید کجای راه است.')}
  <div class="grid">{cards}</div>
</section>
<section id="aqua">
  <h2>Aqua</h2>
  {lead('Pick a policy for each app. This is the target design, and the terminal is a web demo.','برای هر برنامه یک سیاست انتخاب کن. این طراحی هدف است و ترمینال یک دموی وب است.')}
  <div id="policies"></div>
  <div class="term" dir="ltr"><div id="out" aria-live="polite"></div><form id="term"><span>$</span><input id="in" autocomplete="off" spellcheck="false" placeholder="help" aria-label="Terminal input"></form></div>
</section>''')

# ---------- versions
def digit(n,en,fa): return f'<div><b dir="ltr">{n}</b>{t("p",en,fa)}</div>'
page('versions.html','Versions | Percent',f'''
<section class="intro top">
  {t('h1','Versions','نسخه‌ها')}
  <div class="now"><strong dir="ltr">Percent Linux 0.1 Astraea</strong>{t('p','The first reproducible bootstrap: a minimal Debian root filesystem with Percent identity and build tooling.','اولین بوت‌استرپ تکرارپذیر: یک root filesystem مینیمال Debian با هویت Percent و ابزار ساخت.')}</div>
  {t('h2','How to read a version','نسخه را چطور بخوانیم')}
  <div class="digits" dir="ltr">{digit('0.','Major. A big platform or compatibility change.','Major: تغییر بزرگ پلتفرم یا سازگاری.')}{digit('1.','Minor. New features you will notice.','Minor: قابلیت‌های تازه‌ای که می‌بینی.')}{digit('0','Patch. Fixes only.','Patch: فقط رفع اشکال.')}</div>
  {t('h2','The letters','حرف‌ها')}
  {lead('A release also carries a channel and a type. Tap one of each.','هر انتشار یک کانال و یک نوع هم دارد. از هرکدام یکی را بزن.')}
  <output class="label" id="label" dir="ltr">1.0.0 U N</output>
  <div class="codes" id="chan" dir="ltr"></div><div class="codes" id="type" dir="ltr"></div>
  <p id="meaning" class="small" aria-live="polite"></p>
</section>
<section id="progress">
  {t('h2','Where 0.1 stands','0.1 کجاست')}
  {lead('The baseline tasks from the roadmap. Tap a square to read it.','کارهای پایه از نقشه راه. روی هر خانه بزن تا بخوانی.')}
  <div id="cells"></div><p id="task" class="small" aria-live="polite"></p>
</section>''')
