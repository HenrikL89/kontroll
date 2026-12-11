# E102 Kontrollportal – V0.17

Publiser alle filene i rotmappen til GitHub Pages. Ingen npm eller byggesteg. Importer kravfil og IFC-filer lokalt i nettleseren; ikke legg prosjektdata i repositoryet.

## Revisjonskontroll
- Klikk fargeknappene for å kombinere kategorier. Endringer med modellkontekst er standard: uendrede objekter vises i lys grå, øvrige ikke-valgte objekter i mørkere grå. Velg Kun valgte endringer for å skjule konteksten. Før begge modeller er lastet inn, vises den tilgjengelige modellen i sin helhet. Antall per kategori kan overlappe. Prioritet i trådvisning: mulig nytt/slettet, geometri, plassering, egenskaper, felles metadata, uavklart, uendret. Valgt objekt vises hvitt.
- Oransje: forskjell i støttede geometriske punkter. Turkis: samsvarende punktgeometri med påvist forskyvning eller rotasjon. Lilla: objektspesifikke egenskaper. Blå: felles/revisjonsdata og tekniske egenskaper. Grønn/rød: mulige nye/slettede objekter. Gul: uavklart. Grå: ingen påvist endring/kontekst.
- Geometrikontroll: sammenligner alle unike punkter fra støttede fasettformer (opp til 100 000 per objekt), i lokal og global orientering, med toleranse 0,01 IFC-lengdeenhet. Ikke en komplett IFC-geometrimotor; endret fasettering, endrede lokale akser eller innbakt rotasjon kan gi utslag. Geometri som endres uten endring i punktmengde (f.eks. topologi) kan overses. For endret form rapporteres endret senter separat, uten å fastslå uavhengig flytting. Samme enhet og koordinatsystem forutsettes. Objektkobling uten stabile GlobalID-er er usikker. Trådvisning er fremdeles forenklet.
- Velg objekt i listen for før/etter-verdier, lokale dimensjoner, senterkoordinater og eventuell beregnet forskyvning/rotasjon. Lengdeverdier i IFC-lengdeenheter. CSV inneholder geometridetaljer og egenskapsendringer.
- Tidligere test av uendret geometrimotor (V0.8): 6 syntetiske geometriprøver bestått; 55 objektpar i de to faktiske skiltmodellene, 15 med endrede geometriske punkter og 13 med endret plassering. 41 med objektspesifikke egenskapsendringer (overlapper). 2 gamle/2 nye uavklarte og 1 mulig nytt. JavaScript-syntaks kontrollert. Nettlesertest blokkert av miljøets policy; ikke verifisert på GitHub Pages. Store kabelmodeller ikke ytelsestestet på nytt.

- V0.9: fem automatiserte visningsprøver med simulert Canvas bestått (isolering, kontekst, ingen valgte kategorier, aktiv uendret-kategori og én modell). Full nettlesertest blokkert av miljøet.

- V0.10: Uendret er en egen klikkbar kategori i lys nøytral grå (#b8b8b8). Øvrig kontekst vises i mørkere grå (#737373), nedtonet. Uendret er alltid synlig og markert aktiv i standard kontekstvisning, også ved bytte av fargefilter. Klikk på Uendret i kontekstvisning eller velg Kun valgte endringer for å isolere valgte kategorier. I isolert visning kan Uendret velges separat. Revisjonslisten filtreres som før. Betyr ingen påvist endring i utførte kontroller, ikke dokumentert identisk geometri. IFC-motor uendret.

## V0.11 – Musestyring inspirert av Trimble Connect
- Roter/Panorer styrer venstre museknapp. Hold musehjulet inne for rotasjon, høyre knapp eller Shift for panorering (høyreknapp er et eget portalvalg, ikke Trimble Connects Look Around).
- Rotasjon rundt trådlinjen nær musepekeren når den kan treffes; ellers beholdes tidligere rotasjonspunkt. Treffer beregnes i projeksjon, med begrenset sampling for store modeller. Ikke full 3D-flateplukking.
- Korrigert vertikal retning, roligere rotasjon og valgfri invertering av begge akser. Zoom mot musepekeren. Felles kamera for begge revisjoner.
- IFC-kontrollmotor og fargefiltre er uendret.

Test V0.11: fem simulerte navigasjonsprøver og syntakskontroll bestått. Nettleserens policy blokkerte lokal URL (ERR_BLOCKED_BY_ADMINISTRATOR), derfor ingen full visuell test.

## V0.12 – Egenskaper for valgt objekt
- Velg objekt i revisjonslisten. Egen seksjon med alle innleste IFC-egenskaper (unntatt NVDB), gruppert etter egenskapsgruppe, med søk og åpne/lukke grupper.
- Mulig nytt/slettet og ensidige uavklarte objekter viser kun tilgjengelig revisjon; sammenkoblede objekter viser begge revisjoner. Påviste endringer markeres i før/etter-kolonnene. Tomme/manglende/ikke støttede verdier skilles.
- Omfatter egenskaper som dagens IFC-leser støtter, ikke alle mulige IFC-relasjoner eller mengdesett. Geometrikontroll, objektmatching og egenskapskrav uendret.

Test V0.12: faktiske skiltmodeller: mulig nytt objekt #185897, 41 egenskaper uten NVDB. Kontroll av ensidig visning, sammenkoblede objekter med endringsmarkering, tomme verdier, 0/false og NVDB bestått. JavaScript-syntaks kontrollert. Lokal nettlesertest blokkert (ERR_BLOCKED_BY_ADMINISTRATOR).

## V0.13 – IFC-flater i 3D
- Standard: Flater. Velg Trådmodell i geometrimenyen hvis ønskelig. Flater bygges fra faktiske IFCFACE/IFCPOLYLOOP-fasetter, ikke fra ytterbokser. Enkel belysning, dybdetest og revisjonsfarger; uendrede objekter er fortsatt grå. Felles kamera, fullskjerm, sveip og filtre beholdt. Ikke IFC-materialfarger.
- Støtter enkle plane polygonflater, også konkave. Objekter med hull, hulrom, ikke-støttede geometriuttrykk eller overskredet trekantbudsjett får trådfallback dersom tilgjengelig. Maks 1,2 millioner trekanter per modell, 150 000 per objekt. Antall med flater, kun tråd og uten visbar geometri rapporteres ved innlasting. Trådfallback kan ligge over flater. Geometrikontrollen og objektmatching er ikke endret.
- WebGL brukes der tilgjengelig. Hvis utilgjengelig, brukes programvarevisning med omtrentlig dybdesortering for inntil 100 000 synlige trekanter per vindu, ellers trådmodell. Ingen eksterne biblioteker, ingen npm. Rotasjonspunkt treffes fortsatt med trådlinjer, ikke flateplukking.
- Test: 57/57 gamle og 58/58 nye skiltobjekter med flater (52 248 / 51 972 trekanter); 55 sammenkoblede, 15 endret geometri, 13 endret plassering. Konkav og ikke-plan polygon testet. Programvarevisning testet i Chromium med syntetisk dybde/farge/filter. WebGL utilgjengelig i testmiljøet; full nettsidetest blokkert av nettleserpolicy. Store kabelmodeller ikke testet i denne versjonen. 

## V0.14 – Klikkbare objekter og egenskapspanel
- Klikk på en synlig flate eller trådlinje i 3D (Roter aktiv), for å velge objektet. Dra med musen for rotasjon, uten å velge objekt. Høyre knapp/Shift for panorering som før. Klikk i tomrom eller Fjern valg for å nullstille.
- Valgt objekt og eventuelt sammenkoblet objekt i den andre revisjonen vises hvitt. Egenskapspanel på høyre side, også i fullskjerm. Kan skjules med Egenskapspanel-knappen; nytt objektvalg åpner panelet. Samme panel benyttes fra revisjonslisten og egenskapskontrollen.
- Panelet viser alle støttede egenskaper uten NVDB, GlobalID, IFC-type, før/etter-verdier og påviste geometriske endringer. Virker også med én modell. Sveip velger revisjon ut fra hvilken side av skillelinjen klikket skjer på.
- Treff beregnes fra synlige, projiserte IFC-trekanter med dybde og fra trådlinjer i tråd-/fallback-modus. Trådlinjer som tegnes over flater prioriteres ved nært treff. Programvarevisning kan ha omtrentlig dybdesortering. Bare støttet og synlig geometri kan velges. Store modeller ikke ytelsestestet.
- Test: 7 syntetiske treffprøver bestått, inkludert dybde, tråd, tomrom og sveip. Faktiske skiltmodeller: 55 sammenkoblede par, valgt mulig nytt objekt #185897 (Skiltplate) med 41 egenskaper. IFC-kontrollmotor og matching uendret. JavaScript-syntaks og HTML-ID-er kontrollert. Full nettlesertest blokkert (ERR_BLOCKED_BY_ADMINISTRATOR).

## V0.15 – Se i modell fra fagkontroll
Bruk Se i modell ved en egenskapsrad, Se alle i modell under antall avviksobjekter, eller Se i modell ved en objektrad. Ny revisjon åpnes i en egen avviksmodus, uavhengig av revisjonsfiltre. Påviste avvik er røde, resten grå. Velg Vis kun valgte objekter for isolering. Klikk objekter for egenskaper og avviksdetaljer. Tilbake til kontrollresultat bevarer resultatet. Krever støttet 3D-geometri. Betingede vurderinger inngår ikke i avviksmarkeringen.


## V0.16 – Flater med åpninger i belysningsmodeller
- IFCFACE med indre polygonløkker trianguleres ved plan dekomponering. Åpninger beholdes. Ved ombyttet ytre/indre løkke godtas største løkke som ytre bare dersom den omslutter de andre. Areal kontrolleres før flate godtas.
- Trekantbudsjett økt til 3 millioner per modell (150 000 per objekt uendret). Store modeller krever mer grafikkminne. WebGL er nødvendig for full flatevisning av modeller med mer enn 100 000 synlige trekanter; programvarefallback er uendret.
- Test DSS_fm_belysning.ifc: 215/215 objekter med flategeometri mot 40/215 i V0.15; 1 825 204 trekanter. Samme tre avvik i grunnkravene. Test av hull og ombyttet løkkemerking bestått. Skiltmodellene: 57/57 og 58/58 objekter med flater; objektdata og revisjonssammenligning uendret.
- Full nettleser-/GPU-test ikke gjennomført. Ikke en komplett IFC-geometrimotor; øvrige ikke-støttede geometriuttrykk kan fortsatt gi trådfallback.

## V0.17 – Fast musestyring
- Venstre knapp + dra: roter. Kort venstreklikk: velg objekt.
- Hold musehjulet inne + dra: panorer. Rull musehjulet: zoom mot pekeren. Høyre knapp eller Shift + venstre knapp er fortsatt alternativer for panorering.
- Fjernet verktøybryterne Roter/Panorer, slik at venstre knapp ikke blir stående i feil modus. Blokkerer nettleserens automatiske rulling på midtknapp i 3D-vinduet.
- Felles kamera og øvrige funksjoner beholdt. Ingen endring i IFC-motoren.


## V0.18
- Snudd vertikal rotasjon ved venstre museknapp + dra, slik at opp/ned føles riktig.
- Samme musestyring brukes også i 3D-visningen som åpnes fra egenskapsavvik / «Se i modell».
- Venstre museknapp + dra = roter
- Musehjul inne + dra = panorer
- Rull musehjulet = zoom
- Klikk uten dra = velg objekt

## V0.19
- Horisontal rotasjon er reversert sammenlignet med V0.18. Vertikal rotasjon fra V0.18 beholdes.
- Felles musehåndtering for revisjonsvisning og «Se i modell». Panorering, zoom og objektvalg er uendret.
- Oppdaterte versjonsparametere for nettleserens mellomlager.


## V0.20
- Prosjekt og Prosjektnavn behandles som samme egenskapskrav i 0_Generell.
- Verdi E18VK kontrolleres fortsatt; manglende, tomme eller ugyldige verdier gir avvik.
- Samme alias brukes ved visning av kontrollert verdi per objekt. Andre kontrollregler og revisjonssammenligning er uendret.
