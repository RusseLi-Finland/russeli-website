# RusseLi — Stage 9: Meistä hero text hierarchy fix

## Muutokset
- Korjattu vain Meistä-sivun yläosan tekstihierarkia.
- Pääotsikko on nyt **Meistä**.
- Sen alla on korostettu alaotsikko **RusseLi – liikuntaa, yhteisöllisyyttä ja uusia mahdollisuuksia.**
- Otsikon ja alaotsikon typografiaa säädettiin vastaamaan hyväksyttyä vertailukuvaa.
- Oranssi koristeviiva ja oikean puolen kuva säilyvät.
- Mobiilin otsikkokoot päivitettiin.

## Ei muutettu
- Etusivua tai muita alasivuja.
- Meistä-sivun muita sisältölohkoja, kuvia tai niiden järjestystä.
- Yhteisiä navigaatio- ja alatunnistekomponentteja.

## Paikallinen tarkistus
Avaa projektikansio `russeli-astro` ja suorita:

```bash
npm install
npm run build
npm run dev
```

Avaa `http://localhost:4321/pages/meista.html`.

Tarkista:
1. Otsikko `Meistä` on suurin tekstielementti vasemmalla.
2. Alaotsikko alkaa tekstillä `RusseLi –`.
3. Koristeviiva näkyy alaotsikon alla.
4. Kuva ja muut sivun osiot ovat ennallaan.
5. FI/EN-kielenvaihto ja mobiilinäkymä toimivat.

Tämä arkisto sisältää koko projektin lähdekoodin. Se ei sisällä `node_modules`-kansiota. Tuotantoon vientiä ei ole tehty.
