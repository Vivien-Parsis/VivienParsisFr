import { locations } from "./location";

// distance : distance d'un trajet simple (en km)
// trajets : { [année]: { [mois]: nombre de trajets (un aller-retour vaut 2) } }
const trajets = {
    "Paris-Hendaye": {
        coords: [locations["Paris"].coord, locations["Hendaye"].coord],
        distance: 803,
        type: "train",
        trajets: {
            2024: {
                Janvier: 1
            },
            2025: {
                Décembre: 2
            },
            2026: {
                Novembre: 2
            }
        }
    },
    "Paris-Villers-Cotterêts": {
        coords: [locations["Paris"].coord, locations["Villers-Cotterêts"].coord],
        distance: 84,
        type: "train",
        trajets: {
            2024: {
                Mars: 2
            }
        }
    },
    "Paris-Château-Thierry": {
        coords: [locations["Paris"].coord, locations["Château-Thierry"].coord],
        distance: 95,
        type: "train",
        trajets: {
            2024: {
                Aout: 2
            }
        }
    },
    "Paris-Vernon": {
        coords: [locations["Paris"].coord, locations["Vernon"].coord],
        distance: 103,
        type: "train",
        trajets: {
            2024: {
                Aout: 2
            }
        }
    },
    "Paris-Creil": {
        coords: [locations["Paris"].coord, locations["Creil"].coord],
        distance: 67,
        type: "train",
        trajets: {
            2024: {
                Mars: 2
            }
        }
    },
    "Paris-Lille": {
        coords: [locations["Paris"].coord, locations["Lille"].coord],
        distance: 204,
        type: "train",
        trajets: {
            2024: {
                Aout: 2,
                Novembre: 2
            }
        }
    },
    "Paris-Avallon": {
        coords: [locations["Paris"].coord, locations["Avallon"].coord],
        distance: 191,
        type: "train",
        trajets: {
            2024: {
                Aout: 2
            }
        }
    },
    "Paris-Auxerre": {
        coords: [locations["Paris"].coord, locations["Auxerre"].coord],
        distance: 149,
        type: "train",
        trajets: {
            2024: {
                Aout: 2
            }
        }
    },
    "Paris-Chartres": {
        coords: [locations["Paris"].coord, locations["Chartres"].coord],
        distance: 78,
        type: "train",
        trajets: {
            2024: {
                Aout: 2
            }
        }
    },
    "Paris-Orléans": {
        coords: [locations["Paris"].coord, locations["Orléans"].coord],
        distance: 110,
        type: "train",
        trajets: {
            2024: {
                Aout: 2
            }
        }
    },
    "Paris-Le Havre": {
        coords: [locations["Paris"].coord, locations["Le Havre"].coord],
        distance: 174,
        type: "train",
        trajets: {
            2024: {
                Aout: 2
            }
        }
    },
    "Paris-Caen": {
        coords: [locations["Paris"].coord, locations["Caen"].coord],
        distance: 202,
        type: "train",
        trajets: {
            2024: {
                Aout: 2
            }
        }
    },
    "Paris-Deauville": {
        coords: [locations["Paris"].coord, locations["Deauville"].coord],
        distance: 173,
        type: "train",
        trajets: {
            2024: {
                Aout: 2
            }
        }
    },
    "Paris-Rouen": {
        coords: [locations["Paris"].coord, locations["Rouen"].coord],
        distance: 126,
        type: "train",
        trajets: {
            2024: {
                Aout: 2
            }
        }
    },
    "Paris-Dieppe": {
        coords: [locations["Paris"].coord, locations["Dieppe"].coord],
        distance: 170,
        type: "train",
        trajets: {
            2024: {
                Aout: 2
            }
        }
    },
    "Paris-Amiens": {
        coords: [locations["Paris"].coord, locations["Amiens"].coord],
        distance: 140,
        type: "train",
        trajets: {
            2024: {
                Aout: 2
            }
        }
    },
    "Paris-Troyes": {
        coords: [locations["Paris"].coord, locations["Troyes"].coord],
        distance: 160,
        type: "train",
        trajets: {
            2024: {
                Aout: 2
            }
        }
    },
    "Toulouse-Bayonne": {
        coords: [locations["Toulouse"].coord, locations["Bayonne"].coord],
        distance: 296,
        type: "train",
        trajets: {
            2024: {
                Aout: 2
            }
        }
    },
    "Hendaye-Bayonne": {
        coords: [locations["Hendaye"].coord, locations["Bayonne"].coord],
        distance: 40,
        type: "train",
        trajets: {
            2024: {
                Aout: 2
            }
        }
    },
    "Paris-Toulouse": {
        coords: [locations["Paris"].coord, locations["Toulouse"].coord],
        distance: 677,
        type: "train",
        trajets: {
            2024: {
                Aout: 2
            }
        }
    },
    "Toulouse-Montauban": {
        coords: [locations["Toulouse"].coord, locations["Montauban"].coord],
        distance: 54,
        type: "train",
        trajets: {
            2024: {
                Juillet: 2
            }
        }
    },
    "Toulouse-Agen": {
        coords: [locations["Toulouse"].coord, locations["Agen"].coord],
        distance: 114,
        type: "train",
        trajets: {
            2024: {
                Juillet: 2
            }
        }
    },
    "Toulouse-Carcassonne": {
        coords: [locations["Toulouse"].coord, locations["Carcassonne"].coord],
        distance: 93,
        type: "train",
        trajets: {
            2024: {
                Juillet: 2
            }
        }
    },
    "Toulouse-Narbonne": {
        coords: [locations["Toulouse"].coord, locations["Narbonne"].coord],
        distance: 148,
        type: "train",
        trajets: {
            2024: {
                Juillet: 2
            }
        }
    },
    "Toulouse-Bordeaux": {
        coords: [locations["Toulouse"].coord, locations["Bordeaux"].coord],
        distance: 244,
        type: "train",
        trajets: {
            2024: {
                Juillet: 2
            }
        }
    },
    "Narbonne-Montpellier": {
        coords: [locations["Narbonne"].coord, locations["Montpellier"].coord],
        distance: 96,
        type: "train",
        trajets: {
            2024: {
                Juillet: 2
            }
        }
    },
    "Bayonne-Bordeaux": {
        coords: [locations["Bayonne"].coord, locations["Bordeaux"].coord],
        distance: 197,
        type: "train",
        trajets: {
            2024: {
                Décembre: 1
            }
        }
    },
    "Bordeaux-Paris": {
        coords: [locations["Bordeaux"].coord, locations["Paris"].coord],
        distance: 582,
        type: "train",
        trajets: {
            2024: {
                Décembre: 1
            }
        }
    },
    "Paris-Chantilly": {
        coords: [locations["Paris"].coord, locations["Chantilly"].coord],
        distance: 54,
        type: "voiture",
        trajets: {
            2025: {
                Fevrier: 2
            }
        }
    },
    // "Paris-Nantes": {
    //     coords: [locations["Paris"].coord, locations["Nantes"].coord],
    //     distance: 379,
    //     type: "train",
    //     trajets: {
    //         2025: {
    //             Mars: 2
    //         }
    //     }
    // },
    "Paris-Lyon": {
        coords: [locations["Paris"].coord, locations["Lyon"].coord],
        distance: 466,
        type: "train",
        trajets: {
            2025: {
                Avril: 2
            }
        }
    },
    "Paris-Compiegne": {
        coords: [locations["Paris"].coord, locations["Compiegne"].coord],
        distance: 43,
        type: "voiture",
        trajets: {
            2025: {
                Avril: 1
            }
        }
    },
    "Compiegne-Pierrefonds": {
        coords: [locations["Compiegne"].coord, locations["Pierrefonds"].coord],
        distance: 34,
        type: "voiture",
        trajets: {
            2025: {
                Avril: 1
            }
        }
    },
    "Pierrefonds-Paris": {
        coords: [locations["Pierrefonds"].coord, locations["Paris"].coord],
        distance: 90,
        type: "voiture",
        trajets: {
            2025: {
                Avril: 1
            }
        }
    },
    "Paris-Reims": {
        coords: [locations["Paris"].coord, locations["Reims"].coord],
        distance: 144,
        type: "voiture",
        trajets: {
            2025: {
                Mai: 2
            }
        }
    },
    "Hendaye-Pau": {
        coords: [locations["Hendaye"].coord, locations["Pau"].coord],
        distance: 143,
        type: "train",
        trajets: {
            2025: {
                Décembre: 2
            }
        }
    },
    "Hendaye-Lourdes": {
        coords: [locations["Hendaye"].coord, locations["Lourdes"].coord],
        distance: 170,
        type: "train",
        trajets: {
            2026: {
                Janvier: 2
            }
        }
    },
    "Paris-Le Tréport - Mers-les-Bains": {
        coords: [locations["Paris"].coord, locations["Le Tréport - Mers-les-Bains"].coord],
        distance: 190,
        type: "train",
        trajets: {
            2025: {
                Novembre: 2
            }
        }
    },
    "Paris-Bruxelles": {
        coords: [locations["Paris"].coord, locations["Bruxelles"].coord],
        distance: 310,
        type: "train",
        trajets: {
            2025: {
                Aout: 2
            }
        }
    },
    "Paris-Beauvais": {
        coords: [locations["Paris"].coord, locations["Beauvais"].coord],
        distance: 75,
        type: "train",
        trajets: {
            2025: {
                Novembre: 2
            }
        }
    },
    "Paris-Angers": {
        coords: [locations["Paris"].coord, locations["Angers"].coord],
        distance: 304,
        type: "train",
        trajets: {
            2026: {
                Fevrier: 2
            }
        }
    },
    "Paris-Arras": {
        coords: [locations["Paris"].coord, locations["Arras"].coord],
        distance: 185,
        type: "train",
        trajets: {
            2026: {
                Fevrier: 2
            }
        }
    },
    "Paris-Poitiers": {
        coords: [locations["Paris"].coord, locations["Poitiers"].coord],
        distance: 338,
        type: "train",
        trajets: {
            2026: {
                Fevrier: 2
            }
        }
    },
    "Paris-Nevers": {
        coords: [locations["Paris"].coord, locations["Nevers"].coord],
        distance: 260,
        type: "train",
        trajets: {
            2026: {
                Mars: 1
            }
        }
    },
    "Nevers-Bourges": {
        coords: [locations["Nevers"].coord, locations["Bourges"].coord],
        distance: 68,
        type: "train",
        trajets: {
            2026: {
                Mars: 1
            }
        }
    },
    "Bourges-Paris": {
        coords: [locations["Bourges"].coord, locations["Paris"].coord],
        distance: 250,
        type: "train",
        trajets: {
            2026: {
                Mars: 1
            }
        }
    },
    "Paris-Le Mans": {
        coords: [locations["Paris"].coord, locations["Le Mans"].coord],
        distance: 210,
        type: "train",
        trajets: {
            2026: {
                Avril: 2
            }
        }
    },
    "Paris-Clermont-Ferrand": {
        coords: [locations["Paris"].coord, locations["Clermont-Ferrand"].coord],
        distance: 392,
        type: "train",
        trajets: {
            2026: {
                Avril: 1
            }
        }
    },
    "Clermont-Ferrand-Vichy": {
        coords: [locations["Clermont-Ferrand"].coord, locations["Vichy"].coord],
        distance: 55,
        type: "train",
        trajets: {
            2026: {
                Avril: 1
            }
        }
    },
    "Vichy-Paris": {
        coords: [locations["Vichy"].coord, locations["Paris"].coord],
        distance: 330,
        type: "train",
        trajets: {
            2026: {
                Avril: 1
            }
        }
    },
    "Paris-Aix-les-Bains": {
        coords: [locations["Paris"].coord, locations["Aix-les-Bains"].coord],
        distance: 530,
        type: "train",
        trajets: {
            2026: {
                Mai: 1
            }
        }
    },
    "Aix-les-Bains-Chambéry": {
        coords: [locations["Aix-les-Bains"].coord, locations["Chambéry"].coord],
        distance: 18,
        type: "train",
        trajets: {
            2026: {
                Mai: 1
            }
        }
    },
    "Chambéry-Annecy": {
        coords: [locations["Chambéry"].coord, locations["Annecy"].coord],
        distance: 50,
        type: "train",
        trajets: {
            2026: {
                Mai: 1
            }
        }
    },
    "Annecy-Paris": {
        coords: [locations["Annecy"].coord, locations["Paris"].coord],
        distance: 520,
        type: "train",
        trajets: {
            2026: {
                Mai: 1
            }
        }
    },
    "Hendaye-Saint-Sébastien": {
        coords: [locations["Hendaye"].coord, locations["Saint-Sébastien"].coord],
        distance: 21,
        type: "train",
        trajets: {
            2025: {
                Aout: 2
            }
        }
    },
    "Hendaye-Bilbao": {
        coords: [locations["Hendaye"].coord, locations["Bilbao"].coord],
        distance: 60,
        type: "train",
        trajets: {
            2025: {
                Aout: 2
            }
        }
    },
    "Paris-Châlons-en-Champagne": {
        coords: [locations["Paris"].coord, locations["Châlons-en-Champagne"].coord],
        distance: 188,
        type: "train",
        trajets: {
            2026: {
                Juillet: 2
            }
        }
    },
    "Paris-Dormans": {
        coords: [locations["Paris"].coord, locations["Dormans"].coord],
        distance: 120,
        type: "train",
        trajets: {
            2026: {
                Juillet: 2
            }
        }
    },
    "Paris-Metz": {
        coords: [locations["Paris"].coord, locations["Metz"].coord],
        distance: 330,
        type: "train",
        trajets: {
            2026: {
                Juillet: 1
            }
        }
    },
    "Metz-Nancy": {
        coords: [locations["Metz"].coord, locations["Nancy"].coord],
        distance: 36,
        type: "train",
        trajets: {
            2026: {
                Juillet: 1
            }
        }
    },
    "Nancy-Paris": {
        coords: [locations["Nancy"].coord, locations["Paris"].coord],
        distance: 372,
        type: "train",
        trajets: {
            2026: {
                Juillet: 1
            }
        }
    },
    "Paris-Frankfurt": {
        coords: [locations["Paris"].coord, locations["Frankfurt"].coord],
        distance: 570,
        type: "train",
        trajets: {
            2026: {
                Juillet: 2
            }
        }
    },
    "Paris-Langres": {
        coords: [locations["Paris"].coord, locations["Langres"].coord],
        distance: 313,
        type: "train",
        trajets: {
            2026: {
                Juillet: 2
            }
        }
    },
    "Paris-Bar-le-Duc": {
        coords: [locations["Paris"].coord, locations["Bar-le-Duc"].coord],
        distance: 265,
        type: "train",
        trajets: {
            2026: {
                Juillet: 2
            }
        }
    },
    "Paris-Strasbourg": {
        coords: [locations["Paris"].coord, locations["Strasbourg"].coord],
        distance: 490,
        type: "train",
        trajets: {
            2026: {
                Aout: 2
            }
        }
    },
    "Strasbourg-Kehl": {
        coords: [locations["Strasbourg"].coord, locations["Kehl"].coord],
        distance: 4,
        type: "train",
        trajets: {
            2026: {
                Aout: 2
            }
        }
    }
};

export { trajets };
