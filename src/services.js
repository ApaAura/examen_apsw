export const services = [
  { id: 'domiciliu', title: 'Confirmarea domiciliului', category: 'Acte', fee: 0,
    days: 2, description: 'Obține dovada adresei înregistrate pentru dosarul tău.', docs: ['Act de identitate'] },
  { id: 'permis', title: 'Preschimbarea permisului', category: 'Transport', fee: 180,
    days: 10, description: 'Înlocuiește permisul de conducere care urmează să expire.', docs: ['Permis actual', 'Act de identitate'] },
  { id: 'studii', title: 'Adeverință de studii', category: 'Educație', fee: 0,
    days: 3, description: 'Confirmă înscrierea la o instituție de învățământ.', docs: ['Carnet de elev'] },
  { id: 'nastere', title: 'Duplicat certificat de naștere', category: 'Acte', fee: 60,
    days: 5, description: 'Solicită un nou exemplar al certificatului de naștere.', docs: ['Act de identitate', 'Cerere de eliberare'] },
  { id: 'parcare', title: 'Abonament de parcare', category: 'Transport', fee: 120,
    days: 4, description: 'Rezervă accesul lunar la parcările din zona de domiciliu.', docs: ['Certificat de înmatriculare', 'Dovada domiciliului'] },
  { id: 'bursa', title: 'Bursă de merit', category: 'Educație', fee: 0,
    days: 15, description: 'Pregătește dosarul pentru bursa anuală de merit.', docs: ['Situație școlară', 'Cerere de înscriere'] }
]
