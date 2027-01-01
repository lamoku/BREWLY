# BREWLY — Udhëzues për projektin dhe mbrojtjen

## 1. Çka është BREWLY?

BREWLY është një website demonstrues për një kafene. Përdor HTML për strukturën, CSS për pamjen, Bootstrap për grid dhe komponentët, dhe JavaScript për ndërveprimet.

Të dhënat ruhen në localStorage të shfletuesit. Projekti nuk ka server ose databazë të përbashkët. Porositë dhe rezervimet janë demonstrime lokale.

## 2. Ku gjendet kodi?

| Fajlli | Përgjegjësia |
|---|---|
| css/style.css | Pamja, hapësirat, kartelat, formularët dhe responsive |
| css/buttons.css | Ngjyrat e butonave dhe lidhjeve sipas klasave |
| js/main.js | Produktet, ruajtja lokale, numri i shportës dhe kontakti |
| js/menu.js | Filtrimi i menusë |
| js/order.js | Detajet e produktit, shporta dhe porosia demo |
| js/reservation.js | Formulari i rezervimeve |
| js/admin.js | Statistikat e panelit dhe pikët Rewards |
| images/ | Fotografitë lokale |
| videos/ | Videoja e galerisë |

## 3. Dhjetë faqet

- index.html — Ballina me prezantimin, produktet dhe lidhjet për menu e rezervim.
- menu.html — Kartelat dhe filtrat All, Coffee, Cold drinks, Desserts.
- product.html — Detajet, çmimi dhe sasia. Parametri në adresë zgjedh produktin.
- order.html — Shporta, totali, largimi dhe konfirmimi i porosisë demo.
- reservation.html — Formulari me emër, email, datë, orë dhe numër mysafirësh.
- rewards.html — Pikët nga porositë demo.
- about.html — Përshkrimi dhe filozofia e kafenesë.
- gallery.html — Galeria me Carousel dhe video.
- contact.html — Formulari i kontaktit ruan mesazhin lokalisht.
- admin.html — Numri i porosive, vlera totale, rezervimet dhe tabelat.

## 4. Si ta ndryshosh një buton?

1. Hape HTML-në e faqes.
2. Gjej klasën e butonit, p.sh. im-home-menu-button.
3. Hape css/buttons.css dhe kërko të njëjtën klasë.
4. Ndrysho vlerën HEX dhe rifresko faqen.

```css
#brewly .im-home-menu-button {
    --im-button-bg: #d3ae78;
    --im-button-text: #1d1412;
    --im-button-hover: #e8c995;
}
```

Për butonat me vijë përdoret --im-button-border. Për madhësinë dhe hapësirën e përbashkët shiko .im-button dhe .im-outline në style.css.

Klasat im- janë klasat tona. Klasat si btn, row dhe col-lg-6 vijnë nga Bootstrap. Një element mund të ketë disa klasa.

## 5. Si funksionon JavaScript?

### main.js

Brewly.products përmban emrat, çmimet, fotot dhe përshkrimet. Nëse ndryshon çmimin këtu, përditëso edhe tekstin e kartelave në HTML.

read lexon listat nga localStorage. save i ruan si tekst JSON. money formaton çmimin me dy shifra. updateCart numëron njësitë dhe përditëson Cart.

DOMContentLoaded pret që HTML të jetë lexuar. Kontakti ruan fushat në listën messages dhe e zbraz formularin.

### menu.js

Butoni ka data-filter dhe kartela ka data-category. JavaScript i krahason dhe përdor d-none të Bootstrap për të fshehur kartelat e tjera. Klasa active tregon filtrin e zgjedhur.

### order.js

Adresa product.html?id=latte i tregon faqes cilin produkt të shfaqë. Add to cart lexon sasinë dhe e ruan në shportë. Nëse produkti ekziston, sasia i shtohet.

renderCart krijon rreshtat, shumëzon çmimin me sasinë dhe shfaq totalin. Remove largon rreshtin. Confirm demo order ruan porosinë dhe zbraz shportën.

Sasia zgjidhet në faqen e produktit. Aktualisht shporta nuk ka butona plus dhe minus për ndryshim të drejtpërdrejtë.

### reservation.js

Data minimale caktohet në ditën e sotme. HTML kontrollon fushat required dhe formatet. FormData lexon vlerat sipas atributit name. Rezervimi ruhet në listën reservations.

### admin.js

Lexon orders dhe reservations. reduce mbledh vlerat e porosive. Dashboard shfaq numërimet dhe tabelat. Rewards llogarit 10 pikë për euro dhe i rrumbullakon poshtë.

fillRows krijon tr dhe td për tabelat. Paneli shfaq vetëm të dhënat e këtij shfletuesi.

## 6. Pyetje të mundshme gjatë mbrojtjes

**Ku e ndryshoj ngjyrën?** Gjej klasën në HTML dhe rregullin përkatës në buttons.css.

**Ku e ndryshoj çmimin?** Te products në main.js dhe te teksti i kartelës në HTML.

**Si shtoj kategori?** Shto butonin me data-filter në menu.html dhe vendos të njëjtën vlerë në data-category të kartelës.

**Pse përdoret localStorage?** Për të ruajtur të dhënat demo ndërmjet faqeve në të njëjtin shfletues.

**Çka bën addEventListener?** Lidh një veprim me një ngjarje, si klikimi ose submit.

**Çka bën preventDefault?** Ndal sjelljen standarde të formularit që JavaScript të përpunojë të dhënat pa rifreskim.

**Si ndryshojnë pikët?** Te shprehja total * 10 në admin.js ndrysho shumëzuesin. Përditëso edhe tekstin në rewards.html.

**Si funksionon responsive?** Bootstrap përdor kolona sipas madhësisë së ekranit. CSS ka media queries për rregullime shtesë.

## 7. Si ta demonstrosh

Hap index.html përmes një serveri lokal. Bootstrap dhe fontet aktualisht ngarkohen nga interneti.

1. Hape Menu dhe provo filtrat.
2. Hape një produkt, zgjidh sasinë dhe shtoje në Cart.
3. Konfirmo porosinë demo.
4. Ruaj një rezervim.
5. Hape Admin për të parë porosinë dhe rezervimin.
6. Hape Rewards për pikët.
7. Provo formularin Contact dhe galerinë.

Përdor të njëjtin shfletues dhe të njëjtën adresë lokale gjatë demonstrimit që të dhënat të jenë të përbashkëta.
