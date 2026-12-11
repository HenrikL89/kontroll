# E102 Fornebukrysset – Kontrollportal, pilot 0.4

Statisk videreutvikling av den opprinnelige HTML-siden. Blå/hvit profil, kjent enkel IFC-import, navn på virksomhetene og kreditering er beholdt; eksternt lastede logoer er erstattet av tekst. Ingen npm, Node.js, eksterne biblioteker eller byggesteg er nødvendig for publisering.

## Endringer i 0.4

- Kolonnen «Funnet verdi (OK)» viser faktiske IFC-verdier og antall OK-objekter per verdi. Inntil tre verdier i oversikten; klikk egenskapen for alle verdiene og paginerte objektdetaljer. Ett objekt kan inngå i flere verdigrupper hvis det har flere verdier.
- Standardfilteret «OK og påviste avvik» viser OK-rader og avvik, men skjuler rader med bare vurderingspunkter. «Kun helt OK» viser rader uten avvik eller vurderinger. Automatisk OK betyr ikke faglig godkjenning.
- Egen CSV-eksport av alle OK-verdier med objektantall. Tidligere CSV med avvik og vurderinger beholdes.
- Kontrollreglene er uendret fra 0.3. Ingen prosjektmodeller eller kravfil er inkludert i ZIP-pakken.

## Endringer i 0.3

- Egenskapsnavn normaliseres med mellomrom, understrek og store/små bokstaver; gruppe og verdier beholder egne regler. Gjelder kontroll og revisjonssammenligning.
- Standardfilteret viser kun påviste avvik; betingede kontroller er fortsatt tilgjengelige og telles separat per objekt og krav.
- Versjonerte modulreferanser gjør at ny kode lastes ved oppdatering.

## Publisering på GitHub Pages

1. Pakk ut ZIP-filen. Opprett helst en egen testmappe `pilot` i eksisterende repository `kontroll` slik at den gamle nettsiden beholdes. Alternativt opprett et eget testrepository.
2. I GitHub: Add file → Upload files. Last opp innholdet (index.html, style.css, app.js, engine.js, worker.js, README.md og .nojekyll om synlig) i samme mappe. Commit changes. Om du bruker en undermappe, kan du opprette den ved Add file → Create new file → `pilot/README.md`, deretter gå inn i pilot-mappen og laste opp filene der.
3. Hvis Pages allerede er aktivert fra main / root, trenger du ikke endre innstillingene. Ellers Settings → Pages → Deploy from a branch → main / root → Save.
4. Åpne https://henrikl89.github.io/kontroll/pilot/ hvis du publiserte i pilot-mappen. Hvis du erstattet rotfilene, bruk den gamle adressen. Om du bruker en annen branch eller mappe, følg adressen i Settings → Pages.

**Offentlig nettside:** GitHub Pages er normalt offentlig. Avklar tillatelse før du bruker faktiske prosjektdata eller publiserer prosjektets navn/krav. ZIP inneholder ingen IFC-filer, fullstendig kravdatabase, prosjektets sjekklister eller testresultater. Nettappen sender ikke IFC eller JSON til server, har ingen eksterne nettverksavhengigheter og lagrer ikke modeller etter sideoppdatering. Ikke last opp prosjektets IFC eller krav-JSON til GitHub. Importer dem i nettsiden på PC-en. Bruk kun med godkjenning fra prosjektets IT/informasjonssikkerhet.

## Bruk

- Under Kravgrunnlag: importer den separate JSON-filen `e102-egenskapskrav.json`. Velg/bekreft riktig kravark. Uten JSON er bare de 11 grunnkravene aktive. Den gamle regelen om ThSel kan legges inn i feltet Godkjent av, men er ikke automatisk brukt på alle fag.
- Fagkontroll: last ny IFC-modell. PNS og fag tolkes fra navnet; kombinert PNS vises i filinfo. Kontroller fagkobling og trykk Kjør egenskapskontroll. Resultatene er gruppert etter egenskap. Klikk egenskap for å se objektene, og objekt-ID for å zoome i 3D (hvis støttet). Eksporter avvik gir alle avvik og vurderinger. Eksporter OK-verdier gir alle verdier med antall OK-objekter per verdi, ikke én rad per objekt.
- Revisjoner: last forrige IFC. Ny modell hentes fra fagkontrollen. Dra i et vindu for å rotere begge, rull for zoom, Shift+dra for pan. Grønn = ny ID / endret utstrekning, lys grønn = endrede egenskaper, rød = utgått ID. Klikk Tilpass visning for oversikt. CSV inneholder alle ID-rader.
- Sjekkliste: foreløpige manuelle kontrollpunkter, ikke den offisielle sjekklisten. Eksporter CSV før du bytter modell eller lukker siden.

## Avgrensninger

IFC STEP-leseren er en egen pilotparser, ikke en komplett IFC-standardimplementasjon. Den leser typiske linjeorienterte IFC-STEP-eksporter, egenskapssett og relasjoner til forekomster og typer. Den finner kjente fysiske IFC-klasser eller objekter med produktrepresentasjon; den kan utelate andre klasser. Ikke bruk som eneste grunnlag for leveransegodkjenning. Støtter vanlige single-, list- og enumerated properties; andre typer markeres for vurdering. Generelle obligatoriske egenskaper kontrolleres per objekt. Fagspesifikke obligatoriske krav kontrolleres der gruppen finnes, ellers vurdering (kan gjøres strengere i Kravgrunnlag). Betingede krav vurderes manuelt, NVDB ignoreres. Grunnregler for Prosjektnavn, Entreprise, PNS, Revisjonsdato og 8-sifret Objektkode V770, valgfri Godkjent av, er implementert; ikke alle verdiformater og konsistensregler fra Excel/gammel side er implementert. Ekstra egenskaper gir ikke avvik. Full IFC- eller IDS-validering er ikke implementert.

3D er en forenklet trådmodell med et utvalg kanter per objekt, ikke full flaterendering. Støtte for faceted BREP, skall, polygonløkker, lokale plasseringer og mapped items; andre geometrityper kan bli helt eller delvis utelatt. Omfanget vises under hvert vindu. Utstrekningskontroll er avgrenset til støttet geometri og sammenligner aksejusterte yttergrenser (toleranse 0,01 IFC-koordinatenheter; samme enheter og koordinatsystem forutsettes). Ikke en geometrisk likhetskontroll. Ny/utgått GlobalID er ikke bevis på nye/slettede fysiske objekter. Egenskapsendring kan også forekomme samtidig med endret utstrekning, se CSV. Fagmodellene bør være fra samme koordinatsystem og eksportmetode. Store modeller krever tilstrekkelig RAM; slå av 3D ved behov. Bruk pilotversjonen med egne testfiler før bruk i fagkontroll.

## Pilot 0.5 – revisjonskontroll

- Sammenligner først unike GlobalID-er, deretter unikt posisjonsnummer innen samme objekttype, deretter gjensidig nærmeste geometri innen samme objekttype (maks 0,5 IFC-lengdeenheter og tydelig avstand til alternativt treff). Usikre treff beholdes uavklart. Mulig nytt/slettet er kandidater, ikke konklusjoner.
- Geometri sammenlignes med utstrekning i felles koordinatsystem, toleranse 0,01 IFC-lengdeenheter. Ikke full sammenligning av flater, form eller topologi; samme enheter/koordinatsystem forutsettes. Surface-representasjon er lagt til.
- Standardvisning fremhever objektspesifikke endringer, øvrige objekter er grå. Velg geometri, egenskaper, felles metadata eller uavklarte treff, og eventuelt skjul øvrige objekter.
- Klikk på objekt i revisjonslisten for før/etter-verdier, begge GlobalID-er, koblingsmetode og zoom. Revisjonsmetadata og identiske endringer på alle sammenkoblede objekter vises separat; tekniske egenskaper utenfor nummererte prosjektgrupper er tilgjengelige i detaljvisning og CSV. NVDB er fortsatt utelatt. Desimalkomma/punkt normaliseres for kjente mål/koordinater; fargeverdier med skilletegn normaliseres.
- Alle filer behandles lokalt; ingen IFC-filer eller prosjektkrav medfølger i ZIP.
- Testet i Node på de to skiltmodellene: 57 og 58 objekter, 55 sammenkoblede par, 28 med endret utstrekning, 14 ytterligere med objektspesifikke egenskapsendringer, 13 kun felles/tekniske endringer, 5 uavklarte objektforekomster/kandidater. Alle objekter har støttet trådgeometri. Nettlesertest ble blokkert av miljøet.

## V0.6 – utvidet revisjonsvisning
- Større 3D-område, delt visning, sveip med identisk kamera og enkeltvisning av hver revisjon.
- Fullskjerm eller vindusdekkende visning dersom nettleseren ikke støtter Fullscreen API. Esc avslutter.
- Dra skillelinjen, bruk piltastene på håndtaket eller skyveknappen. Zoom, panorering, tilpass og faste kameravinkler.
- Filtre beholdes i fullskjerm. IFC-motoren og kontrollreglene er uendret fra V0.5. Fortsatt forenklet trådmodell.
- V0.6: JavaScript-syntaks og HTML-ID-er kontrollert. Nettlesertesten ble blokkert av miljøets nettleserpolicy (ERR_BLOCKED_BY_ADMINISTRATOR); sveip og fullskjerm må derfor verifiseres på GitHub Pages.
