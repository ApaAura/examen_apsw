# RAPORT DE TESTARE – CIVIC

**Elev:** Bogdan-Ion Tcaciuc  
**Proiect:** Portalul serviciilor publice – Civic  
**Ramura:** examen

## Eroarea 1 – Navigarea către ghid

- **Pași de reproducere și date folosite:** Am deschis pagina principală și am apăsat pe butonul „Ghid” din meniul de navigare.
- **Rezultat observat:** Aplicația încerca să acceseze ruta `/ajutor`, care nu era definită.
- **Rezultat așteptat:** Trebuia să se deschidă pagina „Ghid de utilizare”, la ruta `/ghid`.
- **Fișier, componentă și cauză:** `src/App.jsx`, componenta `App`. Cauza era necorespunderea dintre ruta din `NavLink` și ruta definită în `Routes`.
- **Modificare efectuată:** Am schimbat ruta din `to="/ajutor"` în `to="/ghid"`.
- **Retestare și rezultat:** Am apăsat din nou pe „Ghid”. Pagina s-a deschis corect.

## Eroarea 2 – Resetarea filtrelor

- **Pași de reproducere și date folosite:** Am introdus un termen în câmpul de căutare, am selectat o categorie și am apăsat butonul „Resetează”.
- **Rezultat observat:** Textul din căutare era șters, dar categoria selectată rămânea activă.
- **Rezultat așteptat:** Căutarea și categoria trebuiau resetate, iar catalogul trebuia să afișeze toate cele 6 servicii.
- **Fișier, componentă și cauză:** `src/Catalog.jsx`, componenta `Catalog`, funcția `reset()`. Funcția modifica doar starea variabilei `query`, fără să modifice categoria.
- **Modificare efectuată:** Am adăugat `setCategory('')` în funcția `reset()`.
- **Retestare și rezultat:** Am introdus un termen, am selectat o categorie și am apăsat „Resetează”. Ambele filtre au revenit la starea inițială și toate cele 6 servicii au fost afișate.

## Eroarea 3 – Afișarea taxei serviciilor gratuite

- **Pași de reproducere și date folosite:** Am deschis fișa unui serviciu care avea taxa egală cu 0.
- **Rezultat observat:** Taxa era afișată ca „Nespecificată”.
- **Rezultat așteptat:** Pentru un serviciu cu taxa 0 trebuia afișat textul „Gratuit”.
- **Fișier, componentă și cauză:** `src/Details.jsx`, componenta `Details`. Cauza era utilizarea unei condiții booleene care interpreta valoarea 0 ca fals.
- **Modificare efectuată:** Am modificat condiția pentru a verifica explicit `service.fee === 0`, afișând „Gratuit” în acest caz.
- **Retestare și rezultat:** Am verificat un serviciu gratuit și unul cu taxă nenulă. Pentru primul a apărut „Gratuit”, iar pentru al doilea a fost afișată suma în lei.

## Servicii favorite

### Componente create sau modificate

- `src/App.jsx` – am adăugat gestionarea favoritelor, contorul din meniu și ruta `/favorite`.
- `src/Catalog.jsx` – am transmis datele favoritelor și funcția de modificare către carduri.
- `src/ServiceCard.jsx` – am adăugat butonul pentru adăugarea și eliminarea serviciilor favorite.
- `src/Favorites.jsx` – componentă nouă pentru afișarea și gestionarea serviciilor favorite.

### Unde se păstrează starea și cum se actualizează

Starea favoritelor este păstrată în componenta principală `App.jsx`, folosind `useState`.

Serviciile sunt identificate prin ID, iar funcția `toggleFavorite()` permite adăugarea sau eliminarea lor. Pentru a evita duplicatele, înainte de adăugare se verifică dacă ID-ul există deja în listă.

Am folosit `localStorage` pentru păstrarea favoritelor după reîncărcarea paginii. Cu ajutorul `useEffect`, lista este salvată automat ori de câte ori se modifică.

### Teste efectuate și rezultate

- Am adăugat două servicii la favorite – funcționează.
- Am verificat contorul din meniu – afișează numărul corect.
- Am accesat ruta `/favorite` – serviciile salvate sunt afișate.
- Am eliminat un serviciu din pagina de favorite – funcționează.
- Am reîncărcat pagina – favoritele au rămas salvate.
- Am eliminat toate serviciile – apare mesajul pentru lista goală.
- Am verificat linkul de întoarcere la catalog – funcționează.

**Rezultat final:** Toate cele trei erori au fost corectate, iar funcționalitatea serviciilor favorite a fost implementată și testată.