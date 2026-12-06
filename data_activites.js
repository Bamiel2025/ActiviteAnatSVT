/**
 * DONNÉES PÉDAGOGIQUES COMPLÈTES — ACTIVITÉS SVT CYCLE 4 (5e, 4e, 3e)
 * Généré automatiquement (corrigés enseignants chiffrés XOR + Base64).
 */
(function (global) {
  'use strict';

  function decodeLockedCorrige(b64, code) {
    try {
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      const key = new TextEncoder().encode(String(code || ''));
      if (!key.length) return null;
      for (let i = 0; i < bin.length; i++) {
        bytes[i] = bin.charCodeAt(i) ^ key[i % key.length];
      }
      const txt = new TextDecoder().decode(bytes);
      const parsed = JSON.parse(txt);
      if (parsed && typeof parsed.traceEcrite === 'string') return parsed;
      return null;
    } catch {
      return null;
    }
  }

  global.SVT_DATA = {
    ACTIVITIES: {
  "A5E": {
    "id": "A5E",
    "niveau": "5e",
    "niveauClass": "lvl-5e",
    "titre": "Effort physique : comment poumons, cœur et vaisseaux approvisionnent-ils les muscles ?",
    "titreCourt": "Effort physique & système cardio-respiratoire",
    "boTag": "BO Cycle 4 (5e) · Thème 3 : Le corps humain et la santé",
    "image": "./img/a5e.jpg",
    "imageCaption": "Illustration pédagogique : coopération des poumons, du cœur, des vaisseaux sanguins et des muscles de la jambe lors d'une course.",
    "hook": "En 1971, un collégien courait en moyenne <strong>600 mètres en 3 minutes</strong> ; aujourd'hui, il lui faut <strong>4 minutes</strong> pour la même distance — soit <strong>25 % de perte d'endurance</strong> en 40 ans. L'ANSES alerte : les <strong>deux tiers (66 %) des 11–17 ans</strong> cumulent trop peu d'activité physique (&lt; 60 min/jour recommandées par l'OMS) et trop de temps d'écran.",
    "hookSource": "Sources : Fédération Française de Cardiologie (FFC, 2021) ; ANSES (alerte 11–17 ans) ; OMS (recommandations 5–17 ans).",
    "problematique": "Comment les poumons, le cœur et les vaisseaux sanguins coopèrent-ils pour approvisionner les muscles en dioxygène et en glucose lors d'un effort physique, et comment l'entraînement améliore-t-il ces capacités ?",
    "misconception": "« L'air que l'on respire voyage directement des poumons jusqu'au cœur ou jusqu'aux muscles par des tuyaux, ou bien le cœur fabrique lui-même le dioxygène. »",
    "rupture": "L'air ne quitte jamais les voies respiratoires : il s'arrête dans des sacs microscopiques clos, les <strong>alvéoles pulmonaires</strong>. Seul le <strong>dioxygène (O₂)</strong> traverse leur paroi ultra-fine (&lt; 1 µm) pour passer dans le <strong>sang</strong>, mis en mouvement en circuit fermé par le cœur cloisonné jusqu'aux capillaires des muscles.",
    "vocabulaire": [
      {
        "mot": "Alvéole pulmonaire",
        "def": "Sac microscopique (paroi < 1 µm) à l'extrémité des bronchioles, entouré de capillaires, où l'O₂ de l'air passe dans le sang et le CO₂ quitte le sang."
      },
      {
        "mot": "Capillaire sanguin",
        "def": "Vaisseau sanguin microscopique reliant artères et veines dans les organes, lieu des échanges de gaz (O₂, CO₂) et de nutriments (glucose)."
      },
      {
        "mot": "Artère / Veine",
        "def": "Une artère conduit le sang du cœur vers un organe ; une veine ramène le sang d'un organe vers le cœur."
      },
      {
        "mot": "Débit cardiaque",
        "def": "Volume de sang éjecté par le cœur en 1 minute (en L/min) : Fréquence cardiaque × Volume d'éjection systolique."
      },
      {
        "mot": "Glucose",
        "def": "Nutriment (sucre) transporté par le sang et prélevé avec l'O₂ par les muscles pour libérer l'énergie nécessaire à la contraction."
      }
    ],
    "docs": [
      {
        "id": "doc1",
        "badge": "Document 1 · Mesures physiologiques",
        "titre": "Échanges au niveau d'un muscle (Repos vs Effort intense)",
        "lead": "Pour comprendre ce dont un muscle a besoin pour se contracter, on mesure la composition de 100 mL de sang qui y entre (artère) et qui en sort (veine), ainsi que le débit sanguin musculaire.",
        "chartKey": "svg5eEchangesMuscle",
        "tableHtml": "\n          <table class=\"doc-table\">\n            <thead><tr><th>Pour 100 mL de sang</th><th>État</th><th>Sang entrant (artère)</th><th>Sang sortant (veine)</th><th>Bilan des échanges</th></tr></thead>\n            <tbody>\n              <tr><td><strong>Dioxygène (O₂)</strong></td><td>Repos / <strong>Effort</strong></td><td>20 mL / 20 mL</td><td>15 mL / <strong>11 mL</strong></td><td>5 mL → <strong>9 mL prélevés</strong></td></tr>\n              <tr><td><strong>Glucose</strong></td><td>Repos / <strong>Effort</strong></td><td>90 mg / 85 mg</td><td>80 mg / <strong>40 mg</strong></td><td>10 mg → <strong>45 mg prélevés (×4,5)</strong></td></tr>\n              <tr><td><strong>Dioxyde de carbone (CO₂)</strong></td><td>Repos / <strong>Effort</strong></td><td>49 mL / 49 mL</td><td>53 mL / <strong>58 mL</strong></td><td>4 mL → <strong>9 mL rejetés</strong></td></tr>\n              <tr><td><strong>Débit sanguin des muscles</strong></td><td>Repos / <strong>Effort</strong></td><td colspan=\"2\">Recrutement des capillaires : 5–10 % → <strong>~100 % ouverts</strong></td><td>0,8 L/min → <strong>16,5 L/min (×20,6)</strong></td></tr>\n            </tbody>\n          </table>",
        "source": "Sources : Fiches SVT Cycle 4 (Éduscol / Académie de Guyane) ; P. Balducci, Lepape-Info (2020)."
      },
      {
        "id": "doc2",
        "badge": "Document 2 · Données DNB 2018",
        "titre": "Adaptations cardio-respiratoires à l'effort et effet de l'entraînement",
        "lead": "À gauche, l'évolution de la ventilation et de la consommation d'O₂ du repos à l'effort intense. À droite, les mesures cardiaques du sujet officiel du Brevet (DNB Sept. 2018) chez deux personnes courant à 16 km/h.",
        "chartKey": "svg5eCardioRespi",
        "tableHtml": "",
        "source": "Sources : Sujet officiel DNB SVT Métropole (Septembre 2018, Doc 4) ; Éduscol Cycle 4."
      },
      {
        "id": "doc3",
        "badge": "Document 3 · Anatomie & Lien 3D",
        "titre": "Alvéoles pulmonaires et double circulation sanguine en circuit fermé",
        "lead": "Nos poumons comptent environ <strong>500 à 600 millions d'alvéoles</strong> représentant une immense surface d'échange de <strong>80 à 100 m²</strong> pour une barrière alvéolo-capillaire de seulement <strong>0,2 à 0,4 µm</strong> (&lt; 1 µm). Le cœur est un muscle creux à <strong>4 cavités</strong> séparées en un <strong>cœur droit</strong> et un <strong>cœur gauche</strong> étanches (empêchant tout mélange de sang) avec des valvules imposant un sens unique :",
        "chartKey": null,
        "tableHtml": "\n          <table class=\"doc-table\">\n            <thead><tr><th>Étape du trajet fermé</th><th>Organes / Vaisseaux (à observer en 3D)</th><th>Composition du sang</th></tr></thead>\n            <tbody>\n              <tr><td><strong>1. Poumons (alvéoles)</strong></td><td>Trachée, bronches, 5 lobes pulmonaires</td><td>Charge en O₂ (15→20 mL), rejet de CO₂ (54→49 mL)</td></tr>\n              <tr><td><strong>2. Cœur gauche → Artères</strong></td><td>Veines pulmonaires → Cœur gauche → Aorte → Artère fémorale</td><td>Sang <strong>riche en O₂</strong> (rouge) propulsé vers le muscle</td></tr>\n              <tr><td><strong>3. Capillaires du muscle</strong></td><td>Muscle quadriceps (recrutement jusqu'à 100 % à l'effort)</td><td>Distribution O₂ + glucose, récupération du déchet CO₂</td></tr>\n              <tr><td><strong>4. Veines → Cœur droit</strong></td><td>Veine fémorale → Veine cave → Cœur droit → Artères pulmonaires</td><td>Sang <strong>pauvre en O₂</strong> (bleu) renvoyé vers les poumons</td></tr>\n            </tbody>\n          </table>",
        "callout3d": {
          "text": "Observe le trajet réel en 3D : Poumons → Cœur cloisonné → Aorte & Artère fémorale → Muscle quadriceps !",
          "btn": "Ouvrir le modèle 3D ciblé (5e)",
          "presetIndex": 1
        },
        "source": "Sources : Laboratoire PMC — École polytechnique (2021) ; Éduscol Anatomie/Histologie (2019) ; Modèle 3D découpé d'Easy Anat."
      }
    ],
    "questionsGuidees": [
      {
        "id": "q1",
        "verb": "Relever & comparer (Doc 1)",
        "label": "Q1 — Compare les échanges (O₂, glucose, CO₂) et le débit sanguin au niveau d'un muscle au repos et à l'effort en citant des valeurs précises."
      },
      {
        "id": "q2",
        "verb": "Expliquer (Doc 2)",
        "label": "Q2 — Explique comment la respiration et le cœur s'adaptent à l'effort, puis montre en quoi l'entraînement améliore le débit cardiaque à 16 km/h."
      },
      {
        "id": "q3",
        "verb": "Relier & conclure (Doc 3 + 3D)",
        "label": "Q3 — Décris le trajet du dioxygène depuis les alvéoles pulmonaires jusqu'au muscle quadriceps (en précisant le rôle du cœur gauche, du cœur droit, des artères et des veines) et conclus sur l'intérêt de l'activité physique."
      }
    ],
    "tacheComplexe": "Un camarade affirme que « quand on court, l'air va directement dans le cœur et les muscles, et les sportifs sont meilleurs parce que leur cœur bat plus vite ». À l'aide des Documents 1 à 3 et du modèle 3D, rédige une réponse argumentée et chiffrée expliquant comment poumons, cœur et vaisseaux approvisionnent réellement les muscles à l'effort et pourquoi l'entraînement renforce l'endurance.",
    "coupsDePouce": [
      "<strong>Niveau 1 (Méthode) :</strong> Organise ta réponse en 3 temps : 1) Besoins du muscle (Doc 1), 2) Adaptations respiratoires & cardiaques + entraînement (Doc 2), 3) Passage alvéoles → sang → double circulation observée en 3D (Doc 3).",
      "<strong>Niveau 2 (Chiffres clés à mobiliser) :</strong> Doc 1 : O₂ (5 → 9 mL), glucose (10 → 45 mg), CO₂ (4 → 9 mL), débit musculaire (0,8 → 16,5 L/min). Doc 2 : 27,2 L/min (entraîné) vs 19,8 L/min (non entraîné). Doc 3 : 80–100 m², paroi < 1 µm.",
      "<strong>Niveau 3 (Connecteurs & amorces) :</strong> « D'après le Doc 1, à l'effort le muscle prélève davantage de… car… », « Alors que le coureur non entraîné atteint…, le sportif entraîné… donc… », « C'est pourquoi pratiquer 60 min d'activité physique… »."
    ],
    "checklist": [
      "J'ai cité des valeurs chiffrées du Doc 1 (O₂, glucose, CO₂ ou débit musculaire).",
      "J'ai comparé les capacités cardiaques d'une personne entraînée et non entraînée (Doc 2).",
      "J'ai expliqué le passage de l'O₂ par les alvéoles puis le trajet cœur gauche / artères / muscle / veines / cœur droit.",
      "J'ai rédigé au moins 2 phrases complètes reliées par au moins 2 connecteurs logiques."
    ],
    "viewer3d": {
      "glbUrl": "./models/a5e_cardio_respi.glb",
      "boneGroup": "squelette",
      "defaultBoneOpacity": 0.16,
      "frontOrganToggle": {
        "group": "poumons",
        "label": "Poumons translucides (voir cœur & bronches)"
      },
      "groups": [
        {
          "id": "poumons",
          "label": "Poumons & bronches",
          "color": "#df8c90"
        },
        {
          "id": "coeur",
          "label": "Cœur (4 cavités)",
          "color": "#8f1d1d"
        },
        {
          "id": "arteres",
          "label": "Artères (aorte / pulm.)",
          "color": "#c82333"
        },
        {
          "id": "veines",
          "label": "Veines (caves / pulm.)",
          "color": "#2552b8"
        },
        {
          "id": "muscles",
          "label": "Diaphragme & Quadriceps",
          "color": "#a83c36"
        },
        {
          "id": "squelette",
          "label": "Repères osseux (X)",
          "color": "#d8ceb8"
        }
      ],
      "legend": [
        {
          "color": "#c82333",
          "text": "Sang riche en O₂ (veines pulm., cœur G, aorte, artère fémorale)"
        },
        {
          "color": "#2552b8",
          "text": "Sang pauvre en O₂ (veine fémorale, veine cave, cœur D, artère pulm.)"
        },
        {
          "color": "#df8c90",
          "text": "Poumons (5 lobes, ~500–600 millions d'alvéoles)"
        },
        {
          "color": "#a83c36",
          "text": "Muscles actifs (diaphragme + quadriceps droit)"
        }
      ],
      "presets": [
        {
          "icon": "🏃",
          "label": "Circuit complet (Poumons → Muscle)",
          "sub": "Vue d'ensemble thorax → cuisse",
          "camPos": [
            0.34,
            0.94,
            2.22
          ],
          "camTarget": [
            -0.02,
            0.86,
            0.02
          ],
          "boneOpacity": 0.16,
          "translucentGroups": [],
          "noteTitle": "Coopération poumons – cœur – vaisseaux – muscle",
          "note": "Cette vue ciblée ne conserve que les organes utiles à l'effort : les poumons, le cœur, l'aorte et les veines descendant jusqu'au quadriceps droit."
        },
        {
          "icon": "❤️",
          "label": "Cœur & Double circulation",
          "sub": "Poumons translucides",
          "camPos": [
            0.16,
            1.32,
            0.56
          ],
          "camTarget": [
            0.01,
            1.29,
            0.02
          ],
          "boneOpacity": 0.06,
          "translucentGroups": [
            "poumons"
          ],
          "highlightGroups": [
            "coeur",
            "arteres",
            "veines"
          ],
          "noteTitle": "Pompe double cloisonnée (Cœur gauche / Cœur droit)",
          "note": "En rendant les poumons translucides, observe les vaisseaux rouges (sang oxygéné : veines pulmonaires → cœur gauche → aorte) et bleus (sang pauvre en O₂ : veines caves → cœur droit → tronc pulmonaire)."
        },
        {
          "icon": "🫁",
          "label": "Poumons, Bronches & Diaphragme",
          "sub": "Ventilation & alvéoles",
          "camPos": [
            0.06,
            1.34,
            0.72
          ],
          "camTarget": [
            0,
            1.31,
            0
          ],
          "boneOpacity": 0.12,
          "translucentGroups": [],
          "highlightGroups": [
            "poumons",
            "muscles"
          ],
          "noteTitle": "Surface d'échange respiratoire (~80–100 m²)",
          "note": "L'air inspiré descend par la trachée et les bronches jusqu'aux lobes pulmonaires, actionnés par la contraction du diaphragme juste en dessous."
        },
        {
          "icon": "🦵",
          "label": "Muscle quadriceps & Vaisseaux",
          "sub": "Approvisionnement local",
          "camPos": [
            -0.36,
            0.76,
            0.84
          ],
          "camTarget": [
            -0.09,
            0.7,
            0.02
          ],
          "boneOpacity": 0.24,
          "translucentGroups": [],
          "highlightGroups": [
            "muscles",
            "arteres",
            "veines"
          ],
          "noteTitle": "Arrivée du sang au muscle en activité",
          "note": "L'artère fémorale apporte le sang riche en O₂ et glucose au quadriceps ; la veine fémorale évacue le sang appauvri en O₂ et enrichi en CO₂."
        }
      ]
    },
    "lockedCorrigeB64": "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"
  },
  "A4E": {
    "id": "A4E",
    "niveau": "4e",
    "niveauClass": "lvl-4e",
    "titre": "Digestion des aliments, absorption intestinale et rôle du microbiote",
    "titreCourt": "Digestion, absorption & microbiote intestinal",
    "boTag": "BO Cycle 4 (4e) · Thème 3 : Le corps humain et la santé",
    "image": "./img/a4e.jpg",
    "imageCaption": "Illustration pédagogique : du bol alimentaire riche en fibres jusqu'à l'absorption intestinale et au microbiote du côlon.",
    "hook": "En France, le projet scientifique <strong>« Le French Gut » (INRAE)</strong> collecte les données de <strong>100 000 volontaires</strong> pour cartographier notre microbiote intestinal. Selon l'INRAE et l'Inserm, une alimentation trop riche en produits <strong>ultra-transformés</strong> et pauvre en <strong>fibres végétales</strong> appauvrit la diversité de ces milliards de bactéries pourtant essentielles à notre santé.",
    "hookSource": "Sources : INRAE (« Le French Gut », 2022–2025) ; Inserm (Dossier Microbiote intestinal).",
    "problematique": "Comment les aliments solides sont-ils transformés en nutriments capables de passer dans le sang, et quel rôle joue notre microbiote intestinal dans la digestion et la santé ?",
    "misconception": "« Les aliments passent directement de l'estomac dans le sang, et toutes les bactéries présentes dans notre intestin sont des microbes dangereux qui rendent malade. »",
    "rupture": "Les aliments doivent être découpés chimiquement par des <strong>enzymes digestives</strong> en petits <strong>nutriments solubles</strong> qui traversent la paroi de l'<strong>intestin grêle</strong> (~30 m²). Dans le côlon, nos ~10¹³ micro-organismes (microbiote) vivent en <strong>symbiose</strong> bénéfique avec nous.",
    "vocabulaire": [
      {
        "mot": "Enzyme digestive",
        "def": "Molécule biologique contenue dans les sucs digestifs (salive, estomac, pancréas) qui accélère à 37 °C le découpage chimique des aliments en nutriments."
      },
      {
        "mot": "Nutriment",
        "def": "Petite molécule soluble issue de la digestion (ex. glucose, acides aminés) capable de traverser la paroi intestinale pour passer dans le sang."
      },
      {
        "mot": "Absorption intestinale",
        "def": "Passage des nutriments de l'intérieur de l'intestin grêle vers le sang des capillaires (puis vers la veine porte hépatique)."
      },
      {
        "mot": "Villosité intestinale",
        "def": "Repli microscopique de la paroi interne de l'intestin grêle, portant des microvillosités et un réseau de capillaires, qui démultiplie la surface d'absorption."
      },
      {
        "mot": "Microbiote intestinal",
        "def": "Ensemble des ~10¹³ micro-organismes (bactéries, levures…) hébergés surtout dans le côlon, fermentant les fibres et protégeant notre organisme."
      }
    ],
    "docs": [
      {
        "id": "doc1",
        "badge": "Document 1 · Démarche expérimentale",
        "titre": "De Spallanzani (1783) à l'action enzymatique de l'amylase à 37 °C",
        "lead": "En <strong>1783</strong>, Lazzaro Spallanzani montre que des morceaux de viande placés à 37 °C dans du <strong>suc gastrique</strong> se liquéfient en quelques heures, contrairement au témoin placé dans de l'eau. En classe, on réalise l'expérience moderne avec de l'<strong>amidon</strong> (grosse molécule du pain) et de l'<strong>amylase salivaire</strong> :",
        "chartKey": "svg4eEnzymes",
        "tableHtml": "",
        "source": "Sources : L. Spallanzani (1783) ; Protocole expérimental SVT Cycle 4 (BO n° 31 du 30 juillet 2020 / Éduscol)."
      },
      {
        "id": "doc2",
        "badge": "Document 2 · Mesures & Anatomie",
        "titre": "Surface d'absorption de l'intestin grêle et enrichissement du sang",
        "lead": "En 2014, les chercheurs <strong>Helander &amp; Fändriks</strong> ont remesuré précisément la surface interne de l'intestin grêle (~30 m² au lieu des 200 m² autrefois estimés). Les dosages sanguins avant et après le passage dans l'intestin grêle révèlent l'absorption directe des nutriments :",
        "chartKey": "svg4eAbsorption",
        "tableHtml": "",
        "callout3d": {
          "text": "Visualise en 3D la veine mésentérique supérieure et la veine porte qui transportent le glucose de l'intestin grêle vers le foie !",
          "btn": "Voir la voie d'absorption en 3D",
          "presetIndex": 2
        },
        "source": "Sources : Helander & Fändriks (2014), Scand. J. Gastroenterol. ; Dosages sanguins SVT Cycle 4."
      },
      {
        "id": "doc3",
        "badge": "Document 3 · Microbiote & Recherche",
        "titre": "Un écosystème de 10¹³ micro-organismes allié de notre santé",
        "lead": "Notre côlon abrite environ <strong>10¹³ micro-organismes</strong> (pour une masse de <strong>1 à 2 kg</strong>). Pour comprendre leur rôle, des chercheurs (Inserm / INRAE / CNRS) comparent des <strong>souris axéniques</strong> (élevées sans aucun microbiote) à des souris conventionnelles :",
        "chartKey": null,
        "tableHtml": "\n          <table class=\"doc-table\">\n            <thead><tr><th>Fonction étudiée</th><th>Chez les souris axéniques (sans microbiote)</th><th>Chez les souris / humains avec microbiote</th></tr></thead>\n            <tbody>\n              <tr><td><strong>Fibres végétales</strong></td><td>Non digérées par les enzymes de l'hôte, éliminées telles quelles</td><td><strong>Fermentation</strong> en acides gras à chaîne courte (<strong>AGCC</strong>) nourrissant la paroi du côlon</td></tr>\n              <tr><td><strong>Vitamines</strong></td><td>Carences fréquentes si non supplémentées</td><td><strong>Synthèse de vitamine K</strong> et de <strong>vitamines du groupe B</strong></td></tr>\n              <tr><td><strong>Protection / Immunité</strong></td><td>Muqueuse intestinale amincie, colonisation rapide par pathogènes</td><td><strong>Effet barrière</strong> contre les bactéries pathogènes et maturation immunitaire</td></tr>\n            </tbody>\n          </table>",
        "source": "Sources : Inserm (Dossier Microbiote intestinal) ; INRAE / CNRS (expériences souris axéniques)."
      }
    ],
    "questionsGuidees": [
      {
        "id": "q1",
        "verb": "Interpréter (Doc 1)",
        "label": "Q1 — Compare les tubes A et B (graphique + tests chimiques) pour expliquer le rôle des enzymes digestives dans la transformation des aliments."
      },
      {
        "id": "q2",
        "verb": "Mettre en relation (Doc 2 + 3D)",
        "label": "Q2 — Montre à partir des mesures de glucose sanguin et des caractéristiques de l'intestin grêle (~30 m²) comment s'effectue l'absorption intestinale jusqu'au foie."
      },
      {
        "id": "q3",
        "verb": "Argumenter (Doc 3)",
        "label": "Q3 — Explique trois rôles bénéfiques du microbiote intestinal (dans le côlon) et justifie l'intérêt d'une alimentation riche en fibres."
      }
    ],
    "tacheComplexe": "Un élève affirme : « L'estomac digère et envoie directement la nourriture dans le sang, et il faudrait éliminer toutes les bactéries de notre intestin ». À l'aide des Documents 1 à 3 et du modèle 3D, rédige une synthèse scientifique expliquant les étapes de la digestion enzymatique, l'absorption intestinale et les rôles essentiels du microbiote.",
    "coupsDePouce": [
      "<strong>Niveau 1 (Méthode) :</strong> Traite dans l'ordre : 1) Action des enzymes (Doc 1 : témoin vs amylase à 37 °C), 2) Absorption dans l'intestin grêle (Doc 2 + 3D : villosités, ~30 m², veine porte), 3) Symbiose avec le microbiote du côlon (Doc 3).",
      "<strong>Niveau 2 (Repères clés) :</strong> Amidon (1 → 0 g/L) → sucres simples (Fehling rouge brique) ; Intestin grêle : plis (×1,6) + villosités/microvillosités (×60–120) ≈ 30 m² ; glucose sanguin : 0,9–1,0 → 1,3–2,0 g/L ; microbiote : ~10¹³, fibres → AGCC, vitamines K/B, effet barrière.",
      "<strong>Niveau 3 (Amorces & connecteurs) :</strong> « Alors que dans le tube témoin l'amidon reste à…, en présence d'amylase… donc… », « Grâce aux villosités et aux capillaires de l'intestin grêle…, c'est pourquoi le glucose passe de… à… », « De plus, le microbiote du côlon… »."
    ],
    "checklist": [
      "J'ai expliqué le rôle chimique des enzymes (ex. amylase) à partir du témoin et du tube test.",
      "J'ai cité la surface d'absorption (~30 m²), les villosités et l'enrichissement du sang dans la veine porte (0,9–1,0 → 1,3–2,0 g/L).",
      "J'ai présenté au moins 2 rôles bénéfiques du microbiote (fermentation des fibres/AGCC, vitamines K/B, effet barrière).",
      "J'ai structuré mes phrases complètes avec au moins 2 connecteurs logiques."
    ],
    "viewer3d": {
      "glbUrl": "./models/a4e_digestion.glb",
      "boneGroup": "squelette",
      "defaultBoneOpacity": 0.14,
      "frontOrganToggle": {
        "group": "glandes",
        "label": "Foie & glandes translucides (voir veine porte)"
      },
      "groups": [
        {
          "id": "tube",
          "label": "Tube digestif",
          "color": "#d88670"
        },
        {
          "id": "glandes",
          "label": "Glandes (Foie, Pancréas, Salive)",
          "color": "#8f3424"
        },
        {
          "id": "absorption",
          "label": "Veine porte & mésentériques",
          "color": "#2552b8"
        },
        {
          "id": "arteres_dig",
          "label": "Artères digestives",
          "color": "#c82333"
        },
        {
          "id": "squelette",
          "label": "Repères osseux (X)",
          "color": "#d8ceb8"
        }
      ],
      "legend": [
        {
          "color": "#d88670",
          "text": "Tube digestif : langue, œsophage, estomac, intestin grêle, côlon"
        },
        {
          "color": "#76251b",
          "text": "Foie + Vésicule biliaire (vert) + Pancréas (beige)"
        },
        {
          "color": "#2552b8",
          "text": "Veines mésentériques & Veine porte hépatique (nutriments → foie)"
        },
        {
          "color": "#c82333",
          "text": "Artères digestives (sang entrant : 0,9–1,0 g/L glucose)"
        }
      ],
      "presets": [
        {
          "icon": "🍎",
          "label": "Appareil digestif complet",
          "sub": "De la bouche au côlon",
          "camPos": [
            0.24,
            1.22,
            1.48
          ],
          "camTarget": [
            0,
            1.18,
            0.02
          ],
          "boneOpacity": 0.14,
          "translucentGroups": [],
          "noteTitle": "Tube digestif continu + glandes annexes",
          "note": "Les aliments parcourent le tube digestif (bouche → œsophage → estomac → intestin grêle → côlon), mais ne passent jamais à l'intérieur du foie ni du pancréas : ces glandes y déversent leurs sucs."
        },
        {
          "icon": "🧪",
          "label": "Carrefour enzymatique",
          "sub": "Estomac, Foie, Vésicule, Pancréas",
          "camPos": [
            0.1,
            1.18,
            0.62
          ],
          "camTarget": [
            0,
            1.16,
            0.03
          ],
          "boneOpacity": 0.05,
          "translucentGroups": [],
          "highlightGroups": [
            "tube",
            "glandes"
          ],
          "noteTitle": "Sucs gastrique, biliaire et pancréatique",
          "note": "Clique sur l'estomac, le foie, la vésicule biliaire (en vert) et le pancréas derrière l'estomac pour découvrir leur rôle dans le découpage chimique des aliments."
        },
        {
          "icon": "🩸",
          "label": "Voie de l'absorption (Veine porte)",
          "sub": "Foie translucide · Intestin → Foie",
          "camPos": [
            0.18,
            1.1,
            0.62
          ],
          "camTarget": [
            -0.01,
            1.09,
            0.03
          ],
          "boneOpacity": 0.04,
          "translucentGroups": [
            "glandes"
          ],
          "highlightGroups": [
            "absorption",
            "arteres_dig",
            "tube"
          ],
          "noteTitle": "Du glucose de l'intestin grêle vers la veine porte hépatique",
          "note": "En rendant le foie translucide, observe la veine mésentérique supérieure collecter le sang enrichi en nutriments (1,3–2,0 g/L de glucose) dans l'intestin grêle et le conduire au foie par la veine porte !"
        },
        {
          "icon": "🦠",
          "label": "Gros intestin (Côlon) & Microbiote",
          "sub": "Fermentation des fibres",
          "camPos": [
            0.05,
            1.01,
            0.76
          ],
          "camTarget": [
            0,
            0.99,
            0.02
          ],
          "boneOpacity": 0.1,
          "translucentGroups": [],
          "highlightGroups": [
            "tube"
          ],
          "noteTitle": "Le côlon : refuge de ~10¹³ micro-organismes",
          "note": "Autour de l'intestin grêle, le côlon (ascendant, transverse, descendant, sigmoïde) réabsorbe l'eau et héberge l'essentiel du microbiote qui fermente les fibres."
        }
      ]
    },
    "lockedCorrigeB64": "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"
  },
  "A3E": {
    "id": "A3E",
    "niveau": "3e",
    "niveauClass": "lvl-3e",
    "titre": "Défenses immunitaires, ganglions lymphatiques et mémoire vaccinale",
    "titreCourt": "Immunité, ganglions & mémoire vaccinale",
    "boTag": "BO Cycle 4 (3e) · Thème 3 : Le corps humain et la santé",
    "image": "./img/a3e.jpg",
    "imageCaption": "Illustration pédagogique : ganglions lymphatiques activés dans le cou et le thorax, et anticorps neutralisant un agent pathogène.",
    "hook": "Lors d'une angine ou après une vaccination, on sent souvent de petites « boules » gonfler dans le cou ou sous le bras : ce sont nos <strong>ganglions lymphatiques</strong>. En France (bilans 2024–2025 de <strong>Santé publique France</strong>), la rougeole repart car la couverture à <strong>2 doses</strong> reste sous le seuil d'immunité collective de <strong>95 %</strong>, tandis que les rappels <strong>DTP</strong> chutent de &gt; 95 % chez le nourrisson à <strong>~50 % à 65 ans</strong> et <strong>34 % à 85 ans</strong>.",
    "hookSource": "Sources : Santé publique France (bilans couverture vaccinale ROR / HPV / DTP 2024–2025) ; Ameli.fr ; Inserm.",
    "problematique": "Comment les organes lymphoïdes et les anticorps assurent-ils une défense spécifique contre les micro-organismes pathogènes, et comment la vaccination entraîne-t-elle une mémoire immunitaire durable ?",
    "misconception": "« Un vaccin contient un médicament qui tue directement les microbes quand on est malade (et les antibiotiques peuvent soigner un virus comme une angine virale). »",
    "rupture": "Le vaccin est un outil de <strong>prévention</strong> : il injecte un <strong>antigène inoffensif</strong> pour entraîner nos propres cellules (lymphocytes B et T) à fabriquer des <strong>anticorps spécifiques</strong> et des <strong>lymphocytes mémoires</strong>. Les antibiotiques, eux, ne ciblent que les <strong>bactéries</strong>, jamais les virus.",
    "vocabulaire": [
      {
        "mot": "Antigène",
        "def": "Élément reconnu comme étranger par l'organisme (microbe, toxine ou fragment vaccinal) qui déclenche une réaction immunitaire spécifique."
      },
      {
        "mot": "Phagocytose",
        "def": "Réaction immunitaire rapide et non spécifique par laquelle certains leucocytes ingèrent et digèrent les micro-organismes sur le lieu d'une infection."
      },
      {
        "mot": "Anticorps",
        "def": "Molécule sécrétée par les lymphocytes B capable de se fixer spécifiquement sur un seul type d'antigène pour le neutraliser."
      },
      {
        "mot": "Lymphocyte mémoire",
        "def": "Lymphocyte B ou T à longue durée de vie formé après un 1er contact (infection ou vaccin), assurant une réponse secondaire très rapide et massive."
      },
      {
        "mot": "Ganglion lymphatique",
        "def": "Organe lymphoïde secondaire (~800 dans le corps) filtrant la lymphe où les lymphocytes rencontrent l'antigène et se multiplient activement."
      }
    ],
    "docs": [
      {
        "id": "doc1",
        "badge": "Document 1 · Cinétique immunitaire",
        "titre": "Réponse primaire (1er contact) vs Réponse secondaire (rappel vaccinal)",
        "lead": "Après une 1re injection d'antigène X (J0) puis un rappel au 28e jour (J28), on suit l'évolution de la concentration sanguine en anticorps spécifiques anti-X (en unités arbitraires, u.a.) :",
        "chartKey": "svg3eMemoireVaccinale",
        "tableHtml": "",
        "source": "Sources : Inserm ; Institut Pasteur ; Unisciel ; Annales officielles DNB SVT Cycle 4."
      },
      {
        "id": "doc2",
        "badge": "Document 2 · Expérience historique (1890)",
        "titre": "Spécificité des anticorps — Expérience de von Behring & Kitasato",
        "lead": "En <strong>1890</strong>, Emil von Behring (1er prix Nobel de médecine en 1901) et Shibasaburō Kitasato testent l'effet du <strong>sérum</strong> (sang dépourvu de cellules) prélevé chez un animal immunisé contre la diphtérie :",
        "chartKey": "svg3eBehring",
        "tableHtml": "",
        "source": "Sources : NobelPrize.org (1901) ; Institut Pasteur ; Académie de Nice."
      },
      {
        "id": "doc3",
        "badge": "Document 3 · Anatomie & Lien 3D",
        "titre": "Organisation du système immunitaire et gonflement des ganglions",
        "lead": "Le corps humain possède deux types d'organes lymphoïdes reliés par la lymphe et le sang. Le gonflement d'un ganglion (cou lors d'une angine, aisselle après un vaccin dans le bras) témoigne de l'intense <strong>multiplication des lymphocytes</strong> qui s'y active :",
        "chartKey": null,
        "tableHtml": "\n          <table class=\"doc-table\">\n            <thead><tr><th>Catégorie</th><th>Organes (à explorer en 3D)</th><th>Rôle immunitaire principal</th></tr></thead>\n            <tbody>\n              <tr><td><strong>Organes primaires</strong></td><td><strong>Moelle osseuse rouge</strong> (sternum, bassin, fémurs) &amp; <strong>Thymus</strong></td><td>Production de tous les leucocytes + maturation des lymphocytes B (moelle) et des lymphocytes T (thymus)</td></tr>\n              <tr><td><strong>Organes secondaires</strong></td><td><strong>~800 ganglions lymphatiques</strong> (500–800 g : cou, aisselles, aine…)</td><td>Filtration de la lymphe, présentation des antigènes et multiplication clonale des lymphocytes</td></tr>\n              <tr><td><strong>Organes secondaires</strong></td><td><strong>Rate</strong> &amp; <strong>Amygdales palatines</strong></td><td>La rate filtre le sang (pulpe blanche riche en lymphocytes) ; les amygdales surveillent la gorge (ORL)</td></tr>\n            </tbody>\n          </table>",
        "callout3d": {
          "text": "Explore en 3D la moelle osseuse rouge, le thymus, la rate, les amygdales et les ganglions du cou et de l'aisselle !",
          "btn": "Explorer le système immunitaire en 3D",
          "presetIndex": 2
        },
        "source": "Sources : Inserm ; Institut Pasteur ; ENS de Lyon ; Santé publique France (2024–2025) ; Modèle 3D découpé d'Easy Anat."
      }
    ],
    "questionsGuidees": [
      {
        "id": "q1",
        "verb": "Comparer & expliquer (Doc 1)",
        "label": "Q1 — Compare le délai, l'intensité et la durée de la réponse primaire (J0) et de la réponse secondaire (J28), puis nomme les cellules responsables de cette différence."
      },
      {
        "id": "q2",
        "verb": "Déduire (Doc 2)",
        "label": "Q2 — Exploite les résultats des lots A et B de von Behring & Kitasato (1890) pour montrer une propriété essentielle des anticorps."
      },
      {
        "id": "q3",
        "verb": "Relier & argumenter (Doc 3 + 3D)",
        "label": "Q3 — Explique le rôle des organes lymphoïdes (moelle osseuse, thymus, ganglions, rate) et pourquoi un ganglion gonfle après un vaccin ou une angine, puis justifie le principe de la vaccination et des rappels."
      }
    ],
    "tacheComplexe": "Un élève affirme : « Le vaccin contient un médicament qui tue les microbes, et si mes ganglions du cou gonflent pendant une angine, c'est qu'ils sont détruits ». À l'aide des Documents 1 à 3 et du modèle 3D, rédige une réponse argumentée expliquant le rôle des ganglions et organes lymphoïdes, la spécificité des anticorps et le fonctionnement de la mémoire vaccinale.",
    "coupsDePouce": [
      "<strong>Niveau 1 (Méthode) :</strong> Enchaîne 3 arguments : 1) Mémoire immunitaire (Doc 1 : primaire vs secondaire), 2) Spécificité des anticorps (Doc 2 : diphtérie ≠ tétanos), 3) Rôle des organes lymphoïdes 3D et principe préventif du vaccin + rappels (Doc 3).",
      "<strong>Niveau 2 (Données clés) :</strong> Primaire : latence 5–7 j, pic modéré ; Secondaire : 1–2 j, 10×–100× plus intense (lymphocytes mémoires) ; Behring 1890 : survie diphtérie / mort tétanos ; ~800 ganglions ; rougeole : seuil 95 % à 2 doses.",
      "<strong>Niveau 3 (Amorces & connecteurs) :</strong> « Tandis que la réponse primaire met 5 à 7 jours…, la réponse secondaire… grâce aux… », « De plus, l'expérience de Behring montre que… donc… », « C'est pourquoi la vaccination… »."
    ],
    "checklist": [
      "J'ai comparé la réponse primaire (5–7 j) et la réponse secondaire (1–2 j, 10×–100× plus intense) en nommant les lymphocytes mémoires.",
      "J'ai utilisé l'expérience de Behring & Kitasato (diphtérie vs tétanos) pour prouver la spécificité des anticorps.",
      "J'ai relié les organes lymphoïdes 3D (moelle osseuse, thymus, ganglions, rate) au gonflement lors d'une infection ou d'un vaccin.",
      "J'ai expliqué que le vaccin présente un antigène inoffensif en prévention, avec des phrases complètes et au moins 2 connecteurs logiques."
    ],
    "viewer3d": {
      "glbUrl": "./models/a3e_immunite.glb",
      "boneGroup": "moelle_osseuse",
      "defaultBoneOpacity": 0.18,
      "frontOrganToggle": null,
      "groups": [
        {
          "id": "primaires",
          "label": "Thymus (primaire)",
          "color": "#ecc9a0"
        },
        {
          "id": "moelle_osseuse",
          "label": "Moelle osseuse (os)",
          "color": "#d87058"
        },
        {
          "id": "ganglions_cou",
          "label": "Ganglions du cou",
          "color": "#6ec442"
        },
        {
          "id": "ganglions_axillaires",
          "label": "Ganglions axillaires",
          "color": "#47a832"
        },
        {
          "id": "ganglions_profonds",
          "label": "Ganglions profonds / aine",
          "color": "#8bd86a"
        },
        {
          "id": "rate_amygdales",
          "label": "Rate & Amygdales",
          "color": "#8f304a"
        },
        {
          "id": "vaisseaux_imm",
          "label": "Grands vaisseaux",
          "color": "#2b59c3"
        }
      ],
      "legend": [
        {
          "color": "#74c448",
          "text": "Ganglions lymphatiques (~800 dans le corps : multiplication clonale)"
        },
        {
          "color": "#ecc9a0",
          "text": "Thymus (maturation des lymphocytes T) + Moelle osseuse (production + LB)"
        },
        {
          "color": "#8f304a",
          "text": "Rate (filtre du sang) & Amygdales palatines (défense de la gorge)"
        },
        {
          "color": "#2b59c3",
          "text": "Veines sous-clavières / jugulaires (retour de la lymphe dans le sang)"
        }
      ],
      "presets": [
        {
          "icon": "🛡️",
          "label": "Réseau immunitaire complet",
          "sub": "Organes primaires & secondaires",
          "camPos": [
            0.28,
            1.06,
            2.24
          ],
          "camTarget": [
            0,
            0.96,
            0.02
          ],
          "boneOpacity": 0.18,
          "boneMarrowHighlight": false,
          "noteTitle": "Une surveillance répartie dans tout l'organisme",
          "note": "Les organes primaires (moelle osseuse, thymus) forment les lymphocytes ; les ~800 ganglions lymphatiques (en vert) et la rate orchestrent la riposte immunitaire."
        },
        {
          "icon": "🦴",
          "label": "Organes primaires (Moelle & Thymus)",
          "sub": "Production & maturation LB / LT",
          "camPos": [
            0.24,
            1.16,
            1.56
          ],
          "camTarget": [
            0,
            1.1,
            0.02
          ],
          "boneOpacity": 0.58,
          "boneMarrowHighlight": true,
          "highlightGroups": [
            "primaires",
            "moelle_osseuse"
          ],
          "noteTitle": "Moelle osseuse rouge & Thymus : usines à leucocytes",
          "note": "Les os plats (sternum, os du bassin, côtes) et les extrémités des fémurs contiennent la moelle osseuse rouge qui produit tous les leucocytes et mature les lymphocytes B. Le thymus (derrière le sternum) assure la maturation des lymphocytes T."
        },
        {
          "icon": "🤒",
          "label": "Angine : Amygdales & Cou",
          "sub": "Pourquoi les ganglions gonflent",
          "camPos": [
            0.16,
            1.51,
            0.45
          ],
          "camTarget": [
            0,
            1.49,
            0.02
          ],
          "boneOpacity": 0.06,
          "boneMarrowHighlight": false,
          "highlightGroups": [
            "rate_amygdales",
            "ganglions_cou",
            "repere_gorge"
          ],
          "noteTitle": "Ganglions cervicaux activés lors d'une angine",
          "note": "Les microbes captés au niveau des amygdales atteignent les ganglions du cou (jugulodigastriques, sous-mandibulaires, cervicaux) : la multiplication rapide des lymphocytes y provoque un gonflement palpable."
        },
        {
          "icon": "💉",
          "label": "Vaccin dans le bras : Aisselle & Rate",
          "sub": "Relais axillaire & mémoire",
          "camPos": [
            0.26,
            1.3,
            0.72
          ],
          "camTarget": [
            0.03,
            1.26,
            0.01
          ],
          "boneOpacity": 0.1,
          "boneMarrowHighlight": false,
          "highlightGroups": [
            "ganglions_axillaires",
            "rate_amygdales",
            "vaisseaux_imm"
          ],
          "noteTitle": "Drainage vaccinal vers les ganglions axillaires",
          "note": "Après une injection vaccinale dans l'épaule, les antigènes rejoignent les ganglions de l'aisselle où naissent anticorps spécifiques et lymphocytes mémoires, qui circulent ensuite dans le sang."
        }
      ]
    },
    "lockedCorrigeB64": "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"
  },
  "AURO": {
    "id": "AURO",
    "niveau": "4e–3e",
    "niveauClass": "lvl-c4",
    "titre": "Appareil uro-génital : comment nos reins filtrent-ils le sang et comment fonctionnent les appareils reproducteurs ?",
    "titreCourt": "Appareil uro-génital : filtration rénale & reproduction",
    "boTag": "BO Cycle 4 (4e–3e) · Thèmes 2 & 3 : Nutrition, reproduction et santé",
    "image": "./img/auro.jpg",
    "imageCaption": "Illustration pédagogique : reins, vaisseaux rénaux, uretères, vessie et région pelvienne (deux systèmes anatomiques distincts).",
    "hook": "En France, près de <strong>6 millions d'adultes (~10 %)</strong> souffrent d'une maladie rénale chronique souvent silencieuse (Inserm, 2025), alors que des reins sains filtrent <strong>180 litres de liquide par jour</strong> pour rejeter seulement <strong>~1,5 litre d'urine</strong>. Côté santé sexuelle, <strong>Santé publique France (déc. 2025)</strong> alerte sur une hausse des IST chez les jeunes (+15 % de <em>Chlamydia</em> et +36 % de gonococcies depuis 2022), alors que les préservatifs et le dépistage « Mon test IST » sont <strong>gratuits à 100 % sans ordonnance pour les moins de 26 ans</strong>.",
    "hookSource": "Sources : Inserm (dossier Insuffisance rénale, janv. 2025) ; Fondation du Rein ; Santé publique France (déc. 2025) ; Ameli (mars 2026).",
    "problematique": "Comment les reins filtrent-ils sélectivement le sang pour former l'urine, comment les appareils reproducteurs fonctionnent-ils à partir de la puberté, et en quoi voies urinaires et voies génitales restent-elles distinctes ?",
    "misconception": "« L'eau bue descend directement dans la vessie qui fabrique l'urine, chez la femme l'urine et les règles (du \"sang sale\") sortent par le même orifice, et la pilule protège des IST. »",
    "rupture": "Ce sont les <strong>reins</strong> (~1 million de néphrons chacun) qui filtrent le <strong>sang</strong> en continu pour fabriquer l'urine ; la vessie n'est qu'un réservoir. Les voies urinaires et génitales sont <strong>totalement séparées chez la femme</strong> (méat urinaire ≠ vagin ; règles = muqueuse utérine), ne partagent que l'<strong>urètre</strong> (en alternance) chez l'homme, et <strong>seuls les préservatifs protègent contre les IST</strong>.",
    "vocabulaire": [
      {
        "mot": "Néphron",
        "def": "Unité microscopique de filtration du rein (~1 million par rein) comprenant un glomérule et un tubule qui fabriquent l'urine à partir du sang."
      },
      {
        "mot": "Urée",
        "def": "Déchet azoté produit par nos cellules et le foie, transporté par le sang puis concentré (×50 à ×80) et éliminé par les reins dans l'urine."
      },
      {
        "mot": "Uretère ≠ Urètre",
        "def": "Les 2 uretères conduisent l'urine des reins vers la vessie ; l'urètre (unique) évacue l'urine de la vessie vers l'extérieur."
      },
      {
        "mot": "Hormone",
        "def": "Substance chimique fabriquée par un organe (hypophyse, testicules, ovaires), libérée dans le sang pour agir à distance sur un organe cible."
      },
      {
        "mot": "Muqueuse utérine",
        "def": "Paroi interne vascularisée de l'utérus qui s'épaissit à chaque cycle (~28 j) et dont le détachement sans fécondation provoque les règles."
      }
    ],
    "docs": [
      {
        "id": "doc1",
        "badge": "Document 1 · Physiologie rénale",
        "titre": "Filtration sélective du sang par les reins et composition de l'urine",
        "lead": "Nos deux reins (~10 cm, ~150 g chacun) reçoivent <strong>20 à 25 % du débit cardiaque</strong> (~1 440 L de sang/jour). Chaque rein renferme environ <strong>1 million de néphrons</strong> qui filtrent le plasma puis réabsorbent les substances utiles :",
        "chartKey": "svgUroFiltration",
        "tableHtml": "",
        "source": "Sources : CUEN Néphrologie (12e éd., oct. 2025) ; Inserm (2025) ; France Rein ; Larousse Médical."
      },
      {
        "id": "doc2",
        "badge": "Document 2 · Puberté & Hormones",
        "titre": "Commande hormonale cérébrale : rythme continu masculin vs cycle féminin",
        "lead": "À la puberté (en moyenne vers 11 ans chez les filles, 12 ans chez les garçons), l'<strong>hypophyse</strong> (base du cerveau) libère des hormones cérébrales (FSH, LH) dans le sang, déclenchant la production des gamètes et des hormones sexuelles :",
        "chartKey": "svgUroHormones",
        "tableHtml": "",
        "source": "Sources : Ameli (mars 2026) ; Inserm (dossiers Infertilité & Ménopause, 2023) ; CNGOF."
      },
      {
        "id": "doc3",
        "badge": "Document 3 · Anatomie comparée, 3D & Santé",
        "titre": "Séparation voies urinaires / génitales, contraception et prévention des IST",
        "lead": "Bien qu'abrités dans la même région pelvienne, appareil urinaire et appareil reproducteur sont <strong>deux systèmes distincts</strong> :",
        "chartKey": null,
        "tableHtml": "\n          <table class=\"doc-table\">\n            <thead><tr><th>Système / Thème</th><th>Chez la femme</th><th>Chez l'homme</th></tr></thead>\n            <tbody>\n              <tr><td><strong>Appareil urinaire</strong></td><td>2 reins → 2 uretères → vessie (300–400 mL) → <strong>urètre court (~3–4 cm)</strong> → méat urinaire</td><td>2 reins → 2 uretères → vessie (300–400 mL) → <strong>urètre long (~20 cm)</strong> traversant prostate et pénis</td></tr>\n              <tr><td><strong>Appareil reproducteur</strong></td><td><strong>Ovaires</strong> → <strong>trompes</strong> (lieu de fécondation) → <strong>utérus</strong> (paroi/muqueuse + cavité) → <strong>vagin</strong> → <strong>vulve &amp; clitoris</strong></td><td><strong>Testicules</strong> → épididymes → <strong>canaux déférents</strong> + vésicules séminales &amp; <strong>prostate</strong> → <strong>urètre</strong> → <strong>pénis</strong></td></tr>\n              <tr><td><strong>Lien entre les 2 voies</strong></td><td><strong>Séparation TOTALE</strong> : 3 orifices distincts (méat urinaire ≠ orifice vaginal ≠ anus). Urine et règles ne se mélangent jamais.</td><td><strong>Carrefour unique : l'urètre</strong> (en aval de la prostate). Urine et sperme ne passent <strong>jamais en même temps</strong> (fermeture réflexe de la vessie).</td></tr>\n              <tr><td><strong>Santé &amp; Prévention</strong></td><td colspan=\"2\"><strong>Hydratation (ANSES) :</strong> boire 1,5 à 2 L d'eau/j (prévient calculs &amp; cystites). <strong>Contraception (Ameli/OMS) :</strong> implant (0,05 %), DIU (0,2–0,8 %), pilule (0,3 % théo. / 8 % prat.) empêchent la grossesse mais <strong>NE protègent PAS des IST</strong>. <strong>Seuls les préservatifs</strong> (gratuits &lt; 26 ans) protègent des IST (+ dépistage gratuit <em>Mon test IST</em> et vaccination HPV/VHB).</td></tr>\n            </tbody>\n          </table>",
        "callout3d": {
          "text": "Observe en 3D les reins vascularisés, les uretères, la vessie, la prostate, les testicules et les canaux déférents contournant la vessie !",
          "btn": "Ouvrir le modèle 3D uro-génital",
          "presetIndex": 1
        },
        "source": "Sources : Éduscol SVT Cycle 4 (lexique p. 14) ; Urofrance (2012) ; ANSES ; Ameli / OMS (2024–2026) ; Modèle 3D découpé d'Easy Anat."
      }
    ],
    "questionsGuidees": [
      {
        "id": "q1",
        "verb": "Comparer & expliquer (Doc 1)",
        "label": "Q1 — En comparant le plasma sanguin, le filtrat primaire et l'urine définitive (protéines, glucose, eau, urée), explique le rôle des reins et des néphrons."
      },
      {
        "id": "q2",
        "verb": "Expliquer (Doc 2)",
        "label": "Q2 — Explique comment le cerveau (hypophyse) commande les appareils reproducteurs à la puberté, puis compare le fonctionnement masculin (continu) et féminin (cyclique, ovulation, muqueuse utérine, règles)."
      },
      {
        "id": "q3",
        "verb": "Relier & argumenter (Doc 3 + 3D)",
        "label": "Q3 — Distingue les organes urinaires (uretères, vessie, urètre) et génitaux chez la femme et chez l'homme, puis explique deux comportements responsables pour préserver sa santé (hydratation, contraception et prévention des IST)."
      }
    ],
    "tacheComplexe": "Un élève affirme : « L'eau qu'on boit va dans la vessie qui fabrique l'urine, les règles sortent par le même conduit que l'urine, et prendre la pilule protège des IST ». À l'aide des Documents 1 à 3 et du modèle 3D, rédige une synthèse scientifique rigoureuse qui corrige ces idées reçues (filtration rénale, commande hormonale à la puberté, séparation anatomique et prévention).",
    "coupsDePouce": [
      "<strong>Niveau 1 (Méthode) :</strong> Structure ta réponse en 3 parties : 1) Filtration sélective du sang par les reins (Doc 1), 2) Commande hormonale hypophysaire + continu vs cycle 28 j et origine des règles (Doc 2), 3) Séparation anatomique urinaire/génital (3D + Doc 3) et prévention hydratation / contraception / préservatif.",
      "<strong>Niveau 2 (Données clés) :</strong> 180 L/j filtrat → ~1,5 L/j urine ; protéines 0 g/L ; glucose réabsorbé 100 % ; urée 0,30 → 15–25 g/L ; cycle ~28 j, ovulation ~J14, muqueuse 0,5 → 5 mm ; 1,5–2 L d'eau/j ; préservatifs seuls protecteurs contre les IST (gratuits < 26 ans).",
      "<strong>Niveau 3 (Amorces & connecteurs) :</strong> « Contrairement à une idée reçue, la vessie n'est qu'un réservoir car ce sont les reins qui… », « De plus, à la puberté l'hypophyse… alors que chez l'homme…, chez la femme… », « Enfin, pilule et DIU empêchent une grossesse mais seuls les préservatifs… »."
    ],
    "checklist": [
      "J'ai expliqué la filtration rénale sélective avec des chiffres (180 L → 1,5 L, protéines, glucose, urée).",
      "J'ai relié les hormones cérébrales (hypophyse) au fonctionnement continu des testicules et cyclique (~28 j) des ovaires et de l'utérus.",
      "J'ai distingué uretères/urètre et expliqué la séparation des voies urinaires et génitales (femme vs homme).",
      "J'ai cité les comportements responsables (hydratation, contraception vs préservatif contre les IST) avec au moins 2 connecteurs logiques."
    ],
    "viewer3d": {
      "glbUrl": "./models/auro_urogenital.glb",
      "boneGroup": "squelette",
      "defaultBoneOpacity": 0.16,
      "frontOrganToggle": {
        "group": "voies_urinaires",
        "label": "Vessie & voies urinaires translucides"
      },
      "groups": [
        {
          "id": "reins",
          "label": "Reins & bassinets",
          "color": "#862e23"
        },
        {
          "id": "voies_urinaires",
          "label": "Uretères, Vessie, Urètre",
          "color": "#d89b7e"
        },
        {
          "id": "vaisseaux_renaux",
          "label": "Aorte, VCI & vaisseaux rénaux",
          "color": "#c82333"
        },
        {
          "id": "genital_gonades",
          "label": "Testicules & épididymes",
          "color": "#c97882"
        },
        {
          "id": "genital_voies",
          "label": "Canaux déférents, Prostate, Pénis",
          "color": "#9c525c"
        },
        {
          "id": "squelette",
          "label": "Lombaires & Bassin (X)",
          "color": "#d8ceb8"
        }
      ],
      "legend": [
        {
          "color": "#862e23",
          "text": "Reins (~1 million de néphrons chacun : filtration du sang)"
        },
        {
          "color": "#d89b7e",
          "text": "Voies urinaires : 2 uretères → vessie (réservoir) → urètre"
        },
        {
          "color": "#c82333",
          "text": "Artères rénales (sang à filtrer) / Veines rénales (sang épuré)"
        },
        {
          "color": "#b46872",
          "text": "Appareil reproducteur masculin (modèle 3D ; voir Doc 3 pour la comparaison femme/homme)"
        }
      ],
      "presets": [
        {
          "icon": "🧬",
          "label": "Vue complète uro-génitale",
          "sub": "Des reins jusqu'au bassin",
          "camPos": [
            0.24,
            0.94,
            1.24
          ],
          "camTarget": [
            0,
            0.92,
            0.02
          ],
          "boneOpacity": 0.16,
          "translucentGroups": [],
          "noteTitle": "Deux systèmes voisins dans l'abdomen et le petit bassin",
          "note": "En haut sous les côtes flottantes : les 2 reins reliés à l'aorte et à la veine cave. En bas dans le bassin : la vessie et l'appareil reproducteur masculin (comparer avec l'anatomie féminine du Doc 3)."
        },
        {
          "icon": "🫘",
          "label": "Filtration rénale (Reins & Vaisseaux)",
          "sub": "Artères et veines rénales",
          "camPos": [
            0.16,
            1.12,
            0.56
          ],
          "camTarget": [
            0,
            1.1,
            -0.01
          ],
          "boneOpacity": 0.08,
          "translucentGroups": [],
          "highlightGroups": [
            "reins",
            "vaisseaux_renaux"
          ],
          "noteTitle": "1 440 L de sang/jour filtrés par les reins",
          "note": "Observe les artères rénales (rouges) apportant le sang chargé en urée depuis l'aorte abdominale et les veines rénales (bleues) renvoyant le sang épuré vers la veine cave inférieure."
        },
        {
          "icon": "💧",
          "label": "Voies urinaires (Uretères → Vessie)",
          "sub": "Trajet de l'urine",
          "camPos": [
            0.18,
            0.93,
            0.78
          ],
          "camTarget": [
            0,
            0.91,
            0.02
          ],
          "boneOpacity": 0.1,
          "translucentGroups": [],
          "highlightGroups": [
            "reins",
            "voies_urinaires"
          ],
          "noteTitle": "Ne pas confondre uretères et urètre !",
          "note": "Les 2 fins uretères descendent des reins jusqu'à la vessie (réservoir de 300–400 mL). L'urètre unique évacue ensuite l'urine vers l'extérieur."
        },
        {
          "icon": "🔬",
          "label": "Appareil reproducteur & Carrefour pelvien",
          "sub": "Testicules, canaux déférents, prostate",
          "camPos": [
            0.24,
            0.81,
            0.44
          ],
          "camTarget": [
            0,
            0.79,
            0.04
          ],
          "boneOpacity": 0.06,
          "translucentGroups": [
            "voies_urinaires"
          ],
          "highlightGroups": [
            "genital_gonades",
            "genital_voies",
            "voies_urinaires"
          ],
          "noteTitle": "Carrefour prostatique (vessie rendue translucide)",
          "note": "Les canaux déférents montent depuis les testicules et contournent la vessie (sans jamais y entrer !) pour rejoindre les vésicules séminales et la prostate autour de l'urètre."
        }
      ]
    },
    "lockedCorrigeB64": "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"
  }
},
    decodeLockedCorrige
  };
})(window);
