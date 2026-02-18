// ===== DONNÉES BDESE 2025 =====
const bdese2025 = {
    entreprise: 'ENTREPRISE DEMO',
    periode: '2025',

    // Effectifs
    effectifTotal: 51,
    effectifMensuelMoyen: 52.9,
    effectifPermanent: 46,

    // CSP
    csp: {
        cadres: 5,
        employes: 1,
        ouvriers: 39,
        profIntermediaires: 6
    },

    // Contrats
    cdi: 50,
    cdd: 1,

    // Temps de travail
    tempsPlein: 47,
    tempsPartiel: 4,

    // Sexe
    femmes: 3,
    hommes: 48,

    // Effectifs mensuels
    effectifsMensuels: [54, 54, 54, 54, 53, 53, 53, 54, 53, 51, 51, 51],

    // Âge
    age: {
        moins25: 0,
        de25a34: 5,
        de35a44: 4,
        de45a54: 18,
        plus55: 24
    },

    // Ancienneté
    anciennete: {
        moins5: 11,
        de5a9: 5,
        de10a14: 1,
        de15a19: 4,
        plus20: 30
    },

    // ===== HEURES (3 types obligatoires brief) =====
    heuresTravaillees: 83573,       // = total heures payées (alias)
    heuresPayees: 83573,            // TOTAL HEURES (payées)
    heuresReelles: 80210,           // HEURES REELLES (après absences, régularisations)
    heuresPointees: 78645,          // HEURES POINTEES (badgeuse)
    journeesTheoriques: 13434.4,

    // Heures mensuelles — 3 types (12 mois)
    heuresPayeesMensuelles:   [7280, 7150, 7420, 6980, 6850, 6720, 6450, 5980, 7100, 7340, 7180, 7123],
    heuresReellesMensuelles:  [6985, 6860, 7105, 6690, 6560, 6430, 6210, 5750, 6810, 7040, 6895, 6875],
    heuresPointeesMensuelles: [6850, 6720, 6970, 6555, 6430, 6295, 6090, 5640, 6685, 6910, 6770, 6730],

    // ===== COUT GLOBAL (brief : non négociable) =====
    // Coût Global = Brut + Charges patronales + Primes + HS + Compléments
    coutGlobalAnnuel: 1434900,
    coutGlobalDecomposition: {
        salaireBrut: 1134900,
        chargesPatronales: 204282,
        primes: 56745,
        heuresSupplementaires: 18200,
        complementsPaie: 20773
    },
    // Coût global mensuel (somme ≈ 1 434 900)
    coutGlobalMensuel: [124200, 122800, 121500, 125600, 119800, 123400, 115200, 112900, 119500, 118700, 121800, 109500],

    // Provision congés payés mensuelle
    provisionCPMensuelle: [10350, 10233, 10125, 10467, 9983, 10283, 9600, 9408, 9958, 9892, 10150, 9125],

    // ===== TAUX HORAIRES (3 définitions strictes brief) =====
    // Taux horaire payées = COUT GLOBAL / heures payées
    // Taux horaire réelles = COUT GLOBAL / heures réelles
    // Taux horaire pointées = COUT GLOBAL / heures pointées
    tauxHorairePayees: 17.17,       // 1434900 / 83573
    tauxHoraireReelles: 17.89,      // 1434900 / 80210
    tauxHorairePointees: 18.24,     // 1434900 / 78645

    // Taux horaires mensuels (coûtGlobalMensuel[i] / heuresXMensuelles[i])
    tauxHorairePayeesMensuel:   [17.06, 17.17, 16.37, 18.00, 17.49, 18.36, 17.86, 18.88, 16.83, 16.17, 16.96, 15.37],
    tauxHoraireReellesMensuel:  [17.78, 17.90, 17.10, 18.77, 18.26, 19.19, 18.55, 19.63, 17.55, 16.86, 17.66, 15.93],
    tauxHorairePointeesMensuel: [18.13, 18.27, 17.43, 19.16, 18.63, 19.60, 18.92, 20.02, 17.87, 17.18, 17.99, 16.27],

    // ===== CA HT & PRODUCTIVITE (brief sections E & F) =====
    cahtAnnuel: 4850000,
    cahtMensuel: [425000, 398000, 412000, 395000, 388000, 410000, 365000, 340000, 402000, 415000, 430000, 370000],

    // MO % CAHT = Cout_MO / CAHT * 100
    moRatioCaht: 29.59,            // 1434900 / 4850000 * 100
    // Marge brute MO = CAHT - Cout_MO
    margeBruteMO: 3415100,         // 4850000 - 1434900

    // Seuil de rentabilité MO (ratio cible HCR = 30%)
    seuilRentabiliteCible: 30,
    seuilCahtNecessaire: 4783000,  // 1434900 / 0.30

    // ===== SOUS-EMPLOI (brief : Heures payées - Heures pointées) =====
    // Delta sous-emploi global
    deltaSousEmploiHeures: 4928,   // 83573 - 78645
    deltaSousEmploiMensuel: [430, 430, 450, 425, 420, 425, 360, 340, 415, 430, 410, 393],

    // Absences
    joursAbsence: 1184.6,
    tauxAbsenteismeMensuel: [7.48, 9.39, 10.77, 11.75, 11.18, 11.89, 4.48, 4.79, 9.37, 9.46, 7.28, 7.86],
    tauxAbsenteismeMoyen: 8.81,

    // ===== ABSENCES DETAILLÉES PAR TYPE (brief section G) =====
    absencesParType: {
        heuresNonAutorisees:            { label: 'Heures non autorisées',               total: 42.0,  mensuels: [3.5, 4.0, 5.0, 4.5, 3.0, 3.5, 2.0, 1.5, 4.0, 4.5, 3.5, 3.0] },
        heuresAutorisees:               { label: 'Heures autorisées',                   total: 156.0, mensuels: [14.0, 16.0, 18.0, 15.0, 12.0, 14.0, 8.0, 7.0, 13.0, 15.0, 12.0, 12.0] },
        heuresES:                       { label: 'Heures E/S (entrées/sorties)',         total: 28.5,  mensuels: [2.5, 3.0, 3.5, 2.5, 2.0, 2.5, 1.5, 1.0, 2.5, 3.0, 2.5, 2.0] },
        retenuesEvenementFamilial:      { label: 'Retenues événement familial',         total: 35.0,  mensuels: [3.0, 4.0, 3.0, 2.0, 3.5, 3.0, 2.5, 2.0, 3.0, 3.0, 3.0, 3.0] },
        retenuesAT:                     { label: 'Retenues AT',                         total: 85.0,  mensuels: [0, 0, 12.0, 14.0, 13.0, 12.0, 0, 0, 8.0, 10.0, 8.0, 8.0] },
        retenuesInvalidite:             { label: 'Retenues invalidité',                 total: 120.0, mensuels: [10.0, 10.0, 10.0, 10.0, 10.0, 10.0, 10.0, 10.0, 10.0, 10.0, 10.0, 10.0] },
        retenuesMaladiePro:             { label: 'Retenues maladie professionnelle',    total: 48.0,  mensuels: [4.0, 4.0, 4.0, 4.0, 4.0, 4.0, 4.0, 4.0, 4.0, 4.0, 4.0, 4.0] },
        retenuesMaladieNonPro:          { label: 'Retenues maladie non professionnelle',total: 385.0, mensuels: [28.0, 35.0, 38.0, 42.0, 38.0, 40.0, 12.0, 14.0, 32.0, 30.0, 38.0, 38.0] },
        retenuesTpTherapeutique:        { label: 'Retenues temps partiel thérapeutique',total: 72.0,  mensuels: [6.0, 6.0, 6.0, 6.0, 6.0, 6.0, 6.0, 6.0, 6.0, 6.0, 6.0, 6.0] },
        retenuesAccidentTrajet:         { label: 'Retenues accident de trajet',         total: 15.0,  mensuels: [0, 0, 0, 5.0, 5.0, 5.0, 0, 0, 0, 0, 0, 0] },
        retenuesMaternite:              { label: 'Retenues maternité',                  total: 0,     mensuels: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
        retenuesPaternite:              { label: 'Retenues paternité',                  total: 25.0,  mensuels: [0, 0, 0, 0, 0, 5.0, 0, 5.0, 5.0, 5.0, 5.0, 0] },
        retenuesHospitalisation:        { label: 'Retenues hospitalisation',            total: 45.0,  mensuels: [5.0, 8.0, 5.0, 6.0, 5.0, 4.0, 0, 0, 4.0, 3.0, 3.0, 2.0] },
        retenuesAbsNonRemuneree:        { label: 'Retenues abs. non rémunérée',         total: 128.1, mensuels: [6.5, 8.4, 7.8, 7.7, 7.1, 6.2, 2.3, 2.3, 6.1, 4.7, 5.4, 4.6] }
    },

    // Absences par qualification (agrégé annuel)
    absencesParQualification: [
        { qualification: 'Ouvriers',                heuresAbsence: 712.0, effectif: 39 },
        { qualification: 'Prof. intermédiaires',     heuresAbsence: 245.0, effectif: 6 },
        { qualification: 'Cadres',                   heuresAbsence: 178.0, effectif: 5 },
        { qualification: 'Employés',                 heuresAbsence: 49.6,  effectif: 1 }
    ],

    // Arrêts
    arretsMaladie: 53,
    joursCalendairesMaladie: 1987,
    accidentsTravail: 3,
    tauxFrequenceAT: 35.90,

    // Mouvements
    embauches: { cdi: 0, cdd: 1, total: 1 },
    departs: { total: 4 },
    turnover: 4.7,
    ancienneteMoyenneSortants: 15.2,

    // ===== TURNOVER DÉTAILLÉ (brief) =====
    entrants: [
        { matricule: '11498', nom: 'DUPONT', prenom: 'Marie', qualification: 'Employée polyvalente', dateEntree: '12/08/2025', contrat: 'CDD' }
    ],
    sortants: [
        { matricule: '11412', nom: 'MARTINEZ', prenom: 'Lucas', qualification: 'Ouvrier qualifié', dateSortie: '15/05/2025', motif: 'Démission' },
        { matricule: '11389', nom: 'BERNARD', prenom: 'Sophie', qualification: 'Prof. intermédiaire', dateSortie: '30/09/2025', motif: 'Rupture conventionnelle' },
        { matricule: '11401', nom: 'ROUX', prenom: 'Pierre', qualification: 'Ouvrier', dateSortie: '15/10/2025', motif: 'Départ retraite' },
        { matricule: '11445', nom: 'LEFEVRE', prenom: 'Jean', qualification: 'Ouvrier', dateSortie: '30/11/2025', motif: 'Licenciement inaptitude' }
    ],

    // ===== TOP 10 SALARIÉS (classement coût/taux horaire – brief B1) =====
    top10Salaries: [
        { matricule: '11372', nom: 'LEMELLE',   prenom: 'Franck',    qualification: 'Ouvrier',          coutGlobal: 34527, heuresPayees: 1820.0, heuresReelles: 1750.0, heuresPointees: 1715.0 },
        { matricule: '11285', nom: 'GARNIER',   prenom: 'Philippe',  qualification: 'Cadre',            coutGlobal: 42800, heuresPayees: 1820.0, heuresReelles: 1820.0, heuresPointees: 1780.0 },
        { matricule: '11302', nom: 'MOREL',     prenom: 'Catherine', qualification: 'Cadre',            coutGlobal: 41200, heuresPayees: 1820.0, heuresReelles: 1800.0, heuresPointees: 1770.0 },
        { matricule: '11315', nom: 'DUBOIS',    prenom: 'Marc',      qualification: 'Prof. interm.',    coutGlobal: 36500, heuresPayees: 1820.0, heuresReelles: 1780.0, heuresPointees: 1740.0 },
        { matricule: '11290', nom: 'PETIT',     prenom: 'Alain',     qualification: 'Cadre',            coutGlobal: 39800, heuresPayees: 1820.0, heuresReelles: 1810.0, heuresPointees: 1790.0 },
        { matricule: '11340', nom: 'LAURENT',   prenom: 'Nathalie',  qualification: 'Cadre',            coutGlobal: 38900, heuresPayees: 1820.0, heuresReelles: 1790.0, heuresPointees: 1765.0 },
        { matricule: '11278', nom: 'SIMON',     prenom: 'Jacques',   qualification: 'Prof. interm.',    coutGlobal: 33200, heuresPayees: 1820.0, heuresReelles: 1760.0, heuresPointees: 1720.0 },
        { matricule: '11356', nom: 'MARTIN',    prenom: 'Éric',      qualification: 'Ouvrier',          coutGlobal: 30800, heuresPayees: 1820.0, heuresReelles: 1700.0, heuresPointees: 1680.0 },
        { matricule: '11298', nom: 'THOMAS',    prenom: 'Christine', qualification: 'Cadre',            coutGlobal: 37600, heuresPayees: 1820.0, heuresReelles: 1800.0, heuresPointees: 1775.0 },
        { matricule: '11325', nom: 'ROBERT',    prenom: 'Daniel',    qualification: 'Prof. interm.',    coutGlobal: 32100, heuresPayees: 1820.0, heuresReelles: 1740.0, heuresPointees: 1700.0 }
    ],

    // ===== SOUS-EMPLOI — Top 10 salariés (Δ = payées - pointées > 0) =====
    sousEmploiSalaries: [
        { matricule: '11356', nom: 'MARTIN',    prenom: 'Éric',      qualification: 'Ouvrier',        heuresPayees: 1820.0, heuresPointees: 1680.0, delta: 140.0 },
        { matricule: '11278', nom: 'SIMON',     prenom: 'Jacques',   qualification: 'Prof. interm.',  heuresPayees: 1820.0, heuresPointees: 1720.0, delta: 100.0 },
        { matricule: '11325', nom: 'ROBERT',    prenom: 'Daniel',    qualification: 'Prof. interm.',  heuresPayees: 1820.0, heuresPointees: 1700.0, delta: 120.0 },
        { matricule: '11372', nom: 'LEMELLE',   prenom: 'Franck',    qualification: 'Ouvrier',        heuresPayees: 1820.0, heuresPointees: 1715.0, delta: 105.0 },
        { matricule: '11315', nom: 'DUBOIS',    prenom: 'Marc',      qualification: 'Prof. interm.',  heuresPayees: 1820.0, heuresPointees: 1740.0, delta: 80.0 },
        { matricule: '11340', nom: 'LAURENT',   prenom: 'Nathalie',  qualification: 'Cadre',          heuresPayees: 1820.0, heuresPointees: 1765.0, delta: 55.0 },
        { matricule: '11298', nom: 'THOMAS',    prenom: 'Christine', qualification: 'Cadre',          heuresPayees: 1820.0, heuresPointees: 1775.0, delta: 45.0 },
        { matricule: '11285', nom: 'GARNIER',   prenom: 'Philippe',  qualification: 'Cadre',          heuresPayees: 1820.0, heuresPointees: 1780.0, delta: 40.0 },
        { matricule: '11302', nom: 'MOREL',     prenom: 'Catherine', qualification: 'Cadre',          heuresPayees: 1820.0, heuresPointees: 1770.0, delta: 50.0 },
        { matricule: '11290', nom: 'PETIT',     prenom: 'Alain',     qualification: 'Cadre',          heuresPayees: 1820.0, heuresPointees: 1790.0, delta: 30.0 }
    ],

    // ===== HEURES COMPLÉMENTAIRES (fichier Serge — 3 catégories) =====
    heuresComplementaires: {
        base:       { label: 'Heures complémentaires',            total: 620,   montant: 7254,  mensuels: [55, 52, 58, 50, 48, 45, 42, 38, 54, 56, 62, 60],   montantsMensuels: [644, 608, 679, 585, 562, 527, 491, 445, 632, 655, 726, 700] },
        majorees10: { label: 'H. complémentaires majorées 10%',   total: 380,   montant: 4893,  mensuels: [34, 32, 36, 30, 28, 26, 24, 22, 33, 35, 42, 38],   montantsMensuels: [438, 412, 464, 386, 361, 335, 309, 283, 425, 451, 541, 490] },
        majorees25: { label: 'H. complémentaires majorées 25%',   total: 195,   montant: 2851,  mensuels: [18, 16, 20, 15, 14, 12, 10, 8, 17, 19, 24, 22],    montantsMensuels: [263, 234, 292, 219, 205, 175, 146, 117, 248, 278, 351, 322] }
    },
    // Totaux HC
    totalHeuresComplementaires: 1195,
    totalMontantComplementaires: 14998,

    // ===== HEURES SUPPLÉMENTAIRES (fichier Serge — 3 catégories) =====
    heuresSupplementaires: {
        majorees25:  { label: 'H. supplémentaires majorées 25%',  total: 785,   montant: 11481, mensuels: [72, 68, 75, 64, 60, 55, 48, 42, 70, 74, 82, 75],   montantsMensuels: [1054, 995, 1098, 937, 878, 805, 702, 615, 1025, 1083, 1200, 1098] },
        majorees50:  { label: 'H. supplémentaires majorées 50%',  total: 148,   montant: 2598,  mensuels: [14, 12, 16, 11, 10, 9, 8, 6, 13, 15, 18, 16],      montantsMensuels: [246, 211, 281, 193, 176, 158, 140, 105, 228, 263, 316, 281] },
        majorees100: { label: 'H. supplémentaires majorées 100%', total: 52,    montant: 1124,  mensuels: [5, 4, 6, 4, 3, 3, 2, 2, 5, 5, 7, 6],               montantsMensuels: [108, 86, 130, 86, 65, 65, 43, 43, 108, 108, 151, 130] }
    },
    // Totaux HS
    totalHeuresSupplementaires: 985,
    totalMontantSupplementaires: 15203,
    // Note : totalMontantComplementaires + totalMontantSupplementaires ≈ 30 201 € (> coutGlobalDecomposition.heuresSupplementaires car celui-ci ne contenait pas les HC)

    // ===== HC + HS mensuels agrégés (pour graphiques et comparaison) =====
    heuresCompMensuelles:  [107, 100, 114, 95, 90, 83, 76, 68, 104, 110, 128, 120],
    montantCompMensuels:   [1345, 1254, 1435, 1190, 1128, 1037, 946, 845, 1305, 1384, 1618, 1512],
    heuresSuppMensuelles:  [91, 84, 97, 79, 73, 67, 58, 50, 88, 94, 107, 97],
    montantSuppMensuels:   [1408, 1292, 1509, 1216, 1119, 1028, 885, 763, 1361, 1454, 1667, 1509],

    // ===== ALLÈGEMENT FILLON (réduction générale cotisations patronales) =====
    // Données mensuelles au niveau racine pour le système de comparaison
    allegementFillonMensuel: [7850, 7620, 7940, 7280, 7050, 6980, 6720, 6350, 7480, 7690, 8120, 8340],
    perteFillonMensuel: [320, 280, 350, 270, 250, 240, 210, 180, 310, 330, 380, 360],

    allegementFillon: {
        annuel: 89420,
        mensuel: [7850, 7620, 7940, 7280, 7050, 6980, 6720, 6350, 7480, 7690, 8120, 8340],
        // Perte Fillon estimée due aux HS excessives (salariés dépassant 1,6 SMIC avec les HS)
        perteAnnuelle: 3480,
        perteMensuelle: [320, 280, 350, 270, 250, 240, 210, 180, 310, 330, 380, 360],
        // Coût net MO = Coût Global - Allègement Fillon
        coutNetMOAnnuel: 1345480,  // 1434900 - 89420
        // Ratio : Fillon / Coût Global
        ratioFillonCoutGlobal: 6.23  // (89420 / 1434900) * 100
    },

    // Détail Fillon par salarié (top 10 — salariés avec le plus de Fillon / perte)
    fillonParSalarie: [
        { matricule: '11372', nom: 'LEMELLE',   prenom: 'Franck',    qualification: 'Ouvrier',        fillonAnnuel: 2840, perteHS: 680, heuresSup: 145, alerteHS: true },
        { matricule: '11356', nom: 'MARTIN',    prenom: 'Éric',      qualification: 'Ouvrier',        fillonAnnuel: 2650, perteHS: 520, heuresSup: 128, alerteHS: true },
        { matricule: '11278', nom: 'SIMON',     prenom: 'Jacques',   qualification: 'Prof. interm.',  fillonAnnuel: 2180, perteHS: 410, heuresSup: 112, alerteHS: true },
        { matricule: '11325', nom: 'ROBERT',    prenom: 'Daniel',    qualification: 'Prof. interm.',  fillonAnnuel: 2050, perteHS: 350, heuresSup: 98,  alerteHS: false },
        { matricule: '11315', nom: 'DUBOIS',    prenom: 'Marc',      qualification: 'Prof. interm.',  fillonAnnuel: 1890, perteHS: 280, heuresSup: 85,  alerteHS: false },
        { matricule: '11340', nom: 'LAURENT',   prenom: 'Nathalie',  qualification: 'Cadre',          fillonAnnuel: 1420, perteHS: 190, heuresSup: 62,  alerteHS: false },
        { matricule: '11298', nom: 'THOMAS',    prenom: 'Christine', qualification: 'Cadre',          fillonAnnuel: 1350, perteHS: 150, heuresSup: 48,  alerteHS: false },
        { matricule: '11285', nom: 'GARNIER',   prenom: 'Philippe',  qualification: 'Cadre',          fillonAnnuel: 1180, perteHS: 120, heuresSup: 42,  alerteHS: false },
        { matricule: '11302', nom: 'MOREL',     prenom: 'Catherine', qualification: 'Cadre',          fillonAnnuel: 1080, perteHS: 95,  heuresSup: 35,  alerteHS: false },
        { matricule: '11290', nom: 'PETIT',     prenom: 'Alain',     qualification: 'Cadre',          fillonAnnuel: 980,  perteHS: 85,  heuresSup: 28,  alerteHS: false }
    ],

    // Rémunérations
    top10Remunerations: 553440.06,

    // Labels mois
    moisLabels: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
                 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
    moisLabelsShort: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun',
                      'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],

    // Heures travaillées mensuelles (= heures payées, alias pour rétro-compatibilité)
    heuresTravailleesMensuelles: [7280, 7150, 7420, 6980, 6850, 6720, 6450, 5980, 7100, 7340, 7180, 7123],
    // Note : heuresPayeesMensuelles, heuresReellesMensuelles, heuresPointeesMensuelles définis plus haut

    // Jours d'absence mensuels (somme ≈ 1 184,6)
    joursAbsenceMensuels: [82.5, 98.4, 112.3, 118.7, 108.6, 115.2, 48.3, 51.8, 97.6, 98.2, 76.4, 76.6],

    // Masse salariale brute mensuelle (estimations démo)
    masseSalarialeMensuelle: [95200, 95200, 93800, 97500, 94800, 98200, 92400, 91800, 94600, 93100, 95800, 92500],

    // Arrêts maladie mensuels (somme = 53)
    arretsMaladieMensuels: [5, 6, 7, 6, 5, 5, 3, 2, 4, 4, 3, 3],

    // Embauches mensuelles (somme = 1)
    embaucheMensuelles: [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],

    // Départs mensuels (somme = 4)
    departsMensuels: [0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 1, 0]
};

// ===== DONNÉES HISTORIQUES 2024 =====
const bdese2024 = {
    periode: '2024',
    effectifsMensuels: [55, 55, 55, 55, 54, 54, 54, 55, 54, 54, 53, 53],
    heuresPayeesMensuelles:   [7450, 7320, 7580, 7140, 7010, 6880, 6600, 6120, 7260, 7500, 7340, 7280],
    heuresReellesMensuelles:  [7150, 7020, 7270, 6850, 6720, 6590, 6350, 5890, 6970, 7200, 7040, 6990],
    heuresPointeesMensuelles: [7010, 6880, 7130, 6710, 6580, 6450, 6220, 5770, 6830, 7060, 6900, 6850],
    coutGlobalMensuel: [118500, 117200, 115800, 119800, 114200, 117600, 109800, 107500, 113900, 113100, 116100, 104400],
    tauxHorairePayeesMensuel:   [15.91, 16.01, 15.28, 16.78, 16.29, 17.09, 16.64, 17.57, 15.69, 15.08, 15.82, 14.34],
    tauxHoraireReellesMensuel:  [16.57, 16.70, 15.93, 17.49, 17.00, 17.84, 17.29, 18.25, 16.35, 15.71, 16.49, 14.94],
    tauxHorairePointeesMensuel: [16.90, 17.03, 16.24, 17.85, 17.36, 18.23, 17.65, 18.63, 16.68, 16.02, 16.83, 15.24],
    tauxAbsenteismeMensuel: [6.88, 8.79, 10.17, 11.15, 10.58, 11.29, 3.88, 4.19, 8.77, 8.86, 6.68, 7.26],
    joursAbsenceMensuels: [78.5, 94.4, 108.3, 114.7, 104.6, 111.2, 44.3, 47.8, 93.6, 94.2, 72.4, 72.6],
    effectifTotal: 53,
    deltaSousEmploiMensuel: [440, 440, 450, 430, 430, 430, 380, 350, 430, 440, 440, 430],
    masseSalarialeMensuelle: [90800, 90800, 89400, 93100, 90400, 93800, 88000, 87600, 90200, 88700, 91400, 88200],
    provisionCPMensuelle: [9875, 9766, 9650, 9983, 9517, 9800, 9150, 8958, 9492, 9425, 9675, 8700],
    // HC/HS/Fillon mensuels agrégés (pour comparaison)
    heuresCompMensuelles:  [102, 95, 108, 90, 86, 79, 72, 65, 99, 105, 122, 114],
    montantCompMensuels:   [1280, 1192, 1364, 1132, 1073, 986, 900, 808, 1241, 1316, 1538, 1438],
    heuresSuppMensuelles:  [87, 80, 92, 75, 69, 64, 55, 48, 84, 90, 102, 92],
    montantSuppMensuels:   [1338, 1228, 1434, 1156, 1064, 978, 842, 726, 1293, 1382, 1584, 1434],
    allegementFillonMensuel: [7450, 7230, 7540, 6910, 6690, 6620, 6380, 6030, 7100, 7300, 7710, 7920],
    perteFillonMensuel: [290, 255, 320, 245, 225, 218, 190, 162, 280, 300, 345, 325],
    moisLabels: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
                 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
    moisLabelsShort: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun',
                      'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc']
};

// ===== DONNÉES HISTORIQUES 2023 =====
const bdese2023 = {
    periode: '2023',
    effectifsMensuels: [56, 56, 56, 56, 56, 55, 55, 56, 55, 55, 55, 55],
    heuresPayeesMensuelles:   [7620, 7490, 7750, 7310, 7180, 7050, 6770, 6280, 7430, 7670, 7510, 7450],
    heuresReellesMensuelles:  [7310, 7180, 7430, 7010, 6880, 6750, 6510, 6040, 7130, 7360, 7200, 7150],
    heuresPointeesMensuelles: [7170, 7040, 7290, 6870, 6740, 6610, 6380, 5920, 6990, 7220, 7060, 7010],
    coutGlobalMensuel: [113200, 111900, 110600, 114400, 109100, 112300, 104900, 102700, 108800, 108000, 110800, 99600],
    tauxHorairePayeesMensuel:   [14.86, 14.94, 14.27, 15.65, 15.19, 15.93, 15.50, 16.35, 14.64, 14.08, 14.75, 13.37],
    tauxHoraireReellesMensuel:  [15.49, 15.58, 14.88, 16.32, 15.85, 16.64, 16.11, 17.00, 15.26, 14.67, 15.39, 13.93],
    tauxHorairePointeesMensuel: [15.79, 15.89, 15.17, 16.65, 16.19, 16.99, 16.44, 17.35, 15.57, 14.96, 15.70, 14.21],
    tauxAbsenteismeMensuel: [6.28, 8.19, 9.57, 10.55, 9.98, 10.69, 3.28, 3.59, 8.17, 8.26, 6.08, 6.66],
    joursAbsenceMensuels: [74.5, 90.4, 104.3, 110.7, 100.6, 107.2, 40.3, 43.8, 89.6, 90.2, 68.4, 68.6],
    effectifTotal: 55,
    deltaSousEmploiMensuel: [450, 450, 460, 440, 440, 440, 390, 360, 440, 450, 450, 440],
    masseSalarialeMensuelle: [86800, 86800, 85400, 89100, 86400, 89800, 84000, 83600, 86200, 84700, 87400, 84200],
    provisionCPMensuelle: [9433, 9325, 9208, 9542, 9083, 9358, 8742, 8558, 9067, 9000, 9233, 8300],
    // HC/HS/Fillon mensuels agrégés (pour comparaison)
    heuresCompMensuelles:  [97, 90, 103, 86, 82, 75, 69, 62, 94, 100, 116, 108],
    montantCompMensuels:   [1215, 1130, 1295, 1078, 1020, 937, 856, 768, 1179, 1252, 1462, 1366],
    heuresSuppMensuelles:  [83, 76, 88, 72, 66, 61, 52, 46, 80, 86, 97, 88],
    montantSuppMensuels:   [1272, 1166, 1362, 1098, 1012, 930, 800, 690, 1229, 1314, 1505, 1362],
    allegementFillonMensuel: [7080, 6870, 7160, 6560, 6350, 6290, 6060, 5720, 6740, 6930, 7320, 7520],
    perteFillonMensuel: [260, 230, 290, 220, 205, 196, 170, 145, 252, 270, 310, 292],
    moisLabels: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
                 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
    moisLabelsShort: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun',
                      'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc']
};

// ===== MAP ANNÉES pour accès dynamique =====
const bdeseParAnnee = {
    '2025': bdese2025,
    '2024': bdese2024,
    '2023': bdese2023
};

// Fonction utilitaire : récupérer une valeur mensuelle pour {année, moisIndex}
function getMonthValue(key, annee, moisIndex) {
    var ds = bdeseParAnnee[annee];
    if (!ds || !ds[key]) return null;
    return ds[key][moisIndex];
}

// ===== COUCHE D'AGRÉGATION MULTI-MOIS =====

// Énumère tous les mois d'une plage (start inclus, end inclus), gère l'inter-années
function enumerateMonths(startAnnee, startMois, endAnnee, endMois) {
    var months = [];
    var y = parseInt(startAnnee);
    var m = startMois;
    var yEnd = parseInt(endAnnee);
    var mEnd = endMois;
    while (y < yEnd || (y === yEnd && m <= mEnd)) {
        if (bdeseParAnnee[String(y)]) {
            months.push({ annee: String(y), mois: m });
        }
        m++;
        if (m > 11) { m = 0; y++; }
    }
    return months;
}

// Mode d'agrégation par clé de données
var AGGREGATION_MODES = {
    // SUM : quantités additives (heures, coûts, montants, jours, flux)
    'heuresPayeesMensuelles':      'sum',
    'heuresReellesMensuelles':     'sum',
    'heuresPointeesMensuelles':    'sum',
    'coutGlobalMensuel':           'sum',
    'heuresCompMensuelles':        'sum',
    'montantCompMensuels':         'sum',
    'heuresSuppMensuelles':        'sum',
    'montantSuppMensuels':         'sum',
    'allegementFillonMensuel':     'sum',
    'perteFillonMensuel':          'sum',
    'joursAbsenceMensuels':        'sum',
    'deltaSousEmploiMensuel':      'sum',
    'masseSalarialeMensuelle':     'sum',
    'provisionCPMensuelle':        'sum',
    'cahtMensuel':                 'sum',
    'embaucheMensuelles':          'sum',
    'departsMensuels':             'sum',
    'arretsMaladieMensuels':       'sum',

    // AVG : taux, ratios (moyennes sur la période)
    'tauxHorairePayeesMensuel':    'avg',
    'tauxHoraireReellesMensuel':   'avg',
    'tauxHorairePointeesMensuel':  'avg',
    'tauxAbsenteismeMensuel':      'avg',

    // LAST : valeurs stock / snapshot (effectif en fin de période)
    'effectifsMensuels':           'last'
};

// Agrège une valeur sur une plage de mois
function getRangeValue(key, startAnnee, startMois, endAnnee, endMois) {
    var months = enumerateMonths(startAnnee, startMois, endAnnee, endMois);
    var mode = AGGREGATION_MODES[key] || 'sum';
    var values = [];
    for (var i = 0; i < months.length; i++) {
        var v = getMonthValue(key, months[i].annee, months[i].mois);
        if (v !== null && v !== undefined) values.push(v);
    }
    if (values.length === 0) return null;

    if (mode === 'sum') {
        return values.reduce(function(a, b) { return a + b; }, 0);
    } else if (mode === 'avg') {
        return values.reduce(function(a, b) { return a + b; }, 0) / values.length;
    } else if (mode === 'last') {
        return values[values.length - 1];
    }
    return null;
}

// Wrapper avec objet range {anneeDebut, moisDebut, anneeFin, moisFin}
function getRangeVal(key, range) {
    return getRangeValue(key, range.anneeDebut, range.moisDebut, range.anneeFin, range.moisFin);
}

function isRangeSingleMonth(range) {
    return range.anneeDebut === range.anneeFin && range.moisDebut === range.moisFin;
}

function rangeMonthCount(range) {
    return enumerateMonths(range.anneeDebut, range.moisDebut, range.anneeFin, range.moisFin).length;
}

// Navigation
function navigateTo(page) {
    window.location.href = page;
}

// Modal
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// Historique
function showHistorique(titre) {
    showModal('historiqueModal');
    const modalHeader = document.querySelector('#historiqueModal h2');
    if (modalHeader) {
        modalHeader.textContent = `Historique annuel 2025 - ${titre}`;
    }
}

// Export Excel (simulation)
function exportToExcel(type) {
    alert(`Export Excel "${type}" - Fonctionnalité disponible dans le développement final`);
}

// Calculs
function calculerTauxHoraire(cout, heures) {
    return (cout / heures).toFixed(2);
}

function calculerRatioHCR(masse, ca) {
    return ((masse / ca) * 100).toFixed(2);
}

function getRatioStatus(ratio) {
    if (ratio <= 28) return 'excellent';
    if (ratio <= 30) return 'target';
    if (ratio <= 32) return 'warning';
    return 'alert';
}

// Format nombre
function formatEuro(valeur) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
    }).format(valeur);
}

function formatNumber(valeur) {
    return new Intl.NumberFormat('fr-FR').format(valeur);
}

// Variations
function calcVariation(newVal, oldVal) {
    return newVal - oldVal;
}

function calcVariationPct(newVal, oldVal) {
    if (oldVal === 0) return newVal === 0 ? 0 : 100;
    return ((newVal - oldVal) / Math.abs(oldVal)) * 100;
}

function getVariationColor(value, invertedLogic) {
    if (value === 0) return 'var(--text-muted)';
    if (invertedLogic) {
        return value > 0 ? '#dc3545' : '#28a745';
    }
    return value > 0 ? '#28a745' : '#dc3545';
}

// Trimestres
function getTrimestreMonths(trimestre) {
    const map = {
        'T1': [0, 1, 2],
        'T2': [3, 4, 5],
        'T3': [6, 7, 8],
        'T4': [9, 10, 11]
    };
    return map[trimestre] || [9, 10, 11];
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    console.log('Tableau Main-d\'Œuvre chargé — Données BDESE 2025');
});
