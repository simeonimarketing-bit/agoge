import type { EsercizioCanonico } from '../types'

// Registro esercizi canonici — alias raccolti dagli 8 PDF (Dic 2025 → Nov 2026).
// Regola: un alias entra qui solo se è con certezza lo stesso movimento.
// Varianti di angolo/attrezzo diverse = canonici diversi.
export const CANONICI: EsercizioCanonico[] = [
  // ——— Petto ———
  { id: 'panca-piana-manubri', nome: 'Panca piana manubri', attrezzo: 'manubri',
    alias: ['Distensioni Panca piana MANUBRI', 'Distensioni manubri panca piana'] },
  { id: 'smith-panca-45', nome: 'Distensioni smith panca 45°', attrezzo: 'bilanciere',
    alias: ['Distensioni alla smith panca 45°'] },
  { id: 'smith-panca-30', nome: 'Distensioni smith panca 30°', attrezzo: 'bilanciere',
    alias: ['Panca 30° alla smith', 'Spinte presa stretta alla smith panca 30°'] },
  { id: 'smith-panca-15', nome: 'Distensioni smith panca 15°', attrezzo: 'bilanciere',
    alias: ['Distensione alla smith panca 15°', 'Spinte panca 15° alla smith', 'Distensioni panca 15° alla smith', 'Panca 15° alla smith', 'Distensioni alla smith con panca 15°'] },
  { id: 'manubri-panca-30', nome: 'Distensioni manubri panca 30°', attrezzo: 'manubri',
    alias: ['Distensione manubri panca 30°'] },
  { id: 'manubri-panca-45', nome: 'Distensioni manubri panca 45°', attrezzo: 'manubri',
    alias: ['Distensioni manubri panca 45°'] }, // nuovo Set/Ott 2026: angolo diverso = canonico diverso
  { id: 'chest-press', nome: 'Chest press', attrezzo: 'macchina', alias: [] },
  { id: 'chest-press-inclinata', nome: 'Chest press inclinata', attrezzo: 'macchina',
    alias: ['Chest press incline', 'Chest incline'] },
  { id: 'croci-cavi', nome: 'Croci ai cavi', attrezzo: 'cavo',
    alias: ['Croci ai cavi in piedi', 'Croci ai cavi in piedi chiusura bassa', 'Croci ai cavi in piedi dall’alto'] },
  { id: 'croci-panca-30', nome: 'Croci manubri panca 30°', attrezzo: 'manubri',
    alias: ['Croci panca 30 con manubri', 'Croci manubri', 'Croci manubri panca a 30°'] },
  { id: 'pec-fly', nome: 'Pec fly / Pectoral machine', attrezzo: 'macchina',
    alias: ['Pectoral machine/Pec fly', 'Pec fly/Pectoral machine', 'Croci ai cavi stretto seduto/Pec fly', 'Pec fly'] },
  { id: 'dip-parallele', nome: 'Dip alle parallele', attrezzo: 'corpo', alias: ['Dip parallele', 'Dip parallele o machine'] },

  // ——— Spalle ———
  { id: 'alzate-laterali-manubri', nome: 'Alzate laterali manubri', attrezzo: 'manubri',
    alias: ['Alzate laterali manubri/macchina', 'Alzate laterali manubri seduto'] },
  { id: 'alzate-laterali-macchina', nome: 'Alzate laterali macchina', attrezzo: 'macchina',
    alias: ['Laterale alla macchina', 'Alzate laterali alla macchina', 'Alzate laterali alla macchina o ai cavi singole', 'Alzata laterale in piedi alla macchina'] },
  { id: 'alzate-laterali-cavo', nome: 'Alzate laterali cavo basso', attrezzo: 'cavo',
    alias: ['Alzate laterali al cavo basso', 'Alzate laterali cavo basso singolo', 'Laterali singole al cavo', 'Alzata laterale singola al cavo'] },
  { id: 'alzate-frontali-cavo', nome: 'Alzate frontali cavo basso', attrezzo: 'cavo', alias: [] },
  { id: 'alzate-frontali-manubri', nome: 'Alzate frontali manubri seduto', attrezzo: 'manubri',
    alias: ['Alzate frontali seduto con manubri'] }, // nuovo Nov 2026: in superserie con le laterali
  { id: 'distensioni-manubri-80', nome: 'Distensioni manubri panca 80°', attrezzo: 'manubri',
    alias: ['Lento avanti manubri panca 80°'] },
  { id: 'lento-avanti-smith', nome: 'Lento avanti smith', attrezzo: 'bilanciere',
    alias: ['Lento avanti alla smith'] },
  { id: 'shoulder-press', nome: 'Shoulder press', attrezzo: 'macchina', alias: ['Shouldere press'] },
  { id: 'apertura-posteriori', nome: 'Aperture per posteriori (cavi/macchina)', attrezzo: 'cavo',
    alias: ['Apertura cavi per posteriori', 'Apertura ai cavi per posteriori', 'Apertura ai cavi singole per posteriori', 'Rear delt al cavo singolo', 'Rear delt machine/apertura ai cavi', 'Rear delt alla macchina/apertura cavi', 'Rear delt machine/cavi', 'Apertura ai cavi per deltoidi posteriori', 'Aperture rear delt alla macchina o ai cavi', 'Rear delt machine alla pec fly o apertura cavi per posteriori'] },
  { id: 'apertura-90-manubri', nome: 'Aperture a 90° manubri', attrezzo: 'manubri',
    alias: ['Apertura manubri a 90', 'Apertura a 90 manubri'] },

  // ——— Schiena ———
  { id: 'lat-machine-trazy', nome: 'Lat machine trazy bar / triangolo largo', attrezzo: 'macchina',
    alias: ['Lat machine trazy bar', 'Lat machine trazy bar-mag grip-triangolo largo', 'Lat machine triangolo largo', 'Lat machine triangolo', 'Lat trazy bar', 'Lat machine mag grip o trazy bar o triangolo largo'] },
  { id: 'lat-machine-prona', nome: 'Lat machine presa prona', attrezzo: 'macchina',
    alias: ['Lat machine sbarra dritta focus upper back'] },
  { id: 'lat-machine-inversa', nome: 'Lat machine presa inversa', attrezzo: 'macchina', alias: [] },
  { id: 'rematore-manubrio', nome: 'Rematore manubrio', attrezzo: 'manubri',
    alias: ['Rowing 1 braccio', 'Row machine 1 braccio', 'Rematore manubrio (se è leggero fai rowing machine 1 braccio)'] },
  { id: 'pulley-asta-dritta', nome: 'Pulley asta dritta', attrezzo: 'cavo',
    alias: ['Pulley sbarra dritta', 'Pulley sbarra dritta focus centro schiena', 'Pulley asta presa prona'] },
  { id: 'pulley-triangolo', nome: 'Pulley triangolo', attrezzo: 'cavo',
    alias: ['Pulley triangolo in leggera cifosi'] },
  { id: 'iliac-maniglia', nome: 'Iliac / high row maniglia singola', attrezzo: 'cavo',
    alias: ['iliac maniglia singola', 'Iliac maniglia singola', 'Iliac Maniglia singola/high row singola',
            'Lat maniglia singola/high row maniglia singola', 'High row/Iliac maniglia singola', 'Lat machine maniglia singola'] },
  { id: 'pulldown', nome: 'Pulldown', attrezzo: 'cavo',
    alias: ['Pulldown cavo alto', 'Pulldown corda'] },
  { id: 'pulldown-machine', nome: 'Pulldown machine', attrezzo: 'macchina',
    alias: ['Pulldown machine'] }, // nuovo Nov 2026: macchina ≠ cavo
  { id: 'high-row-nautilus', nome: 'High row maniglia singola nautilus', attrezzo: 'macchina',
    alias: ['High row maniglia singola alla macchina nautilus', 'High row maniglia singola alla macchina nautilis'] }, // nuovo Nov 2026: macchina a dischi ≠ iliac al cavo
  { id: 'rematore-2-manubri-panca', nome: 'Rematore 2 manubri su panca', attrezzo: 'manubri',
    alias: ['Rematore due manubri su panca gomiti aperti', 'Low row/rematore 2 manubri su panca 30°',
            'Remata con manubri su panca gomiti aperti/t-bar con petto in appoggi gomiti larghi', 'T-BAR row o rematore due manubri su panca'] },
  { id: 'tbar-row', nome: 'T-Bar / Rowing machine presa prona', attrezzo: 'macchina',
    alias: ['T-Bar chest supported/Rowing machine presa prona', 'Rowing presa prona/ rematore due manubri gomiti aperti su panca 30°', 'Row machine con petto in appoggio presa prona', 'Rowing machine presa prona'] },
  { id: 'rematore-bil-ez-inverso', nome: 'Rematore bilanciere EZ presa inversa', attrezzo: 'bilanciere',
    alias: ['Rematore bilanciere ez presa inversa'] },

  // ——— Bicipiti ———
  { id: 'curl-manubri-panca-70', nome: 'Curl manubri panca 70°', attrezzo: 'manubri',
    alias: ['Curl manubri panca 70', 'Curl su panca 70°', 'Curl manubri seduto su panca 70-80°', 'Curl manubri seduto su panca 60°', 'Curl manubri su panca a 70°'] },
  { id: 'curl-concentrato-scott', nome: 'Curl concentrato scott / panca 70° singolo', attrezzo: 'manubri',
    alias: ['Curl concentrato alla scott o panca 70° singolo', 'Curl manubrio singolo alla panca scott', 'Curl con gomito in appoggio', 'Panca scott manubrio singolo', 'Curl manubrio singolo panca scott'] },
  { id: 'curl-cavo-basso', nome: 'Curl cavo basso', attrezzo: 'cavo',
    alias: ['Curl cavo basso su panca', 'Curl cavo basso su panca a 70'] },
  { id: 'curl-bil-ez', nome: 'Curl bilanciere EZ in piedi', attrezzo: 'bilanciere',
    alias: ['Curl bil ez in piedi', 'Curl bilanciere ez in piedi'] },
  { id: 'curl-scott-ez', nome: 'Curl panca scott bilanciere EZ', attrezzo: 'bilanciere',
    alias: ['Curl panca scott bil ez'] },
  { id: 'curl-hammer', nome: 'Curl hammer', attrezzo: 'manubri',
    alias: ['Curl hammer in piedi', 'Curl hammer cavo basso (corda o vulken)', 'Curl hammer seduto', 'Curl martello seduto su panca a 80°', 'Curl Martello'] },
  { id: 'curl-manubri-seduto', nome: 'Curl manubri seduto senza schienale', attrezzo: 'manubri', alias: [] },
  { id: 'curl-scott-martello', nome: 'Curl scott manubrio singolo a martello', attrezzo: 'manubri',
    alias: ['Panca scott manubrio singolo a martello'] }, // nuovo Set/Ott 2026: presa a martello ≠ curl concentrato

  // ——— Tricipiti ———
  { id: 'push-down-sbarra-curva', nome: 'Push down sbarra curva', attrezzo: 'cavo',
    alias: ['Push down asta curva'] },
  { id: 'push-down-corda', nome: 'Push down corda', attrezzo: 'cavo', alias: [] },
  { id: 'push-down-vulken', nome: 'Push down vulken', attrezzo: 'cavo',
    alias: ['Push down vulken in ginocchio', 'Push down corda o vulken in ginocchio', 'Push down corda o vulken'] },
  { id: 'push-down-asta-dritta', nome: 'Push down asta dritta', attrezzo: 'cavo', alias: [] },
  { id: 'push-down-sbarra-v', nome: 'Push down sbarra a V', attrezzo: 'cavo',
    alias: ['Push down sbarra a V su panca'] }, // nuovo Nov 2026
  { id: 'push-down-cavigliera', nome: 'Push down braccio singolo (cavigliera/maniglia)', attrezzo: 'cavo', alias: ['Push down braccio singolo'] },
  { id: 'dist-cavo-nuca', nome: 'Distensione cavo dietro la nuca singolo', attrezzo: 'cavo',
    alias: ['Distensione cavo dietro la nuca', 'Distensione dietro la nuca singolo al cavo', 'Distensione dietro la nuca su panca', 'Distensione corda o vulken dietro la nuca'] },
  { id: 'french-press-manubri', nome: 'French press manubri', attrezzo: 'manubri',
    alias: ['French press manubri panca 30°'] },
  { id: 'french-press-cavo-ez', nome: 'French press cavo / bil EZ', attrezzo: 'cavo',
    alias: ['French press cavo/bil ez', 'French press bil ez'] },

  // ——— Gambe ———
  { id: 'leg-extension', nome: 'Leg extension', attrezzo: 'macchina', alias: [] },
  { id: 'leg-press', nome: 'Leg press', attrezzo: 'macchina',
    alias: ['Leg press 45', 'Hip press/Leg press 45', 'Hip press/leg press 45°', 'Leg press a 45°'] },
  { id: 'leg-press-singola', nome: 'Leg press gamba singola', attrezzo: 'macchina', alias: [] },
  { id: 'squat-smith', nome: 'Squat alla smith', attrezzo: 'bilanciere',
    alias: ['Squat alla smith focus quad/HACK SQUAT', 'Squat alla smith con talloni su rialzo', 'Hack squat/Squat alla smith', 'Squat machine/hack squat/power squat/squat alla smith'] },
  { id: 'hack-squat', nome: 'Hack squat', attrezzo: 'macchina', alias: [] },
  { id: 'adductor', nome: 'Adductor machine', attrezzo: 'macchina',
    alias: ['Adductor', 'Adduttori'] },
  { id: 'abductor', nome: 'Abductor machine', attrezzo: 'macchina', alias: ['Abductor'] },
  { id: 'leg-curl', nome: 'Leg curl', attrezzo: 'macchina', alias: [] },
  { id: 'leg-curl-sdraiato', nome: 'Leg curl sdraiato', attrezzo: 'macchina',
    alias: ['Leg curl sdraiato'] }, // nuovo Nov 2026: nello stesso ciclo c'è anche il leg curl del giorno gambe
  { id: 'rdl-bilanciere', nome: 'RDL bilanciere', attrezzo: 'bilanciere',
    alias: ['RDL', 'RDL bil', 'Rdl Bilanciere'] },
  { id: 'rdl-belt', nome: 'RDL alla belt machine', attrezzo: 'macchina',
    alias: ['RDL alla belt'] }, // nuovo Nov 2026
  { id: 'hyperextension', nome: 'Hyperextension glutei e femorali', attrezzo: 'corpo',
    alias: ['Hiperextension focus glutei e femorali', 'Hyperextension'] }, // nuovo Nov 2026
  { id: 'rdl-manubri', nome: 'RDL manubri', attrezzo: 'manubri',
    alias: ['RDL manubri gambe tese'] },
  { id: 'hip-thrust', nome: 'Hip thrust', attrezzo: 'bilanciere',
    alias: ['Hip trust', 'Hip trust macchina o smith', 'Hip trust alla macchina o alla smith'] },
  { id: 'bulgari-manubri', nome: 'Affondi bulgari manubri', attrezzo: 'manubri',
    alias: ['Bulgari con manubri', 'Affondo bulgaro', 'Affondo bulgaro con manubrio controlaterale'] },
  { id: 'affondo-smith', nome: 'Affondo singolo alla smith', attrezzo: 'bilanciere',
    alias: ['Affondo singolo alla smith'] }, // nuovo Set/Ott 2026: piede a terra, non bulgaro
  { id: 'affondi-camminata', nome: 'Affondi in camminata', attrezzo: 'manubri',
    alias: ['Affondi in camminata'] }, // nuovo Set/Ott 2026: 1×40 passi
  { id: 'polpacci-pressa', nome: 'Polpacci alla pressa', attrezzo: 'macchina',
    alias: ['Polpacci', 'Polpacci alla leg press', 'Polpacci (seduto o in piedi o alla leg press)'] },
  { id: 'polpacci-in-piedi', nome: 'Polpacci in piedi', attrezzo: 'macchina', alias: [] },
  { id: 'polpacci-seduto', nome: 'Polpacci seduto', attrezzo: 'macchina', alias: [] },

  // ——— Addome (regola globale) ———
  { id: 'crunch', nome: 'Crunch macchina / cavo con corda', attrezzo: 'cavo',
    alias: ['Crunch alla macchina o al cavo con corda', 'Crunch al cavo con corda', 'Crunch con corda o alla macchina'] },
  { id: 'reverse-crunch', nome: 'Reverse crunch', attrezzo: 'corpo',
    alias: ['reverse', 'Reverse su panchetta'] },
]

export const canonicoById = (id: string) => CANONICI.find(c => c.id === id)
