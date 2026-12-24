## Eroarea 1

- **Pași de reproducere și date folosite:** Deschid catalogul și apăs „Ghid” în meniu.
- **Rezultat observat:** Se deschide `/ajutor` cu mesajul „Pagină inexistentă”.
- **Rezultat așteptat:** Se deschide ghidul la `/ghid`.
- **Fișier, componentă și cauză:** `src/App.jsx`, componenta `App`: linkul din meniu indica `/ajutor`, dar ruta definită este `/ghid`.
- **Modificare efectuată:** `<NavLink to="/ajutor">` → `<NavLink to="/ghid">`.
- **Retestare și rezultat:** Apăs „Ghid”: se deschide `/ghid` cu titlul „Ghid de utilizare”.

## Eroarea 2

- Pași de reproducere și date folosite
- Rezultat observat
- Rezultat așteptat
- Fișier, componentă și cauză
- Modificare efectuată
- Retestare și rezultat

## Eroarea 3

- Pași de reproducere și date folosite
- Rezultat observat
- Rezultat așteptat
- Fișier, componentă și cauză
- Modificare efectuată
- Retestare și rezultat

## Servicii favorite
- Componente create sau modificate
- Unde se păstrează starea și cum se actualizează
- Teste efectuate și rezultate
