"""Writes the HTML pages from one shared header and footer. Run: python3 tools/build.py"""
from html import escape
ORG='https://github.com/PercentLinux'; CODE='https://github.com/IrahaX/percent-linux'
PUR='https://github.com/IrahaX/Percent-User-Repo'; ISSUES=ORG+'/PercentLinux.github.io/issues'

def t(tag,en,fa,attrs=''): return f'<{tag} {attrs} data-i18n="{escape(en)}">{en}</{tag}>'
NAV=[('showroom.html','Showroom','Showroom'),('apps.html','Apps','Apps'),('docs.html','Docs','Docs'),('download.html','Get','Get')]
MORE=[('versions.html','Versions','Versions'),('changelog.html','Changelog','Changelog'),('verify.html','Verify downloads','Verify downloads'),('security.html','Security','Security'),('faq.html','FAQ','FAQ'),('support.html','Support','Support'),('develop.html','Develop','Develop')]
LANG_SWITCH='<label class="language-globe" title="Choose language"><span class="sr-only">Choose language</span><select id="language" aria-label="Choose language"><option value="en">English</option><option value="de">Deutsch</option><option value="es">Español</option><option value="fr">Français</option><option value="pt-BR">Português (Brasil)</option></select><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg></label>'

def page(file,title,body):
    descriptions = {
        'index.html': 'Percent Linux is a Debian 13-based distribution focused on choice, transparency and user control. Astraea 0.1 is in early development.',
        'download.html': 'Build the Percent Linux Astraea 0.1 Debian 13 root filesystem. A bootable image and installer are not available yet.',
        'docs.html': 'Technical documentation for building, understanding and contributing to Percent Linux.',
        'showroom.html': 'The official Percent Linux showroom. Desktop screenshots will be published here when they are ready.',
        'apps.html': 'Explore the Percent Linux tools, including Aqua, %Shell and the Percent User Repository, with their current development status.',
        'versions.html': 'Learn how Percent Linux release numbers, channels and release types are structured.',
        'changelog.html': 'Development notes and release history for Percent Linux Astraea.',
        'verify.html': 'Learn how to verify Percent Linux build outputs and check their integrity.',
        'security.html': 'Security principles, package trust and responsible reporting for Percent Linux.',
        'faq.html': 'Answers about the current state, development, installation and roadmap of Percent Linux.',
        'support.html': 'Support the development of Percent Linux. See how to contribute and the status of future financial support options.',
        'develop.html': 'How to contribute to Percent Linux and its related projects.'
    }
    description = descriptions.get(file, 'Percent Linux is a Debian-based Linux distribution in active development.')
    canonical = 'https://percentlinux.github.io/' + ('' if file == 'index.html' else file)
    nav=''.join(t('a',en,en,f'href="{h}"'+(' aria-current="page"' if h==file else '')) for h,en,_ in NAV)
    more='<details class="nav-more"><summary>'+t('span','More','More')+'</summary><div class="nav-menu">'+''.join(t('a',en,en,f'href="{h}"'+(' aria-current="page"' if h==file else '')) for h,en,_ in MORE)+'</div></details>'
    foot_image = '' if file == 'showroom.html' else '<div class="foot-visual"><img class="foot-image" src="assets/footer-hallway.png" alt="" aria-hidden="true" loading="lazy"></div>'
    def col(h,items): return '<div>'+t('h3',h,h)+''.join(t('a',en,en,f'href="{u}"') for u,en in items)+'</div>'
    foot=('<footer id="index"><div class="cols">'
      +col('Explore',[('index.html','Home'),('download.html','Get Percent'),('apps.html','Apps'),('showroom.html','Showroom'),('versions.html','Versions')])
      +col('Learn',[('docs.html','Documentation'),('changelog.html','Changelog'),('verify.html','Verify downloads'),('security.html','Security'),('faq.html','FAQ'),('https://github.com/irahax/percent-linux/tree/main/docs','Source documentation')])
      +col('Develop',[('develop.html','Contribute'),('support.html','Support'),('https://github.com/irahax/percent-linux','Percent Linux source'),('https://github.com/irahax/Aqua','Aqua source'),('https://github.com/irahax/percent-shell','%Shell source'),('https://github.com/irahax/Percent-User-Repo','PUR recipes'),('https://github.com/PercentLinux/PercentLinux.github.io/issues','Report a problem')])
      +'</div>'+foot_image+'<div class="fine">'
      +t('p','Percent 2026, MIT','Percent 2026, MIT')
      +'</div></footer>')
    page_css = '<link rel="stylesheet" href="support.css?v=20261231-1">' if file == 'support.html' else ''
    html=f'''<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{escape(description, quote=True)}">
<meta name="theme-color" content="#070606">
<meta name="color-scheme" content="dark">
<link rel="canonical" href="{canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Percent Linux">
<meta property="og:title" content="{escape(title, quote=True)}">
<meta property="og:description" content="{escape(description, quote=True)}">
<meta property="og:url" content="{canonical}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="assets/mark.svg">
<link rel="stylesheet" href="style.css?v=20261231-3">
{page_css}
</head>
<body data-page="{file[:-5]}">
<header class="nav"><a class="brand" href="index.html"><img src="assets/percent-logo.png" alt="" width="34" height="28"><b>Percent</b></a>
<nav>{nav}{more}{LANG_SWITCH}</nav></header>
<main>
{body}
</main>
{foot}
<script src="photo.js?v=20261228-6"></script>
<script src="app.js?v=20261231-2"></script>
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
<section class="ryoku-hero">
  <div class="ryoku-hero-art">
    <video class="ryoku-hero-video" autoplay muted loop playsinline preload="metadata" poster="assets/photos/abbey.jpg" aria-hidden="true">
      <source src="https://www.pexels.com/download/video/33576509/" type="video/mp4">
    </video>
    <a class="hero-video-credit" href="https://www.pexels.com/video/aerial-view-of-foggy-historic-ruins-in-forest-33576509/" target="_blank" rel="noopener noreferrer">FOOTAGE / KENAN TURGUÇ</a>
    <button class="hero-video-toggle" type="button" aria-label="Pause background video" aria-pressed="true"><span aria-hidden="true">Ⅱ</span></button>
    <svg class="ryoku-hero-lines" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
      <defs><pattern id="percent-contours" width="92" height="30" patternUnits="userSpaceOnUse">
        <path d="M-12 5 C5 -2 22 12 40 5 S75 -2 104 5 M-12 15 C5 8 22 22 40 15 S75 8 104 15 M-12 25 C5 18 22 32 40 25 S75 18 104 25" fill="none" stroke="#E8DCC8" stroke-opacity=".45" stroke-width=".8"/>
      </pattern></defs>
      <rect width="1440" height="900" fill="url(#percent-contours)"/>
    </svg>

    <span class="ryoku-hero-cross one" aria-hidden="true">+</span><span class="ryoku-hero-cross two" aria-hidden="true">+</span><span class="ryoku-hero-cross three" aria-hidden="true">+</span>
    <div class="ryoku-hero-scene-meta"><span>01 — ASTRAEA</span><span>DEBIAN 13 / AMD64</span></div>
  </div>
  <div class="ryoku-hero-copy">
    <p class="eyebrow">PERCENT LINUX <span>/</span> 0.1 ASTRAEA</p>
    <h1 dir="ltr">Your system.<br>Your choices.</h1>
    <p class="ryoku-hero-tagline">Patience is a virtue.</p>
    {lead('A Debian based distribution that stays in your hands. This one is still being built.','توزیعی بر پایه Debian که اختیارش با توست و هنوز در حال ساخت است.')}
    <div class="hero-actions">{t('a','Get Percent','Percent را بگیر','class="btn" href="#get"')}{t('a','Look inside','Look inside','class="text" href="#foundation"')}</div>
    <div class="ryoku-hero-meta"><span>EARLY DEVELOPMENT</span><span>DEBIAN 13 / TRIXIE</span></div>
  </div>
</section>
<canvas class="dither" aria-hidden="true"></canvas>
<section class="overview" id="foundation">
  <div class="overview-heading"><p class="eyebrow">THE FOUNDATION <span>/</span> 01</p><h2 data-i18n="A system built around choice">A system built around choice</h2></div>
  <div class="feats">{feats}</div>
</section>
<section id="get">
  <div class="split">
    <div>{t('h2','Get Percent','Percent را بگیر')}
    {lead('There is no download yet. Today you can build the root filesystem yourself.','هنوز دانلودی نیست. امروز می‌توانی root filesystem را خودت بسازی.')}</div>
    {photo('photos/rocket','A rocket lifting off')}
  </div>
  <table>{rows}</table>
  <div id="build">{t('h4','On Debian 13 or a compatible host','روی Debian 13 یا سیستم سازگار')}
  <div class="cmd" dir="ltr"><pre id="snip">sudo apt install git debootstrap debian-archive-keyring gpgv wget python3 make
git clone {CODE}
cd percent-linux
make check && make rootfs && sudo make validate</pre><button class="text" id="copy">Copy</button></div>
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

# ---------- showroom: no complete screenshot has been published
page('showroom.html','Showroom | Percent',f"""
<section class="top">
  {t('h1','Showroom','نمایشگاه')}
  {lead('No screenshots have been published yet. The showroom will open when the first complete desktop capture is ready.','هنوز هیچ اسکرین‌شاتی منتشر نشده. شوروم بعد از آماده‌شدن اولین تصویر کامل دسکتاپ باز می‌شود.')}
  <div class="showroom-empty" role="status">
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h-4l-2 3H4v12h16v-8M16 5h.01M3 3l18 18"/><circle cx="12" cy="13" r="3"/></svg>
    {t('h2','No screenshots yet','هنوز تصویری منتشر نشده')}
    {t('p','Official screenshots will appear here after they are released.','اسکرین‌شات‌های رسمی پس از انتشار در اینجا قرار می‌گیرند.')}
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
  {lead('The pieces that make Percent its own, and how far along each one is. Tap an image to reveal it in black and white.','تکه‌هایی که Percent را Percent می‌کنند و اینکه هرکدام کجای راه است. با لمس تصویر، نسخه سیاه‌وسفید آن را ببین.')}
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


# ---------- download and build
page('download.html','Get Percent | Percent Linux',f"""
<section class="top">
  {t('h1','Get Percent','Get Percent')}
  {lead('Astraea 0.1 is a reproducible root-filesystem milestone. It is not a bootable ISO or an installer yet.','Astraea 0.1 is a reproducible root-filesystem milestone. It is not a bootable ISO or an installer yet.')}
  <div class="status-grid">
    <article><span class="status-label" data-i18n="ROOTFS AVAILABLE">ROOTFS AVAILABLE</span>{t('h2','Build a root filesystem','Build a root filesystem')}<p data-i18n="Debian 13 Trixie base, configured with Percent identity and build metadata.">Debian 13 Trixie base, configured with Percent identity and build metadata.</p><a class="btn" href="#rootfs" data-i18n="Build the rootfs">Build the rootfs</a></article>
    <article><span class="status-label status-pending">NOT PUBLISHED</span>{t('h2','Bootable image','Bootable image')}<p data-i18n="No installable ISO or USB image has been released.">No installable ISO or USB image has been released.</p></article>
    <article><span class="status-label status-pending">IN DEVELOPMENT</span>{t('h2','Installer','Installer')}<p data-i18n="The terminal installer is planned, but is not ready to install a system.">The terminal installer is planned, but is not ready to install a system.</p></article>
  </div>
</section>
<section id="rootfs">
  {t('h2','Build the root filesystem','Build the root filesystem')}
  {lead('Use a Debian 13 or compatible Linux build host with network access and root privileges.','Use a Debian 13 or compatible Linux build host with network access and root privileges.')}
  <div class="cmd" dir="ltr"><pre>sudo apt install git debootstrap debian-archive-keyring gpgv wget python3 make
git clone https://github.com/irahax/percent-linux
cd percent-linux
make check
make rootfs
sudo make validate</pre></div>
  <p class="small">The result is written to <code>build/rootfs</code>. It is a root filesystem, not a bootable installer. Review the build guide before using the output.</p>
  <a class="btn-outline" href="https://github.com/irahax/percent-linux/blob/main/docs/BUILD.md" data-i18n="Read the build guide">Read the build guide</a>
</section>
<section>
  {t('h2','What is included','What is included')}
  <div class="feature-list">
    <p data-i18n="Debian 13 Trixie base with separate Debian and Percent package manifests.">Debian 13 Trixie base with separate Debian and Percent package manifests.</p>
    <p data-i18n="Percent release identity and initial system configuration.">Percent release identity and initial system configuration.</p>
    <p data-i18n="Rootfs validation, package inventory, checksums and build provenance metadata.">Rootfs validation, package inventory, checksums and build provenance metadata.</p>
    <p data-i18n="Debian's kernel remains the boot fallback while the Percent kernel is being validated.">Debian's kernel remains the boot fallback while the Percent kernel is being validated.</p>
  </div>
</section>
""")

# ---------- documentation hub
doc_links=[
('docs/BUILD.md','Build Astraea','Host requirements, rootfs build steps and safety boundaries.'),
('docs/BASE-SYSTEM.md','Base system','The Debian foundation, default command-line toolkit and package ownership boundary.'),
('docs/ARCHITECTURE.md','System architecture','How the base, repositories, Aqua, PUR, system generations and desktop fit together.'),
('docs/RELEASE-AND-VERSIONING.md','Release and versioning','Channel codes, release types and numeric version rules.'),
('docs/AQUA-VERSION-POLICY.md','Aqua version policy','The intended per-application version model and current implementation limits.'),
('docs/SYSTEM-UPDATES-AND-ROLLBACK.md','System updates and recovery','The design for approved updates, system generations and rollback.'),
('docs/DEFAULT-APPLICATIONS.md','Default applications','Installed defaults, optional choices and browser selection.'),
('docs/DESKTOP-ARCHITECTURE.md','Desktop architecture','%Shell and the separate compositor adapter plan.'),
('docs/IMPLEMENTATION-ROADMAP.md','Implementation roadmap','Completed baseline work, open release gates and next milestones.')
]
doc_cards=''.join(f'<a class="doc-card" href="https://github.com/irahax/percent-linux/blob/main/{path}"><span data-i18n="{title}">{title}</span><p data-i18n="{desc}">{desc}</p><small data-i18n="Open document">Open document</small></a>' for path,title,desc in doc_links)
page('docs.html','Documentation | Percent Linux',f"""
<section class="top">
  {t('h1','Documentation','Documentation')}
  {lead('Technical documents for building, understanding and contributing to Percent Linux.','Technical documents for building, understanding and contributing to Percent Linux.')}
  <div class="doc-grid">{doc_cards}</div>
</section>
""")

# ---------- changelog and project status
page('changelog.html','Changelog | Percent Linux',f"""
<section class="top">
  {t('h1','Changelog','Changelog')}
  {lead('Astraea 0.1 is the first reproducible bootstrap milestone. It is still under active development and is not a bootable release.','Astraea 0.1 is the first reproducible bootstrap milestone. It is still under active development and is not a bootable release.')}
  <div class="now"><strong dir="ltr">0.1 Astraea</strong><p>Debian 13 Trixie root-filesystem bootstrap and Percent release identity.</p></div>
  <h2 data-i18n="Implemented baseline">Implemented baseline</h2>
  <div class="feature-list">
    <p>Debian 13 rootfs bootstrap and separate Debian/Percent package manifests.</p>
    <p>Release metadata, shell and manifest validation, and rootfs validation.</p>
    <p>Kernel build script with configuration checks and build provenance output.</p>
    <p>Architecture documentation for Aqua, updates, rollback, desktop and app selection.</p>
  </div>
  <h2 data-i18n="Still required before a bootable release">Still required before a bootable release</h2>
  <div class="feature-list">
    <p>Passing full CI rootfs build and artifact validation.</p>
    <p>Verified kernel package build, package inspection and initramfs checks.</p>
    <p>BIOS/MBR and UEFI boot tests in virtual machines and on hardware.</p>
    <p>Installer, partitioning and first-boot end-to-end validation.</p>
  </div>
  <a class="btn-outline" href="https://github.com/irahax/percent-linux/blob/main/docs/IMPLEMENTATION-ROADMAP.md">Full implementation roadmap</a>
</section>
""")

# ---------- verify downloads
page('verify.html','Verify downloads | Percent Linux',f"""
<section class="top">
  {t('h1','Verify downloads','Verify downloads')}
  {lead('There is no public ISO or install image to verify yet. This page will list artifact hashes and signature information when release images are published.','There is no public ISO or install image to verify yet. This page will list artifact hashes and signature information when release images are published.')}
  <div class="showroom-empty">
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 19 6v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="m9 12 2 2 4-4"/></svg>
    <h2 data-i18n="No release artifacts published">No release artifacts published</h2>
    <p>Do not treat a locally built root filesystem as an official bootable image. Follow the build instructions and inspect the generated manifest and checksums.</p>
  </div>
</section>
<section>
  {t('h2','What to verify when artifacts are available','What to verify when artifacts are available')}
  <div class="feature-list">
    <p>SHA-256 checksum matching the exact downloaded file.</p>
    <p>Release signature and signing-key fingerprint published by Percent.</p>
    <p>Build provenance, package lock and SBOM associated with the artifact.</p>
  </div>
  <a class="btn-outline" href="https://github.com/irahax/percent-linux/blob/main/docs/BUILD.md">Build and artifact documentation</a>
</section>
""")

# ---------- development and contributing
page('develop.html','Develop | Percent Linux',f"""
<section class="top">
  {t('h1','Develop with Percent','Develop with Percent')}
  {lead('Percent is built in public. Each repository has a separate responsibility; planned features are not presented as shipped components.','Percent is built in public. Each repository has a separate responsibility; planned features are not presented as shipped components.')}
  <div class="project-grid">
    <article><h2>Percent Linux</h2><p>The Debian 13 base, release metadata, rootfs builder and implementation roadmap.</p><a class="btn-outline" href="https://github.com/irahax/percent-linux">Source repository</a></article>
    <article><h2>Aqua</h2><p>An APT/dpkg frontend. The current CLI includes package and repository inspection, transaction previews and package holds; the cross-source per-app policy engine remains in development.</p><a class="btn-outline" href="https://github.com/irahax/Aqua">Aqua repository</a></article>
    <article><h2>%Shell</h2><p>A Quickshell desktop layer with a Hyprland configuration. It is under development and is not yet a verified Percent desktop package.</p><a class="btn-outline" href="https://github.com/irahax/percent-shell">Shell repository</a></article>
    <article><h2>PUR</h2><p>Recipe metadata and validation are present. Published recipes, sandboxed build workers and signed binary publication are not available yet.</p><a class="btn-outline" href="https://github.com/irahax/Percent-User-Repo">PUR repository</a></article>
  </div>
</section>
<section>
  {t('h2','Contributing','Contributing')}
  <p>Start with the implementation roadmap and the repository documentation. Use GitHub issues for reproducible bugs, proposed changes and missing documentation. For PUR, read the recipe format and security model before proposing a package recipe.</p>
  <div class="row"><a class="btn" href="https://github.com/irahax/percent-linux/issues">Report an issue</a><a class="btn-outline" href="https://github.com/irahax/Percent-User-Repo/blob/main/CONTRIBUTING.md">PUR contribution guide</a></div>
</section>
""")


# ---------- security
page('security.html','Security | Percent Linux',f"""
<section class="top">
  {t('h1','Security','Security')}
  {lead('Percent follows a trust-first design. The current bootstrap is deliberately smaller than the full security model planned for a bootable release.','Percent follows a trust-first design. The current bootstrap is deliberately smaller than the full security model planned for a bootable release.')}
  <div class="security-grid">
    <article><span class="status-label" data-i18n="ENABLED IN THE BASE">ENABLED IN THE BASE</span>{t('h2','APT repository signatures','APT repository signatures')}<p data-i18n="APT signature verification is not disabled. Debian archive metadata and package authentication remain part of the trusted base system.">APT signature verification is not disabled. Debian archive metadata and package authentication remain part of the trusted base system.</p></article>
    <article><span class="status-label" data-i18n="RECORDED BY THE BUILDER">RECORDED BY THE BUILDER</span>{t('h2','Build provenance','Build provenance')}<p data-i18n="The rootfs build records source and manifest hashes, a package lock, checksums and an SPDX 2.3 package inventory.">The rootfs build records source and manifest hashes, a package lock, checksums and an SPDX 2.3 package inventory.</p></article>
    <article><span class="status-label status-pending" data-i18n="VALIDATION REQUIRED">VALIDATION REQUIRED</span>{t('h2','Kernel integrity','Kernel integrity')}<p data-i18n="The Percent kernel is not yet the installed default. Debian's kernel remains the fallback until package inspection, initramfs checks and boot tests pass.">The Percent kernel is not yet the installed default. Debian's kernel remains the fallback until package inspection, initramfs checks and boot tests pass.</p></article>
    <article><span class="status-label status-pending" data-i18n="NOT AVAILABLE YET">NOT AVAILABLE YET</span>{t('h2','Release signatures','Release signatures')}<p data-i18n="No official bootable ISO or signed install image has been published. The verification page will list checksums and signature details when release artifacts exist.">No official bootable ISO or signed install image has been published. The verification page will list checksums and signature details when release artifacts exist.</p></article>
  </div>
</section>
<section>
  {t('h2','PUR trust boundary','PUR trust boundary')}
  <p class="lead" data-i18n="PUR recipes are build instructions, not trusted binary packages. Its validator checks metadata and paths; it does not execute community build scripts.">PUR recipes are build instructions, not trusted binary packages. Its validator checks metadata and paths; it does not execute community build scripts.</p>
  <div class="feature-list">
    <p data-i18n="Source archives must use HTTPS and a pinned SHA-256 checksum.">Source archives must use HTTPS and a pinned SHA-256 checksum.</p>
    <p data-i18n="Recipe scripts are untrusted code and must only run in a disposable, restricted build environment.">Recipe scripts are untrusted code and must only run in a disposable, restricted build environment.</p>
    <p data-i18n="A recipe does not become an installable package until a reviewed build and signed binary publication process exists.">A recipe does not become an installable package until a reviewed build and signed binary publication process exists.</p>
    <p data-i18n="Never disable APT signature checks or run unreviewed package recipes as root.">Never disable APT signature checks or run unreviewed package recipes as root.</p>
  </div>
  <a class="btn-outline" href="https://github.com/irahax/Percent-User-Repo">Read the PUR security model</a>
</section>
""")

# ---------- frequently asked questions
page('faq.html','FAQ | Percent Linux',f"""
<section class="top">
  {t('h1','Frequently asked questions','Frequently asked questions')}
  {lead('Astraea 0.1 is an early root-filesystem milestone. These answers distinguish what exists today from the longer-term design.','Astraea 0.1 is an early root-filesystem milestone. These answers distinguish what exists today from the longer-term design.')}
  <div class="faq-list">
    <details><summary data-i18n="Can I download and install Percent now?">Can I download and install Percent now?</summary><p data-i18n="There is no bootable ISO, USB image or ready installer yet. You can build the Debian-based root filesystem from a Debian 13 or compatible host.">There is no bootable ISO, USB image or ready installer yet. You can build the Debian-based root filesystem from a Debian 13 or compatible host.</p></details>
    <details><summary data-i18n="Which kernel does Astraea use?">Which kernel does Astraea use?</summary><p data-i18n="The bootstrap currently installs Debian's kernel as a known-good fallback. The Percent kernel must pass package inspection, initramfs and BIOS/UEFI boot tests before it replaces that fallback.">The bootstrap currently installs Debian's kernel as a known-good fallback. The Percent kernel must pass package inspection, initramfs and BIOS/UEFI boot tests before it replaces that fallback.</p></details>
    <details><summary data-i18n="Does Aqua already choose any version of every application?">Does Aqua already choose any version of every application?</summary><p data-i18n="Not yet. Aqua currently provides an APT/dpkg frontend with package and repository inspection, transaction previews and package holds. Cross-source per-application version policies are still in development.">Not yet. Aqua currently provides an APT/dpkg frontend with package and repository inspection, transaction previews and package holds. Cross-source per-application version policies are still in development.</p></details>
    <details><summary data-i18n="Can I install packages from PUR?">Can I install packages from PUR?</summary><p data-i18n="PUR has a recipe metadata format, schema and validator, but no published package recipes, sandboxed build workers or signed binary publication endpoint yet.">PUR has a recipe metadata format, schema and validator, but no published package recipes, sandboxed build workers or signed binary publication endpoint yet.</p></details>
    <details><summary data-i18n="Is %Shell ready as the default desktop?">Is %Shell ready as the default desktop?</summary><p data-i18n="%Shell is under development. The repository has a Quickshell UI and a Hyprland configuration, but it is not yet a verified Debian package or a ready-to-ship Percent session.">%Shell is under development. The repository has a Quickshell UI and a Hyprland configuration, but it is not yet a verified Debian package or a ready-to-ship Percent session.</p></details>
    <details><summary data-i18n="Are system snapshots and rollback available?">Are system snapshots and rollback available?</summary><p data-i18n="They are design goals, not features shipped by Astraea 0.1. Btrfs is the preferred initial snapshot backend, but transactional updates, bootable generations and rollback still need implementation and testing.">They are design goals, not features shipped by Astraea 0.1. Btrfs is the preferred initial snapshot backend, but transactional updates, bootable generations and rollback still need implementation and testing.</p></details>
  </div>
</section>
""")

# ---------- support
page('support.html','Support the work | Percent Linux',f"""
<section class="support-hero top">
  <div class="support-hero-copy">
    <p class="support-eyebrow">PERCENT / OPEN-SOURCE DEVELOPMENT</p>
    {t('h1','Support the work.','Support the work.')}
    {lead('Help build a more deliberate Linux experience. Percent is developed in public, one piece at a time.','Help build a more deliberate Linux experience. Percent is developed in public, one piece at a time.')}
    <div class="support-status" role="status">
      <span class="support-status-index">STATUS / 01</span>
      <div>
        {t('h2','Financial support is not open yet.','Financial support is not open yet.')}
        <p data-i18n="We are preparing a transparent way to support the project. No payment provider, donation link or bank details are active on this page.">We are preparing a transparent way to support the project. No payment provider, donation link or bank details are active on this page.</p>
      </div>
      <span class="support-status-label">IN PREPARATION</span>
    </div>
  </div>
  <div class="support-index" aria-hidden="true"><span>01</span><span>BUILD IN PUBLIC</span><span>EST. / ASTRAEA</span></div>
</section>
<section class="support-section">
  <div class="support-heading">
    <p class="support-eyebrow">WHAT SUPPORT ENABLES / 01</p>
    {t('h2','Help move the foundations forward.','Help move the foundations forward.')}
    <p class="support-muted">Support would help sustain the work across the projects that make up Percent.</p>
  </div>
  <div class="support-grid">
    <article class="support-card"><span class="support-number">01 / SYSTEM</span><h3>Percent Linux</h3><p>Debian-based system engineering, release tooling, hardware testing and a reliable foundation for Astraea.</p><a href="https://github.com/irahax/percent-linux" class="support-link">Explore the source <span aria-hidden="true">↗</span></a></article>
    <article class="support-card"><span class="support-number">02 / PACKAGES</span><h3>Aqua</h3><p>Package management workflows, source policies and safer, more understandable software operations.</p><a href="https://github.com/irahax/Aqua" class="support-link">Explore the source <span aria-hidden="true">↗</span></a></article>
    <article class="support-card"><span class="support-number">03 / DESKTOP</span><h3>%Shell</h3><p>A coherent desktop layer, carefully considered interaction and a distinct Percent environment.</p><a href="https://github.com/irahax/percent-shell" class="support-link">Explore the source <span aria-hidden="true">↗</span></a></article>
    <article class="support-card"><span class="support-number">04 / ECOSYSTEM</span><h3>PUR</h3><p>Community package recipes, validation tooling and the review practices needed to build trust.</p><a href="https://github.com/irahax/Percent-User-Repo" class="support-link">Explore the source <span aria-hidden="true">↗</span></a></article>
  </div>
</section>
<section class="support-section support-transparency">
  <div>
    <p class="support-eyebrow">ACCOUNTABILITY / 02</p>
    {t('h2','Transparency before transactions.','Transparency before transactions.')}
  </div>
  <div class="support-transparency-copy">
    <p>Before financial support opens, this page will identify the receiving party, the payment provider, any applicable fees and the intended use of contributions. A payment option will only be added after its availability and terms have been checked.</p>
    <p class="support-warning">Do not send money to personal accounts or unofficial links claiming to represent Percent. There is no active donation destination at this time.</p>
  </div>
</section>
<section class="support-section support-contribute">
  <div class="support-heading">
    <p class="support-eyebrow">NO PAYMENT REQUIRED / 03</p>
    {t('h2','There are other ways to help.','There are other ways to help.')}
    <p class="support-muted">Useful contributions are not limited to money. You can help make the project better today.</p>
  </div>
  <div class="support-ways">
    <a href="develop.html"><span>01</span><strong>Contribute code and ideas</strong><span aria-hidden="true">↗</span></a>
    <a href="https://github.com/irahax/percent-linux/issues"><span>02</span><strong>Test builds and report issues</strong><span aria-hidden="true">↗</span></a>
    <a href="https://github.com/irahax/percent-linux/tree/main/docs"><span>03</span><strong>Improve documentation</strong><span aria-hidden="true">↗</span></a>
  </div>
</section>
""")
