# Učebnica

Česká webová aplikace pro čtení studijních knih, vlastní kvízy, testy a dril. Otevři knihu nebo vlož učební text, poznámky či hotové otázky a sestav si vlastní kvíz.

- **Z podkladů** aplikace sestaví až 15 doplňovacích otázek a otázek na pojmy. Když najde vhodné možnosti ve stejném okruhu, nabídne výběr z odpovědí. Text se zpracovává přímo v prohlížeči.
- **Hotové otázky** můžeš vložit nebo nahrát jako TXT, CSV či JSON. Podporují i více správných odpovědí a volný text.
- **Návrh** umožňuje přepsat otázky a odpovědi, přidat či odebrat možnosti a vyřadit celé otázky.
- **Test a dril** používají libovolnou uloženou sadu. Výsledek testu uvidíš po odevzdání. Dril dává zpětnou vazbu průběžně a umí zopakovat chyby.

## Spuštění

Otevři [`dist/index.html`](dist/index.html) v prohlížeči nebo spusť z kořene repozitáře místní HTTP server.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Pak otevři [localhost:8000](http://localhost:8000). Aplikace používá statické HTML, CSS a JavaScript bez sestavování. Při použití místního serveru nebo hostované verze se sady, pokrok a rozpracovaný test ukládají v prohlížeči pro danou adresu.

## Příklady vstupu

Pro vytvoření kvízu z podkladů fungují věty, odrážky a dvojice pojem a definice. Nadpisy v Markdownu určí okruhy.

```text
# Sluneční soustava
Merkur: planeta, která obíhá nejblíže Slunci.
Země oběhne Slunce za přibližně 365 dní.
```

Připravené otázky lze vložit třeba takto.

```text
Která planeta je nejblíže Slunci? | Merkur | Venuše | Mars
Jaká je značka pro kyslík? | O

Které hodnoty jsou prvočísla?
+ 2
- 4
+ 7
- 9
```

Za prvním svislítkem je správná odpověď. Pokud je odpověď jen jedna, aplikace zobrazí textové pole. V bloku možností označ správné pomocí `+` a chybné pomocí `-`. Více správných možností se hodnotí jako celek. V aplikaci najdeš i příklady CSV a JSON.

## Připravené zkušební sady

- **OFL a VFL** – písemná zkouška radiotelefonisty. Simulace vybírá 20 otázek z předpisů, 40 z provozu a 20 z elektrotechniky a radiotechniky. Limit je 60 minut a 90 % v každém okruhu.
- **VMP** – motorová plavidla M/M20, plachetnice S/S20 a pobřežní plavba v oblasti C. Každá část má vlastní otázky a trénink s časovým a bodovým limitem.
- **Autoškola** – elektronický věstník a ověřený výběr z cvičných eTestů pro A, B, B+E, C, C+E, D a D+E. Testy jednotlivých skupin používají 25 otázek, 30 minut a oficiální bodové hodnoty.
- **Spotřebitelské úvěry a pojištění** – samostatné banky ČNB, včetně vícevýběru, případových studií a dostupných odůvodnění.
- **AWS Solutions Architect – Associate (SAA-C03)** – 100 cvičných otázek s možnostmi odpovědí v angličtině, včetně vícevýběru.

Zdroj je uvedený u každé připravené sady i v její bance otázek. Obrazové podklady autoškoly a VMP se načítají z webů vydavatelů. V bance je najdeš přes filtr **Jen otázky s obrázky nebo videi**.

## Knihy

V hlavní nabídce otevři **Knihy**. Vizuální atlas létání obsahuje 58 výukových lekcí teorie PPL(A), slovníček a přílohu s oficiálními zdroji. Každá lekce má vlastní odkaz. Čtečka si v tomto prohlížeči pamatuje naposledy otevřenou lekci a lekce, které označíš jako přečtené. Z knihovny můžeš spustit test nebo dril se 45 autorskými otázkami k atlasu.

**Na vodě** je obrazová příručka s 36 lekcemi a autorskými otázkami pro rekreační plavbu, plachtění a pobřežní oblast C. Kapitoly obsahují modelové situace a odkazy na ustanovení předpisů, podklady SPS a praktické zdroje. Přehled příručky odkazuje i na oficiální zkušební sady M/M20, S/S20 a C.

**Dům v řezu** přibližuje stavbu rodinného domu na 29 lekcích a interaktivních modelech. Otočné 3D řezy ukazují, kudy vedou síly, vzduch či rozvody a jak se skládá stěna. Hlavní modely mají popsané alternativní výkresy pro prohlížeče bez WebGL 2. Součástí je průběh deseti etap stavby, model návazností a pracovní plán ke stažení v PDF. Ve všech knihách lze listovat šipkami, přejít na libovolnou stranu nebo použít obsah. Označování přečtených lekcí je volitelné.

## Zdroje a licence

Kód aplikace je pod [licencí MIT](LICENSE). Podrobnosti k otázkám, ilustraci a písmům jsou v souboru [NOTICE.md](NOTICE.md).
