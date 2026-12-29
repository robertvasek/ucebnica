# Zdroje zkušebních sad

- **OFL a VFL.** Zkušební otázky a správné odpovědi ČTÚ, obě banky ve verzi 09/2025. Chybné možnosti jsou doplněné pro trénink. Počet otázek a časový limit simulací vycházejí ze zkušebního řádu ČTÚ. [OFL](https://ctu.gov.cz/sites/default/files/obsah/2025_09_OFL_otazky.pdf) · [VFL](https://ctu.gov.cz/sites/default/files/obsah/2025_09_VFL_otazky.pdf) · [Zkušební řád](https://ctu.gov.cz/sites/default/files/obsah/zkusebni-rad-komisi-03-2023.pdf)
- **Vůdce malého plavidla.** Otázky, odpovědi, obrazové podklady a parametry testů Státní plavební správy pro M/M20, S/S20 a oblast C. [SPS – soubory otázek a zkoušky](https://sps.gov.cz/dok-os/zkousky)
- **Autoškola.** Úplný seznam online věstníku žadatelů o řidičské oprávnění, ověřený vůči PDF z 08. 10. 2026. Sady A, B, B+E, C, C+E, D a D+E používají otázky doložené v osmi oficiálních cvičných testech dané skupiny. [Elektronický věstník](https://etesty.md.gov.cz/ro/Bulletin) · [Cvičné testy podle skupiny](https://etesty.md.gov.cz/ro/PrintPaperTests)
- **Distribuce spotřebitelských úvěrů.** Zdroj: ČNB, soubor `SPOT_OTAZKY_ZSU_20250220130500.xml` a číselník ČNB. [ČNB – zkušební podklady](https://www.cnb.cz/cs/dohled-financni-trh/vykon-dohledu/povolovaci-a-schvalovaci-rizeni/povolovaci-a-schvalovaci-rizeni-podle-zakona-o-spotrebitelskem-uveru/zkousky-dle-zakona-c.-257-2016-sb.-o-spotrebitelskem-uveru/) · [IS SPOT](https://apl.cnb.cz/spt/r/spot/spot/home)
- **Distribuce pojištění a zajištění.** Zdroj: ČNB, soubor `SPOT_OTAZKY_ZDPZ_20260820103200.xml` a číselníky ČNB. [ČNB – zkušební podklady](https://www.cnb.cz/cs/dohled-financni-trh/vykon-dohledu/povolovaci-a-schvalovaci-rizeni/povolovaci-a-schvalovaci-rizeni-pojistovaci-zprostredkovatele/Zkousky-dle-zakona-c.-170_2018-Sb.-o-distribuci-pojisteni-a-zajisteni/) · [IS SPOT](https://apl.cnb.cz/spt/r/spot/spot/home)

- **AWS Solutions Architect – Associate (SAA-C03).** Anglické znění otázek, možnosti a klíč správných odpovědí pocházejí z dodaného studijního PDF.

Licence MIT v tomto repozitáři se vztahuje na vlastní kód, dokumentaci a doplněné cvičné možnosti. Zdroje převzatých otázek, odpovědí a médií jsou uvedené výše.

## Vizuální atlas létání

- Text, příklady, technické kresby a 45 cvičných otázek tvoří studijní materiál k atlasu. Lekce odkazují na původní dokumenty ŘLP ČR, EASA, ÚCL, LAA ČR a další zdroje podle tématu.
- Obrazové ilustrace v `dist/books/art/` vznikly v ImageGen. Ukázkový letový profil používá smyšlená data.

## Na vodě

- Text, příklady, výukové kresby a 36 cvičných otázek jsou vlastní studijní materiály. Právní a odborné podklady jsou uvedené u příslušných lekcí. Příručka odkazuje na původní dokumenty SPS, e-Sbírky, IMO, IALA a dalších institucí podle tématu.
- Obrazové ilustrace v `dist/books/water/` vznikly v ImageGen. Ukázkové rozměry, trasy a manévry v knize jsou modelové.

## Dům v řezu

- Text, příklady, výukové modely, otázky a pracovní plán jsou vlastní studijní materiály. Zdroje k českým pravidlům i stavební fyzice jsou uvedené u jednotlivých lekcí.
- Obrazové ilustrace v `dist/books/house/` vznikly v ImageGen. Půdorysy, řezy a časové příklady jsou výukové modely bez stavebního měřítka.

- 3D prohlížeč používá Three.js 0.182.0 a jeho OrbitControls pod licencí MIT. Distribuovaný balík, zdroj vstupního modulu a [text licence](dist/books/house/vendor/THREE-LICENSE.txt) jsou ve složce `dist/books/house/vendor/`. Model domu, materiály, animované trasy a výukové scény jsou vlastní součást aplikace.

## Ostatní podklady

- **Ilustrace katalogu.** Obrázky `dist/letiste.jpg` a `dist/covers/*.jpg` byly vytvořeny v ImageGen pro tuto aplikaci.
- **Písma.** DM Sans a Manrope se načítají z [Google Fonts](https://fonts.google.com/). Pokud jsou nedostupná, aplikace používá systémové písmo.
