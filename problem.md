# Problem Definition — Commerce Agentique

## Problem statement

Produire un rapport Markdown approfondi (5000-7000 mots) analysant comment les agents IA transforment et vont transformer le commerce — parcours client, modèles économiques, marketing, éthique et prospective. Le rapport doit être ancré dans des cas d'usage réels et chiffrés, avec un niveau d'analyse digne d'un cabinet de conseil ou d'un think tank.

## Artifact format

- Type : Markdown (.md)
- Longueur : 5000–7000 mots
- Structure : Introduction + 6 sections thématiques + Conclusion
- Langue : Français

## Sections attendues

1. **État des lieux** — Les agents dans le commerce aujourd'hui (assistants shopping, agents conversationnels, outils de recommandation agentiques)
2. **Transformation du parcours client** — Recherche, comparaison, achat, SAV : comment chaque étape est redéfinie
3. **Nouveaux modèles économiques** — Agent-to-agent commerce, agentic marketplaces, désintermédiation, ré-intermédiation
4. **Impact sur les marques et le marketing** — SEO agentique, brand discovery, fidélisation, pricing dynamique
5. **Enjeux éthiques et régulation** — Biais, transparence, protection du consommateur, régulation émergente
6. **Prospective 2025-2030** — Scénarios, points de bascule, winners/losers

## KPI

- **Nom** : report_quality
- **Track** : B (évaluation LLM)
- **Mode d'évaluation** : self-eval (double scoring indépendant puis moyenne)

### Rubrique (chaque critère 0–10)

| Critère | Description |
|---|---|
| **Couverture thématique** | Les 6 axes sont-ils traités avec équilibre ? Aucun angle majeur oublié ? |
| **Profondeur d'analyse** | Va-t-on au-delà des évidences ? Mécanismes expliqués, exemples concrets, nuances, tensions ? |
| **Ancrage factuel & chiffré** | Références à des acteurs réels avec chiffres (CA, taux de conversion, ROI, adoption rates, levées de fonds). Les use cases sont concrets ET quantifiés. Un rapport sans chiffres ne peut pas dépasser 5/10. |
| **Cohérence argumentative** | Le fil narratif est-il clair ? Les sections se renforcent-elles ? Pas de contradictions ? |
| **Qualité rédactionnelle** | Clarté, fluidité, ton professionnel adapté à un public business/tech ? |

### Calibration

- **10** = Publication-ready pour un cabinet de conseil ou un think tank. Chiffres sourcés, analyse multi-niveaux.
- **7-8** = Très bon rapport professionnel, quelques trous mais solide.
- **5** = Blog post correct mais générique, peu de chiffres.
- **0** = Hors-sujet ou incohérent.

## Constraints

- Chaque itération DOIT inclure de la recherche web pour sourcer données récentes, chiffres, cas d'usage
- Ne JAMAIS se contenter de la connaissance interne — toujours chercher des données fraîches
- Chaque itération est commitée dans git (même si le score baisse)
- Si le score baisse, l'itération suivante repart du meilleur artefact précédent
