# Bonnes pratiques d'usage du guide d'implémentation - Guide d'implémentation FR Core v3.0.0-ballot

## Bonnes pratiques d'usage du guide d'implémentation

 
There is no translation page available for the current page, so it has been rendered in the default language 

Cette page indique les bonnes pratiques d'usage du guide d’implémentation, pour une utilisation cohérente, efficace et conforme au standard FHIR et aux spécificités nationales.

### Les bonnes pratiques d'implémentation

#### Les identifiants techniques et les identifiants métiers

En FHIR, il y a plusieurs types d'identifiants :

* Les identifiants techniques (Resource.id), qui permettent d'identifier de manière unique une ressource au sein du serveur
* Les identifiants métiers (Resource.identifier), qui peuvent être multiples, permettent d'identifier la ressource en dehors du serveur.

Il est conseillé de favoriser l'usage des identifiants métiers pour faciliter l'identification de la ressource en dehors du serveur.

#### Indiquer la version du profil dans meta.profile

Il n'est pas toujours évident de déterminer sur quelle version d'un profil se base une instance de ressource FHIR. Il est donc conseillé aux producteurs de ressources d'indiquer explicitement la version du profil dans `meta.profile`, en utilisant la [syntaxe `url|version` définie par la spécification FHIR](https://hl7.org/fhir/references.html#canonical) :

```
"meta": {
  "profile": [
    "https://hl7.fr/ig/fhir/core/StructureDefinition/fr-core-patient|3.0.0"
  ]
}

```

Cette pratique facilite la validation, le débogage et l'interopérabilité entre systèmes, en particulier lorsque plusieurs versions d'un même profil coexistent.

#### Les syntaxes retenues

Parmi les trois syntaxes disponibles pour implémenter FHIR, les syntaxes retenues sont les syntaxes XML et JSON.

#### La gestion des champs obligatoires manquants

Certains champs obligatoires dans un profil peuvent être inconnus ou non disponibles au moment de l'échange. FHIR prévoit un mécanisme standard pour gérer ces situations : l'extension `data-absent-reason`, qui permet d'indiquer la raison de l'absence d'une valeur tout en restant conforme au profil.

Pour en savoir plus sur les stratégies à adopter (valeur inconnue, non applicable, non collectée…), consultez la page dédiée : [Missing Data - HL7 Europe Base IG](https://hl7.eu/fhir/base/missing-data.html).

#### L'utilisation de codes locaux

Lorsqu'un code local est utilisé (dans les éléments où cela est permis, par exemple lorsque le code n'existe pas dans les terminologies de référence), il est obligatoire de préciser l'autorité d'affectation de ce code local dans le `codeSystem` (`Coding.system`).

### Les bonnes pratiques de rédaction des guides d'implémentation

#### Profilage de nouvelles ressources

Des nouvelles ressources peuvent être profilées pour l'écosystème français. Pour cela, il est nécessaire d'expliquer la nécessité de profiler les ressources : pour quelles raisons faut-il rajouter des contraintes propres à l'écosystème français plutôt que d'utiliser les ressources de base proposées par FHIR ?

#### Les Pull Requests

Les Pull Requests (PR) GitHub sont un outil de travail collaboratif, elles permettent de proposer les changements avant de les valider officiellement dans la branche courante. Toute proposition de modification doit passer par une Pull Request, celle-ci doit être validée par au moins une personne avant d'être incluse dans la branche courante

#### Les pratiques de nommage des artéfacts FHIR d'InteropSanté (HL7 France) et de FrCore

Les pratiques de nommages d'InteropSanté pour les artéfacts FHIR se basent sur les [bonnes pratiques définies par l'ANS](https://interop.esante.gouv.fr/ig/documentation/bonnes_pratiques_modeler.html).

**Exemples FrCore**

| | | |
| :--- | :--- | :--- |
| id | ressources de conformité | fr-core-patient |
| title | ressources de conformité | FR Core Patient Profile |
| name | ressources de conformité | FRCorePatientProfile |
| url | ressources de conformité  | https://hl7.fr/ig/fhir/core/StructureDefinition/fr-core-patient |
| code | SearchParameter | Toujours en minuscule, mots séparés par des tirets "-" si besoin |

Sauf exception, l'ensemble des ressources de conformité de ce guide sont modélisées en FSH. Le nom des fichiers sont préfixés par FRCore, les règles précises de définition sont indiquées dans le tableau ci-dessous.

| | | |
| :--- | :--- | :--- |
| artéfacts terminologiques | FRCore[CodeSystem/ValueSet]{nom en upper camel case}.fsh | FRCoreCodeSystemCirconstancesSortie.fsh |
| Exemples | FRCore{nom-ressource}{(optionnel)incrément ou contexte}Example.fsh | FRCorePatientExample.fsh |
| Profils | FRCore{nom-ressource}{(optionnel) contexte}Profile.fsh | FRCorePatientProfile.fsh |
| Profils de types de données | FRCore{nom-datatype}{(optionnel) contexte}Profile.fsh | FRCoreAddressProfile.fsh |

### Plus d'informations

Vous trouverez davantage d'informations autour des pratiques d'implémentation et de modélisation des guides d'implémentation sur l'[IG Documentation](https://interop.esante.gouv.fr/ig/documentation) de l'Agence du Numérique en Santé.

### Problématiques connues

Les problématiques connues nécessitent le retour de l'écosystème, n'hésitez pas à remonter de nouvelles problématiques ou à faire des retours sur ces problématiques [sur GitHub](https://github.com/Interop-Sante/hl7.fhir.fr.core/issues).

* Le guide contient un grand nombre d'extensions, il est probable qu'un certain nombre d'entre elles puissent être supprimées pour être remplacées par : d'autres ressources, des attributs ajoutés dans R5/R6, d'autres champs natifs …
* Relicats historiques d'OID qui doivent être remplacés par des URL canoniques
* Certains profils et extensions n'ont pas d'exemples associés
* Les artifacts terminologiques ne sont pas uniformisés parmi tous les standards d'InteropSanté

