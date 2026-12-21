SELPO // POSTER STUDIO
======================

HOTOVÝ EDITOR PRO LS-MUSIC.CZ
V balíčku je jedna samostatná HTML stránka. Grafická šablona, vektorová písmena,
znaky, výpočet rozložení, textura a exporty jsou vložené přímo do ní.
Funguje bez API, databáze, npm, CDN nebo placených služeb. Vše probíhá
v prohlížeči a zadané údaje se nikam neodesílají.

NASAZENÍ NA GITHUB PAGES / LS-MUSIC.CZ
1. Rozbal ZIP.
2. Vlož složku selpo/plakaty/ tak, aby soubor index.html ležel v kořeni
   publikovaného webu na cestě selpo/plakaty/index.html. Nepřepisuj existující
   selpo/index.html. Pokud GitHub Pages publikuje např. z docs/, vlož složku
   do docs/; pokud z kořene, vlož ji do kořene.
3. Proveď commit a počkej, až GitHub Pages aktualizuje web.
4. Otevři https://ls-music.cz/selpo/plakaty/
5. Do interního menu Selpo můžeš vložit odkaz:
   <a href="/selpo/plakaty/">Editor plakátů</a>

Pokud chceš jinou URL, stačí nahrát index.html do jiné složky.
Editor lze otevřít také přímo v prohlížeči z lokálního souboru.
Použij aktuální Safari, Chrome, Edge nebo Firefox.
Pozor: GitHub Pages je statický hosting. Samotná skrytá URL ani noindex
nejsou přihlášení. Pro skutečně neveřejný přístup je nutné editor vložit
do již zabezpečeného rozhraní nebo zavést odpovídající řízení přístupu.
Samotný soubor neobsahuje klíče, hesla ani interní databázová data.
Ukázkové údaje jsou pouze předvyplněné hodnoty.

JAK VYTVÁŘET PLAKÁTY
- Změň téma, místo, datum, vstupné, DJ a Instagram.
- Vyber barvu nebo vlastní odstín, případně zapni rohový proužek a uprav text.
- Vyber velikost tisku: A4, A3, A2 nebo 30 × 40 cm (původní poměr 3:4).
  U A-formátů se upraví svislé rozestupy; tvar písma se nedeformuje.
- Náhled zobrazuje ořez. Zaškrtnutím 3mm spadu přidáš přesah na všech stranách.
- Tiskové PDF je doporučený soubor pro předání tiskárně.
- Pokud se automatické stažení nespustí, klikni na odkaz vytvořeného souboru
  pod tlačítky. Na iPhonu se může PDF otevřít v systémovém náhledu; ulož ho
  do Souborů.

TECHNICKÉ PARAMETRY TISKU
PDF: jednostránkové PDF 1.4, všechny texty jsou v křivkách, logo,
     dekorace, barevné plochy a ikona Instagramu jsou vektorové.
     Textura papíru je rastrová, 5120 × 7242 px, vložená jako JPEG se
     sRGB ICC. I na A2 s 3mm spadem přesahuje 300 ppi.
     PDF má MediaBox, TrimBox a BleedBox dle zvoleného formátu.
     Neutrální barvy jsou v odstínech šedé, ostatní barvy v ICC sRGB.
     Toto PDF není certifikovaný PDF/X soubor ani CMYK převod na konkrétní
     tiskový profil. Pokud tiskárna požaduje PDF/X-1a, PDF/X-4, vlastní
     CMYK profil, specifický spad či ořezové značky, sděl její požadavky.
     Barevnost na papíře závisí na tiskovém procesu.
PNG: bezeztrátový PNG v RGB, sRGB, rozměry odpovídají 300 DPI a soubor
     obsahuje metadata 300 DPI. Pro velké PNG je potřeba aktuální
     prohlížeč s CompressionStream. Na mobilu může být export pomalejší.
SVG: vektorová předloha s vloženou texturou, fyzické rozměry v mm.
     Tiskárně předávej spíše PDF, SVG je užitečné pro další úpravy.

PŘÍKLAD A3 SE 3mm SPADEM
Ořez: 297 × 420 mm, výstup: 303 × 426 mm, PNG: 3579 × 5031 px.
Bez spadu: 297 × 420 mm, PNG: 3508 × 4961 px.

OVĚŘENÍ
Byly vygenerovány a zkontrolovány rozměry PDF ve všech čtyřech formátech,
včetně spadu i bez něj. Závěrečný vzor byl vyrenderován a ověřen; PNG pro A3
se spadem má skutečné metadata 300 DPI. Byla otestována také změna
tématu, místa, data, vstupného, barvy a vypnutí proužku při exportu.
Exportní jádro a logika editoru byly testovány lokálně. Nasazení na
ls-music.cz a průchod v konkrétním prohlížeči na iPhonu zatím nebyly
provedeny.

PŘÍPADNÉ BUDOUCÍ NAPOJENÍ
HTML má jednoznačná ID polí sp-theme-input, sp-town-input,
sp-venue-input, sp-date-input, sp-p1-input, sp-p2-input,
sp-dj-input, sp-ig-input, sp-accent-input, sp-promo-input
a sp-promo-enabled. Pro napojení Supabase naplň hodnoty a vyvolej
událost input, u přepínače change. Exporty zůstávají na straně klienta.

Písmena v hlavních nápisech jsou autorské vektorové obrysy z grafické
předlohy Selpo a jejich doplněné varianty; některé znaky využívají obrysy
Open Sans, Inter a Montserrat. Licence těchto fontů jsou ve složce licence.
