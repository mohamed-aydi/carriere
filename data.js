// Les images viennent de images.js (chargé avant ce fichier).
// Données du site : modifiez ce fichier pour ajouter ou corriger des carrières.
// ok:1 = information issue des documents du cours ; ok:0 = à valider.
const GOV=[["Tunis",0,36.80,10.18],["Ariana",2,36.86,10.19],["Ben Arous",1,36.75,10.23],["Manouba",3,36.81,10.09],["Zaghouan",24,36.40,10.14],["Nabeul",7,36.45,10.73],["Bizerte",4,37.27,9.87],["Béja",6,36.73,9.18],["Jendouba",6,36.50,8.78],["Le Kef",15,36.17,8.71],["Siliana",8,36.08,9.37],["Kasserine",55,35.17,8.83],["Kairouan",24,35.68,10.10],["Monastir",13,35.78,10.83],["Sousse",1,35.83,10.64],["Mahdia",2,35.50,11.06],["Sidi Bouzid",7,35.04,9.49],["Gabès",8,33.88,10.10],["Médenine",6,33.35,10.50],["Tataouine",3,32.93,10.45],["Kébili",0,33.70,8.97],["Sfax",0,34.74,10.76],["Gafsa",1,34.43,8.78]];
const MAT=[["Pierre marbrière",81],["Gravier",61],["Sable",29],["Argile",22],["Pierre de taille",3]];
const REG=[["Tunisie du Nord","Régions riches en calcaire et en marbre, essentiels pour le ciment et la construction."],["Tunisie centrale","Connue pour le sable et le gravier utilisés dans le béton et le génie civil."],["Tunisie du Sud","Riche en gypse pour le plâtre et en sables industriels pour le verre."]];
const QUARRIES=[
{id:"foussana",nom:"Carrière de marbre de Foussana",gov:"Kasserine",mat:"Marbre",lat:35.35,lng:8.63,ok:1,img:[],
loc:"Délégation de Foussana, gouvernorat de Kasserine, au centre-ouest de la Tunisie.",
geo:"Calcaire (pierre marbrière) gris foncé, uniforme et homogène, apprécié pour sa qualité de polissage et sa résistance. Il permet d'extraire de grands blocs pour la découpe en dalles et carreaux ; de légères variations ou veines blanches sont possibles. Source majeure de marbre local pour l'approvisionnement national et international.",
usages:["Dallages et sols","Revêtements muraux (façades internes)","Plans de travail (cuisines, salles de bains)","Escaliers","Revêtements de façades"],
fin:["Poli","Adouci","Brossé","Flammé","Sablé","Bouchardé"]},
{id:"goraa",nom:"Carbonates de Jebel Goraa",gov:"Béja",mat:"Calcaire",lat:36.5,lng:9.2,ok:1,img:[IMG["goraa-1"],IMG["goraa-2"]],
loc:"Nord-ouest de Téboursouk, accès par la route MC75 (Téboursouk – Bou Salem). Carte 1/50 000 de Téboursouk, UTM E 513200 ; N 4036800.",
geo:"Structure essentiellement calcaire d'âge Éocène : un synclinal perché limité au sud-est par le plateau de Téboursouk et au nord-ouest par la plaine de Thibar. La fracturation générale est de direction N140–N170.",
usages:["Granulats","Carbonates de calcium","Liants hydrauliques (ciment portland, chaux vive, chaux aérienne)","Pierres marbrières"]},
{id:"rmil",nom:"Sables de Jebel El Rmil",gov:"Siliana",mat:"Sable",lat:36.33,lng:9.55,ok:1,img:[IMG["rmil-1"],IMG["rmil-2"]],
loc:"À environ 6 km de Bou Arada, à 90 km au sud-ouest de Tunis. Accès par une piste de 3 km depuis la route Bou Arada – Siliana ou une piste de 5 km depuis Bou Arada. UTM E 545400 ; N 4021200.",
geo:"Puissante série de sable blanc, d'une épaisseur totale de 80 m.",
usages:["Verres mi-blanc","Verres colorés"]},
{id:"tajerouine",nom:"Argiles de Tajerouine",gov:"Le Kef",mat:"Argile",lat:35.92,lng:8.55,ok:1,img:[IMG["taj-1"],IMG["taj-2"]],
loc:"Entrée nord de Tajerouine, le long de la route nationale n°17 reliant Le Kef à Tajerouine. UTM E 559458 ; N 3996408.",
geo:"Argiles d'âge cénomanien, s'étendant vers l'ouest entre Jebel El Houdh et Jebel Slata. Elles se présentent en paquets continus gris à ocre, rarement intercalés de niveaux carbonatés.",
usages:["Industrie des biscuits de faïence","Produits rouges (briques et tuiles)"]},
{id:"chemtou",nom:"Carrières de marbre de Chemtou",gov:"Jendouba",mat:"Marbre",lat:36.49,lng:8.58,ok:0,img:[],
loc:"Chemtou (antique Simitthus), près de Jendouba, au nord-ouest de la Tunisie.",
geo:"Anciennes carrières romaines de marbre jaune dit « numidique », réputé dans l'Antiquité. Information ajoutée à titre indicatif : à valider.",
usages:["Marbre ornemental","Décoration et revêtements"]},
{id:"ressas",nom:"Carrières de Jebel Ressas",gov:"Ben Arous",mat:"Calcaire",lat:36.62,lng:10.33,ok:0,img:[],
loc:"Jebel Ressas, gouvernorat de Ben Arous, au sud de Tunis.",
geo:"Massif calcaire exploité en carrière. Information ajoutée à titre indicatif : à valider.",
usages:["Granulats","Calcaire pour la construction"]}
];
