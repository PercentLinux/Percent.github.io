const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const svgNS='http://www.w3.org/2000/svg';
const icon=name=>{const s=document.createElementNS(svgNS,'svg');s.setAttribute('class','icon');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');const p=document.createElementNS(svgNS,'path');p.setAttribute('d',({check:'M5 12.5 9.5 17 19 7',circle:'M12 4.5a7.5 7.5 0 1 0 0 15a7.5 7.5 0 1 0 0-15',x:'M6 6l12 12M18 6 6 18'})[name]);s.append(p);return s};
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const translations={
de:{
"Copy":"Kopieren",
"Copied":"Kopiert",
"Selected":"Ausgewählt",
"done":"erledigt",
"not yet":"noch nicht",
"Type help to start.":"Gib help ein, um zu beginnen.",
"No screenshots have been published yet. The showroom will open when the first complete desktop capture is ready.":"Es wurden noch keine Screenshots veröffentlicht. Die Galerie öffnet, sobald die erste vollständige Desktop-Aufnahme bereitsteht.",
"Copy":"Kopieren",
"Copied":"Kopiert",
"Selected":"Ausgewählt",
"done":"erledigt",
"not yet":"noch nicht",
"Type help to start.":"Gib help ein, um zu beginnen.",
"No screenshots have been published yet. The showroom will open when the first complete desktop capture is ready.":"Es wurden noch keine Screenshots veröffentlicht. Die Galerie öffnet, sobald die erste vollständige Desktop-Aufnahme bereitsteht.",
"Showroom":"Einblicke","Apps":"Apps","Versions":"Versionen","More":"Mehr",
"A Debian based distribution that stays in your hands. Patience is a virtue, and this one is still being built.":"Eine Debian-basierte Distribution, bei der du die Kontrolle behältst. Geduld ist eine Tugend – und dieses System ist noch im Aufbau.",
"Get Percent":"Percent beziehen","Look inside":"Einblick erhalten","Touch a tile. Click to shuffle.":"Berühre ein Feld. Klicke, um die Kacheln neu anzuordnen.",
"Trixie underneath, for AMD64.":"Im Kern Debian Trixie für AMD64.","One desktop look, starting on Hyprland.":"Ein einheitliches Desktop-Erlebnis auf Basis von Hyprland.","Each app gets its own version policy.":"Jede App erhält eine eigene Versionsrichtlinie.","Your call":"Du entscheidest","Updates you read and approve first.":"Updates werden zuerst angezeigt und erst nach deiner Zustimmung installiert.",
"There is no download yet. Today you can build the root filesystem yourself.":"Es gibt noch keinen Download. Das Root-Dateisystem kannst du derzeit selbst erstellen.",
"Debian 13 base with Percent identity, built on your machine":"Debian-13-Basis mit Percent-Kennung, lokal erstellt","A bootable USB image":"Ein bootfähiges USB-Abbild","Not yet":"Noch nicht","A terminal installer written in Go":"Ein in Go geschriebener Terminal-Installer","On Debian 13 or a compatible host":"Auf Debian 13 oder einem kompatiblen System","You get a root filesystem in build/rootfs, not an ISO.":"Das Ergebnis ist ein Root-Dateisystem unter build/rootfs, kein ISO-Abbild.",
"Still in the works":"Noch in Arbeit","0.1 is the first bootstrap milestone. Tap a square to read each baseline task.":"0.1 ist der erste Bootstrap-Meilenstein. Wähle ein Feld, um die jeweilige Basisaufgabe zu lesen.","of baseline tasks done":"der Basisaufgaben erledigt","Go back in time":"Zu einer früheren Version zurückkehren","Each update should make a new generation you can return to. Try the idea here. It is a design goal and is not built yet.":"Jedes Update soll eine neue Generation erzeugen, zu der du zurückkehren kannst. Hier lässt sich das Konzept ausprobieren. Es ist noch nicht implementiert.",
"Update":"Aktualisieren","Break it":"Fehler simulieren","Roll back":"Zurücksetzen","Percent":"Percent","Build":"Build","Source":"Quellcode","Documentation":"Dokumentation","PUR recipes":"PUR-Rezepte","Build a rootfs":"Root-Dateisystem erstellen","Talk":"Kontakt","Report a problem":"Problem melden","Percent 2026, MIT":"Percent 2026, MIT",
"No screenshots have been published yet. The showroom will open when the first complete desktop capture is ready.":"Es wurden noch keine Screenshots veröffentlicht. Die Galerie öffnet, sobald die erste vollständige Desktop-Aufnahme bereitsteht.","No screenshots yet":"Noch keine Screenshots","Official screenshots will appear here after they are released.":"Veröffentlichte Screenshots erscheinen an dieser Stelle.",
"The pieces that make Percent its own, and how far along each one is. Tap an image to reveal it in black and white.":"Die Komponenten, die Percent ausmachen, und ihr Entwicklungsstand. Tippe auf ein Bild, um es in Schwarz-Weiß einzublenden.",
"Bar, island, launcher and widgets. In development, not yet packaged for Debian.":"Leiste, Island, Starter und Widgets. In Entwicklung, noch nicht als Debian-Paket verfügbar.","Open":"Öffnen","Preview changes before APT runs them, and hold packages. Per-app version policies come next.":"Änderungen vor der APT-Ausführung prüfen und Pakete zurückhalten. Individuelle Versionsrichtlinien folgen als Nächstes.","The Percent User Repository: community package recipes.":"Das Percent User Repository: Paketrezepte aus der Community.","A terminal installer for Percent. Planned, not ready.":"Ein Terminal-Installer für Percent. Geplant, noch nicht verfügbar.","Pick a policy for each app. This is the target design, and the terminal is a web demo.":"Wähle für jede App eine Richtlinie. Dies ist das Zielkonzept; das Terminal ist eine Web-Demo.",
"The first reproducible bootstrap: a minimal Debian root filesystem with Percent identity and build tooling.":"Der erste reproduzierbare Bootstrap: ein minimales Debian-Root-Dateisystem mit Percent-Kennung und Build-Werkzeugen.","What the numbers mean":"Bedeutung der Versionsnummern","Major. A big platform or compatibility change.":"Major: eine grundlegende Plattform- oder Kompatibilitätsänderung.","Minor. New features you will notice.":"Minor: neue Funktionen.","Patch. Fixes only.":"Patch: ausschließlich Fehlerbehebungen.","The letters":"Die Kennzeichnungen","A release also carries a channel and a type. Tap one of each.":"Jede Veröffentlichung hat einen Kanal und einen Typ. Wähle jeweils einen aus.",
"Unstable":"Instabil","early, less tested":"früh, weniger getestet","Testing":"Testversion","a candidate being validated":"ein Kandidat in der Prüfung","Stable":"Stabil","validated":"geprüft","New":"Neu","substantial changes":"größere Änderungen","LTS":"LTS","long maintenance":"langfristige Pflege","Mini":"Mini","a small set of changes":"ein begrenzter Umfang an Änderungen","Best":"Best","a curated set of features":"eine zusammengestellte Funktionsauswahl","Popular":"Beliebt","commonly requested choices":"häufig gewünschte Auswahl"
},
es:{
"Copy":"Copiar",
"Copied":"Copiado",
"Selected":"Seleccionado",
"done":"hecho",
"not yet":"pendiente",
"Type help to start.":"Escribe help para comenzar.",
"No screenshots have been published yet. The showroom will open when the first complete desktop capture is ready.":"Todavía no se han publicado capturas. La galería se abrirá cuando esté lista la primera captura completa del escritorio.",
"Copy":"Copiar",
"Copied":"Copiado",
"Selected":"Seleccionado",
"done":"hecho",
"not yet":"pendiente",
"Type help to start.":"Escribe help para comenzar.",
"No screenshots have been published yet. The showroom will open when the first complete desktop capture is ready.":"Todavía no se han publicado capturas. La galería se abrirá cuando esté lista la primera captura completa del escritorio.",
"Showroom":"Galería","Apps":"Aplicaciones","Versions":"Versiones","More":"Más",
"A Debian based distribution that stays in your hands. Patience is a virtue, and this one is still being built.":"Una distribución basada en Debian que te da el control. La paciencia es una virtud y este proyecto aún está en desarrollo.",
"Get Percent":"Obtener Percent","Look inside":"Explorar","Touch a tile. Click to shuffle.":"Toca una pieza. Haz clic para mezclarlas.",
"Trixie underneath, for AMD64.":"Basado en Trixie para AMD64.","One desktop look, starting on Hyprland.":"Una experiencia de escritorio unificada, basada en Hyprland.","Each app gets its own version policy.":"Cada aplicación tiene su propia política de versiones.","Your call":"Tú decides","Updates you read and approve first.":"Revisa y aprueba las actualizaciones antes de aplicarlas.",
"There is no download yet. Today you can build the root filesystem yourself.":"Aún no hay una descarga disponible. Por ahora puedes construir el sistema de archivos raíz.",
"Debian 13 base with Percent identity, built on your machine":"Base Debian 13 con identidad Percent, compilada en tu equipo","A bootable USB image":"Una imagen USB arrancable","Not yet":"Aún no","A terminal installer written in Go":"Un instalador de terminal escrito en Go","On Debian 13 or a compatible host":"En Debian 13 o un sistema compatible","You get a root filesystem in build/rootfs, not an ISO.":"Obtendrás un sistema de archivos raíz en build/rootfs, no una imagen ISO.",
"Still in the works":"En desarrollo","0.1 is the first bootstrap milestone. Tap a square to read each baseline task.":"0.1 es el primer hito de arranque. Toca una casilla para consultar cada tarea básica.","of baseline tasks done":"de las tareas básicas completadas","Go back in time":"Volver a una versión anterior","Each update should make a new generation you can return to. Try the idea here. It is a design goal and is not built yet.":"Cada actualización debería crear una generación a la que puedas volver. Prueba aquí el concepto. Es un objetivo de diseño, todavía no está implementado.",
"Update":"Actualizar","Break it":"Simular fallo","Roll back":"Revertir","Percent":"Percent","Build":"Desarrollo","Source":"Código fuente","Documentation":"Documentación","PUR recipes":"Recetas PUR","Build a rootfs":"Crear un rootfs","Talk":"Contacto","Report a problem":"Informar de un problema","Percent 2026, MIT":"Percent 2026, MIT",
"No screenshots have been published yet. The showroom will open when the first complete desktop capture is ready.":"Todavía no se han publicado capturas. La galería se abrirá cuando esté lista la primera captura completa del escritorio.","No screenshots yet":"Aún no hay capturas","Official screenshots will appear here after they are released.":"Las capturas oficiales aparecerán aquí cuando se publiquen.",
"The pieces that make Percent its own, and how far along each one is. Tap an image to reveal it in black and white.":"Los componentes que hacen único a Percent y su estado de desarrollo. Toca una imagen para verla en blanco y negro.",
"Bar, island, launcher and widgets. In development, not yet packaged for Debian.":"Barra, island, lanzador y widgets. En desarrollo; todavía no está empaquetado para Debian.","Open":"Abrir","Preview changes before APT runs them, and hold packages. Per-app version policies come next.":"Revisa los cambios antes de ejecutar APT y mantén paquetes. Las políticas de versiones por aplicación llegarán después.","The Percent User Repository: community package recipes.":"El repositorio de usuarios de Percent: recetas de paquetes de la comunidad.","A terminal installer for Percent. Planned, not ready.":"Un instalador de terminal para Percent. Está previsto, pero aún no está listo.","Pick a policy for each app. This is the target design, and the terminal is a web demo.":"Elige una política para cada aplicación. Este es el diseño previsto y la terminal es una demostración web.",
"The first reproducible bootstrap: a minimal Debian root filesystem with Percent identity and build tooling.":"El primer arranque reproducible: un sistema de archivos raíz mínimo de Debian con identidad Percent y herramientas de compilación.","What the numbers mean":"Qué significan los números","Major. A big platform or compatibility change.":"Major: un cambio importante de plataforma o compatibilidad.","Minor. New features you will notice.":"Minor: nuevas funciones.","Patch. Fixes only.":"Patch: solo correcciones.","The letters":"Las letras","A release also carries a channel and a type. Tap one of each.":"Cada versión tiene un canal y un tipo. Elige uno de cada uno.",
"Unstable":"Inestable","early, less tested":"temprano, menos probado","Testing":"Pruebas","a candidate being validated":"una versión candidata en validación","Stable":"Estable","validated":"validado","New":"Nuevo","substantial changes":"cambios importantes","LTS":"LTS","long maintenance":"mantenimiento prolongado","Mini":"Mini","a small set of changes":"un conjunto limitado de cambios","Best":"Best","a selection of curated features":"una selección de funciones","Popular":"Popular","commonly requested choices":"opciones solicitadas con frecuencia"
},
fr:{
"Copy":"Copier",
"Copied":"Copié",
"Selected":"Sélectionné",
"done":"terminé",
"not yet":"pas encore",
"Type help to start.":"Saisissez help pour commencer.",
"No screenshots have been published yet. The showroom will open when the first complete desktop capture is ready.":"Aucune capture d'écran n'a encore été publiée. La galerie ouvrira lorsque la première capture complète du bureau sera prête.",
"Copy":"Copier",
"Copied":"Copié",
"Selected":"Sélectionné",
"done":"terminé",
"not yet":"pas encore",
"Type help to start.":"Saisissez help pour commencer.",
"No screenshots have been published yet. The showroom will open when the first complete desktop capture is ready.":"Aucune capture d'écran n'a encore été publiée. La galerie ouvrira lorsque la première capture complète du bureau sera prête.",
"Showroom":"Galerie","Apps":"Applications","Versions":"Versions","More":"Plus",
"A Debian based distribution that stays in your hands. Patience is a virtue, and this one is still being built.":"Une distribution basée sur Debian qui vous laisse le contrôle. La patience est une vertu, et ce système est encore en développement.",
"Get Percent":"Obtenir Percent","Look inside":"Découvrir","Touch a tile. Click to shuffle.":"Touchez une tuile. Cliquez pour les mélanger.",
"Trixie underneath, for AMD64.":"Basé sur Trixie pour AMD64.","One desktop look, starting on Hyprland.":"Une expérience de bureau cohérente, basée sur Hyprland.","Each app gets its own version policy.":"Chaque application dispose de sa propre politique de version.","Your call":"À vous de choisir","Updates you read and approve first.":"Les mises à jour sont présentées avant votre validation.",
"There is no download yet. Today you can build the root filesystem yourself.":"Aucun téléchargement n'est encore disponible. Vous pouvez actuellement construire le système de fichiers racine vous-même.",
"Debian 13 base with Percent identity, built on your machine":"Base Debian 13 avec identité Percent, construite sur votre machine","A bootable USB image":"Une image USB amorçable","Not yet":"Pas encore","A terminal installer written in Go":"Un installateur en terminal écrit en Go","On Debian 13 or a compatible host":"Sous Debian 13 ou un système compatible","You get a root filesystem in build/rootfs, not an ISO.":"Le résultat est un système de fichiers racine dans build/rootfs, pas une image ISO.",
"Still in the works":"En cours","0.1 is the first bootstrap milestone. Tap a square to read each baseline task.":"La version 0.1 est la première étape d'amorçage. Touchez une case pour consulter la tâche correspondante.","of baseline tasks done":"des tâches de base terminées","Go back in time":"Revenir à une version précédente","Each update should make a new generation you can return to. Try the idea here. It is a design goal and is not built yet.":"Chaque mise à jour devrait créer une génération à laquelle vous pouvez revenir. Essayez le concept ici. Il s'agit d'un objectif de conception qui n'est pas encore implémenté.",
"Update":"Mettre à jour","Break it":"Simuler une panne","Roll back":"Revenir en arrière","Percent":"Percent","Build":"Construction","Source":"Code source","Documentation":"Documentation","PUR recipes":"Recettes PUR","Build a rootfs":"Construire un rootfs","Talk":"Contact","Report a problem":"Signaler un problème","Percent 2026, MIT":"Percent 2026, MIT",
"No screenshots have been published yet. The showroom will open when the first complete desktop capture is ready.":"Aucune capture d'écran n'a encore été publiée. La galerie ouvrira lorsque la première capture complète du bureau sera prête.","No screenshots yet":"Aucune capture pour le moment","Official screenshots will appear here after they are released.":"Les captures officielles apparaîtront ici après leur publication.",
"The pieces that make Percent its own, and how far along each one is. Tap an image to reveal it in black and white.":"Les composants qui définissent Percent et leur état d'avancement. Touchez une image pour l'afficher en noir et blanc.",
"Bar, island, launcher and widgets. In development, not yet packaged for Debian.":"Barre, island, lanceur et widgets. En développement, pas encore empaquetés pour Debian.","Open":"Ouvrir","Preview changes before APT runs them, and hold packages. Per-app version policies come next.":"Prévisualisez les changements avant l'exécution d'APT et bloquez des paquets. Les politiques de version par application viendront ensuite.","The Percent User Repository: community package recipes.":"Le dépôt communautaire de Percent : des recettes de paquets.","A terminal installer for Percent. Planned, not ready.":"Un installateur en terminal pour Percent. Prévu, mais pas encore disponible.","Pick a policy for each app. This is the target design, and the terminal is a web demo.":"Choisissez une politique pour chaque application. Il s'agit de la conception visée ; le terminal est une démonstration web.",
"The first reproducible bootstrap: a minimal Debian root filesystem with Percent identity and build tooling.":"Le premier amorçage reproductible : un système de fichiers racine Debian minimal avec l'identité Percent et les outils de compilation.","What the numbers mean":"Signification des chiffres","Major. A big platform or compatibility change.":"Major : changement important de plateforme ou de compatibilité.","Minor. New features you will notice.":"Minor : nouvelles fonctionnalités.","Patch. Fixes only.":"Patch : corrections uniquement.","The letters":"Les lettres","A release also carries a channel and a type. Tap one of each.":"Chaque version possède un canal et un type. Choisissez-en un de chaque.",
"Unstable":"Instable","early, less tested":"précoce, moins testé","Testing":"Test","a candidate being validated":"une version candidate en validation","Stable":"Stable","validated":"validé","New":"Nouveau","substantial changes":"changements importants","LTS":"LTS","long maintenance":"maintenance à long terme","Mini":"Mini","a small set of changes":"un ensemble limité de changements","Best":"Best","a curated set of features":"une sélection de fonctionnalités","Popular":"Populaire","commonly requested choices":"choix fréquemment demandés"
},
"pt-BR":{
"Copy":"Copiar",
"Copied":"Copiado",
"Selected":"Selecionado",
"done":"concluído",
"not yet":"ainda não",
"Type help to start.":"Digite help para começar.",
"No screenshots have been published yet. The showroom will open when the first complete desktop capture is ready.":"Nenhuma captura de tela foi publicada ainda. A galeria será aberta quando a primeira captura completa do desktop estiver pronta.",
"Copy":"Copiar",
"Copied":"Copiado",
"Selected":"Selecionado",
"done":"concluído",
"not yet":"ainda não",
"Type help to start.":"Digite help para começar.",
"No screenshots have been published yet. The showroom will open when the first complete desktop capture is ready.":"Nenhuma captura de tela foi publicada ainda. A galeria será aberta quando a primeira captura completa do desktop estiver pronta.",
"Showroom":"Galeria","Apps":"Aplicativos","Versions":"Versões","More":"Mais",
"A Debian based distribution that stays in your hands. Patience is a virtue, and this one is still being built.":"Uma distribuição baseada no Debian que deixa o controle nas suas mãos. A paciência é uma virtude, e este sistema ainda está em desenvolvimento.",
"Get Percent":"Obter Percent","Look inside":"Conheça por dentro","Touch a tile. Click to shuffle.":"Toque em um bloco. Clique para embaralhar.",
"Trixie underneath, for AMD64.":"Baseado no Trixie para AMD64.","One desktop look, starting on Hyprland.":"Uma experiência de desktop unificada, começando pelo Hyprland.","Each app gets its own version policy.":"Cada aplicativo tem sua própria política de versões.","Your call":"Você decide","Updates you read and approve first.":"As atualizações são apresentadas para você revisar e aprovar.",
"There is no download yet. Today you can build the root filesystem yourself.":"Ainda não há download disponível. Por enquanto, você pode construir o sistema de arquivos raiz.",
"Debian 13 base with Percent identity, built on your machine":"Base Debian 13 com identidade Percent, construída na sua máquina","A bootable USB image":"Uma imagem USB inicializável","Not yet":"Ainda não","A terminal installer written in Go":"Um instalador de terminal escrito em Go","On Debian 13 or a compatible host":"No Debian 13 ou em um sistema compatível","You get a root filesystem in build/rootfs, not an ISO.":"O resultado é um sistema de arquivos raiz em build/rootfs, não uma ISO.",
"Still in the works":"Em desenvolvimento","0.1 is the first bootstrap milestone. Tap a square to read each baseline task.":"A versão 0.1 é o primeiro marco de inicialização. Toque em um quadrado para ler cada tarefa básica.","of baseline tasks done":"das tarefas básicas concluídas","Go back in time":"Voltar para uma geração anterior","Each update should make a new generation you can return to. Try the idea here. It is a design goal and is not built yet.":"Cada atualização deve criar uma nova geração para a qual você possa voltar. Experimente o conceito aqui. É uma meta de design ainda não implementada.",
"Update":"Atualizar","Break it":"Simular falha","Roll back":"Reverter","Percent":"Percent","Build":"Construção","Source":"Código-fonte","Documentation":"Documentação","PUR recipes":"Receitas PUR","Build a rootfs":"Criar um rootfs","Talk":"Contato","Report a problem":"Relatar um problema","Percent 2026, MIT":"Percent 2026, MIT",
"No screenshots have been published yet. The showroom will open when the first complete desktop capture is ready.":"Nenhuma captura de tela foi publicada ainda. A galeria será aberta quando a primeira captura completa do desktop estiver pronta.","No screenshots yet":"Nenhuma captura ainda","Official screenshots will appear here after they are released.":"As capturas oficiais aparecerão aqui após a publicação.",
"The pieces that make Percent its own, and how far along each one is. Tap an image to reveal it in black and white.":"Os componentes que tornam o Percent único e o andamento de cada um. Toque em uma imagem para vê-la em preto e branco.",
"Bar, island, launcher and widgets. In development, not yet packaged for Debian.":"Barra, island, lançador e widgets. Em desenvolvimento, ainda não empacotado para Debian.","Open":"Abrir","Preview changes before APT runs them, and hold packages. Per-app version policies come next.":"Confira as alterações antes de executar o APT e mantenha pacotes retidos. Políticas de versão por aplicativo virão depois.","The Percent User Repository: community package recipes.":"O repositório de usuários do Percent: receitas de pacotes da comunidade.","A terminal installer for Percent. Planned, not ready.":"Um instalador de terminal para Percent. Planejado, ainda não disponível.","Pick a policy for each app. This is the target design, and the terminal is a web demo.":"Escolha uma política para cada aplicativo. Este é o design pretendido e o terminal é uma demonstração web.",
"The first reproducible bootstrap: a minimal Debian root filesystem with Percent identity and build tooling.":"O primeiro bootstrap reproduzível: um sistema de arquivos raiz mínimo do Debian com identidade Percent e ferramentas de compilação.","What the numbers mean":"O que significam os números","Major. A big platform or compatibility change.":"Major: uma grande mudança de plataforma ou compatibilidade.","Minor. New features you will notice.":"Minor: novos recursos.","Patch. Fixes only.":"Patch: apenas correções.","The letters":"As letras","A release also carries a channel and a type. Tap one of each.":"Cada lançamento também tem um canal e um tipo. Escolha um de cada.",
"Unstable":"Instável","early, less tested":"inicial, menos testado","Testing":"Em testes","a candidate being validated":"uma versão candidata em validação","Stable":"Estável","validated":"validado","New":"Novo","substantial changes":"mudanças importantes","LTS":"LTS","long maintenance":"manutenção de longo prazo","Mini":"Mini","a small set of changes":"um conjunto limitado de mudanças","Best":"Best","a curated set of features":"uma seleção de recursos","Popular":"Popular","commonly requested choices":"opções frequentemente solicitadas"
}
};
let locale=store.get('lang')||'en';
if(!['en','de','es','fr','pt-BR'].includes(locale))locale='en';
const tr=(en)=>translations[locale]?.[en]||en;
const redraw=[];
const texts=$('[data-i18n]').map(e=>[e,e.dataset.i18n]);
function setLang(v){
  locale=['en','de','es','fr','pt-BR'].includes(v)?v:'en';
  document.documentElement.lang=locale;document.documentElement.dir='ltr';
  store.set('lang',locale);
  texts.forEach(([e,en])=>{e.textContent=locale==='en'?en:tr(en)});
  const picker=$('#language');if(picker)picker.value=locale;
  redraw.forEach(f=>f());
}
$('#language')?.addEventListener('change',e=>setLang(e.target.value));

/* home: copy, generations */
if($('#copy'))$('#copy').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText($('#snip').textContent);b.textContent=tr('Copied')}catch{getSelection().selectAllChildren($('#snip'));b.textContent=tr('Selected')}setTimeout(()=>b.textContent=tr('Copy'),2000)};
if($('#copy'))redraw.push(()=>$('#copy').textContent=tr('Copy'));
if($('#gens')){
  let gens=[{n:1},{n:2},{n:3}],at=2,msg='Generation 3 is running.';
  const show=()=>{$('#gens').replaceChildren(...gens.map((g,i)=>{const b=el('button','gen'+(i===at?' on':'')+(g.bad?' bad':''));
    b.append(el('b',null,g.n),el('span',null,g.bad?'broken':i===at?'active':'known good'));
    b.onclick=()=>{at=i;msg=g.bad?`Generation ${g.n} is broken. Roll back.`:`Booted generation ${g.n}.`;show()};return b}));$('#gmsg').textContent=tr(msg)};
  $('#upd').onclick=()=>{if(gens[at].bad)msg='Roll back before updating.';else{const n=gens.at(-1).n+1;gens.push({n});if(gens.length>4)gens.shift();at=gens.length-1;msg=`Generation ${n} is running.`}show()};
  $('#brk').onclick=()=>{gens[at].bad=true;msg=`Generation ${gens[at].n} is broken. Your files are untouched.`;show()};
  $('#back').onclick=()=>{const i=gens.findLastIndex((g,j)=>!g.bad&&j<at);if(i<0)msg='No older healthy generation.';else{at=i;msg=`Rolled back to generation ${gens[i].n}.`}show()};
  redraw.push(show);show();
}

/* baseline tasks from docs/IMPLEMENTATION-ROADMAP.md */
const tasks=[['Debian 13 rootfs bootstrap script',1],['Separate Debian and Percent package manifests',1],['Release metadata for Astraea 0.1',1],['Shell syntax and manifest validation',1],['Release identity cross-check',1],['Locale and resolver setup',1],['Kernel script rejects missing config options',1],['Kernel checksums and provenance',1],['Rootfs validation script',1],['Kernel build script and CI workflow',1],['Architecture documents',1],['Reproducible rootfs build on CI',0],['Verified kernel package build',0],['Boot tests on VMs and hardware',0]];
const goal=Math.round(tasks.filter(x=>x[1]).length/tasks.length*100);
if($('#pct'))new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();let v=calm?goal:0;(function up(){$('#pct').textContent=v+'%';if(v++<goal)setTimeout(up,16)})()}).observe($('#pct'));
if($('#cells'))tasks.forEach(([n,d])=>{const b=el('button',d?'done':'');b.append(icon(d?'check':'circle'));b.setAttribute('aria-label',n);b.onclick=()=>$('#task').textContent=n+': '+(d?tr('done'):tr('not yet'));$('#cells').append(b)});

/* versions: release letters */
if($('#chan')){
  const C={U:['Unstable','early, less tested'],T:['Testing','a candidate being validated'],S:['Stable','validated']};
  const T={N:['New','substantial changes'],L:['LTS','long maintenance'],M:['Mini','a small set of changes'],B:['Best','a curated set of features'],P:['Popular','commonly requested choices']};
  let c='U',k='N';
  const show=()=>{for(const [id,map,cur,set] of [['#chan',C,c,v=>c=v],['#type',T,k,v=>k=v]])
      $(id).replaceChildren(...Object.keys(map).map(x=>{const b=el('button',null,`${x} ${map[x][0]}`);b.setAttribute('aria-pressed',x===cur);b.onclick=()=>{set(x);show()};return b}));
    $('#label').textContent=`1.0.0 ${c} ${k}`;$('#meaning').textContent=`${tr(C[c][0])}: ${tr(C[c][1])}. ${tr(T[k][0])}: ${tr(T[k][1])}.`};
  redraw.push(show);show();
}

/* apps: Aqua */
if($('#policies')){
  const pol={browser:'latest',editor:'pin:1.4',tool:'track:stable'},opts=['latest','track:stable','pin:1.4'],out=$('#out');
  const say=s=>{out.append(s+'\n');out.scrollTop=out.scrollHeight};
  const show=()=>$('#policies').replaceChildren(...Object.keys(pol).map(a=>{const r=el('div','policy');r.dir='ltr';r.append(el('b',null,a));
    for(const p of opts){const b=el('button',null,p);b.setAttribute('aria-pressed',pol[a]===p);b.onclick=()=>{pol[a]=p;show();say(`# ${a} -> ${p}`)};r.append(b)}return r}));
  const cmds={help:()=>'help  list  release  motto  clear\n(web demo, not the real Aqua CLI)',list:()=>Object.entries(pol).map(([a,p])=>a.padEnd(10)+p).join('\n'),release:()=>'Percent Linux 0.1 Astraea\nbase: Debian 13 Trixie (amd64)',motto:()=>'Patience is a virtue.'};
  $('#term').onsubmit=e=>{e.preventDefault();const v=$('#in').value.trim();$('#in').value='';if(!v)return;if(v==='clear'){out.textContent='';return}say('$ '+v);say(Object.hasOwn(cmds,v)?cmds[v]():'unknown command, type help')};
  say('Type help to start.');show();
}

/* showroom: viewer and desktop simulation */
if($('#view')){
  const thumbs=$$('#strip button');let i=0;
  const show=()=>{const b=thumbs[i];$('#view').dataset.src=b.dataset.img;$('#view').setAttribute('aria-label',b.dataset.en);window.dither($('#view'));
    $('#cap').textContent=tr(b.dataset.en);thumbs.forEach(t=>t.setAttribute('aria-current',t===b));$('#strip').scrollTo({left:b.offsetLeft-$('#strip').clientWidth/2+b.clientWidth/2,behavior:'smooth'})};
  const go=n=>{i=(n+thumbs.length)%thumbs.length;show()};
  thumbs.forEach((b,n)=>b.onclick=()=>go(n));$('#prev').onclick=()=>go(i-1);$('#next').onclick=()=>go(i+1);
  addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(i-1);if(e.key==='ArrowRight')go(i+1)});
  redraw.push(show);show();

  const apps={Terminal:'percent@astraea ~\n$ cat /etc/percent-release\nAstraea 0.1\n$ echo "patience is a virtue"\npatience is a virtue',Maia:'Home\n  Documents/\n  Pictures/\n  Projects/percent-linux/',btop:'cpu0 ▮▮▮▯▯▯▯▯ 31%\ncpu1 ▮▮▯▯▯▯▯▯ 22%\ncpu2 ▮▮▮▮▮▯▯▯ 60%\ncpu3 ▮▯▯▯▯▯▯▯  9%',Zen:'percent linux\n\nPatience is a virtue.'};
  let cur=0,focus=0,ws=[['Terminal','btop','Maia'],['Zen'],[],[]];const desk=$('#desk');
  const draw=()=>{
    $('#ws').replaceChildren(...ws.map((_,n)=>{const b=el('button',n===cur?'on':'');b.setAttribute('aria-label','Workspace '+(n+1));b.onclick=()=>{cur=n;focus=0;draw()};return b}));
    desk.replaceChildren(...ws[cur].map((n,j)=>{const w=el('article','win'+(j===focus?' on':'')),h=el('header'),x=el('button','icon-button');x.append(icon('x'));x.setAttribute('aria-label','Close '+n);
      x.onclick=()=>{ws[cur].splice(j,1);focus=0;draw()};h.append(el('span',null,n),x);w.append(h,el('div',null,apps[n]));
      w.style.left=20+j*40+'px';w.style.top=20+j*60+'px';w.onpointerdown=()=>{focus=j;$$('.win').forEach(o=>o.classList.toggle('on',o===w))};
      h.onpointerdown=e=>{if(e.target===x||!desk.classList.contains('floating'))return;const ox=e.clientX-w.offsetLeft,oy=e.clientY-w.offsetTop;h.setPointerCapture(e.pointerId);
        h.onpointermove=m=>{w.style.left=Math.max(0,Math.min(desk.clientWidth-w.offsetWidth,m.clientX-ox))+'px';w.style.top=Math.max(0,Math.min(desk.clientHeight-w.offsetHeight,m.clientY-oy))+'px'};
        h.onpointerup=h.onpointercancel=()=>h.onpointermove=null};
      return w}))};
  $('#apps').replaceChildren(...Object.keys(apps).map(n=>{const b=el('button',null,n);b.onclick=()=>{if(ws[cur].length<4){ws[cur].push(n);focus=ws[cur].length-1;draw()}$('#apps').hidden=true};return b}));
  $('#launch').onclick=()=>$('#apps').hidden^=1;$('#flt').onclick=()=>desk.classList.toggle('floating');
  const clock=()=>$('#clock').textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});clock();setInterval(clock,5000);draw();
}
setLang(locale);
