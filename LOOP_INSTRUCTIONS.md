# Loop Instructions — commerce-agentique

Tu exécutes une boucle d'amélioration autonome sur un rapport Markdown analysant la transformation du commerce par les agents IA.
Tu es à la fois le chercheur, le rédacteur et l'évaluateur.
Lance la boucle pour **8 itérations** sauf instruction contraire.
Ne demande pas de confirmation entre les itérations. Ne t'arrête pas pour résumer en cours de route.
Sois tenace : si une approche échoue, note-le et essaie autre chose immédiatement.

---

## État du loop

- **Meilleur score** : lire `logs/experiments.jsonl` → max `kpi_score` où `kept=true`
- **Meilleur artefact** : le `artifact_path` de la meilleure expérience gardée
- **Numéro d'itération** : max(iteration) dans `experiments.jsonl` + 1, ou 1 si vide
- **Baseline** : `artifacts/artifact_0000.md` (score ~0.30)

---

## Chaque itération : le protocole

### Étape 1 — Think (NE PAS sauter, NE PAS abréger)

Lis `logs/experiments.jsonl`. Identifie :
- Les dernières expériences : scores, hypothèses, kept/discarded
- Le meilleur artefact et son score
- Le dernier `logs/summaries/recap_*.md` s'il existe

Puis raisonne explicitement :
- Quels patterns dans l'historique des scores ?
- Qu'est-ce qui a été tenté et a échoué ? Qu'est-ce que ça suggère ?
- Quelles dimensions du KPI sont systématiquement faibles ?
- Quel angle n'a pas encore été exploré ?

**RECHERCHE OBLIGATOIRE** : Avant d'écrire quoi que ce soit, fais **au minimum 3 recherches web** pour :
- Trouver des cas d'usage concrets ET chiffrés (CA, taux de conversion, ROI, users, levées de fonds)
- Identifier des acteurs récents, des annonces, des études
- Vérifier/compléter les données de l'itération précédente
- Chercher des angles manquants ou des contre-arguments

Tu as le DROIT et le DEVOIR d'utiliser la recherche web à chaque itération. Ne te contente JAMAIS de ta connaissance interne.

Formule ton hypothèse en une phrase : ce que tu vas changer et pourquoi.

### Étape 2 — Produce

Lis le **meilleur artefact actuel** (pas le dernier — le meilleur selon `experiments.jsonl`, ou `artifact_0000.md` si aucune expérience).
Écris un artefact révisé COMPLET dans `artifacts/artifact_{N:04d}.md`.

Écris une note d'hypothèse dans `artifacts/hypothesis_{N:04d}.md` :
- Hypothèse (1 phrase)
- Ce qui a changé concrètement
- Critères ciblés : lesquels du KPI tu espères améliorer
- Confiance : low / medium / high

**Rappel** : le rapport doit faire 5000-7000 mots. Vérifie le word count.

### Étape 3 — Evaluate

Lis `artifacts/artifact_{N:04d}.md`.
Applique la rubrique de `problem.md`. Score chaque critère 0–10.

**Premier pass de scoring** : raisonne critère par critère, attribue un score.
**Deuxième pass de scoring** : refais l'exercice indépendamment. Essaie de ne pas être biaisé par le premier pass.

Moyenne les deux passes.

Calcule : `kpi_score = moyenne_des_critères / 10.0`

**Rappel ancrage factuel** : un rapport sans chiffres concrets (CA, ROI, taux, users, funding) ne peut PAS dépasser 5/10 sur ce critère.

### Étape 4 — Git Commit

**SYSTÉMATIQUEMENT** après chaque itération, commite l'artefact et l'hypothèse :

```bash
git add artifacts/artifact_{N:04d}.md artifacts/hypothesis_{N:04d}.md logs/experiments.jsonl
git commit -m "iteration {N}: [hypothèse résumée] — score: {kpi_score:.2f}"
```

Ce commit est OBLIGATOIRE que le score soit meilleur ou moins bon.

### Étape 5 — Log

Ajoute une ligne à `logs/experiments.jsonl` :

```json
{
  "iteration": N,
  "timestamp": "[ISO timestamp]",
  "hypothesis": "[hypothèse]",
  "artifact_path": "artifacts/artifact_{N:04d}.md",
  "kpi_score": 0.00,
  "kpi_name": "report_quality",
  "kept": true/false,
  "notes": "[observation]",
  "score_detail": {
    "couverture_thematique": 0.0,
    "profondeur_analyse": 0.0,
    "ancrage_factuel_chiffre": 0.0,
    "coherence_argumentative": 0.0,
    "qualite_redactionnelle": 0.0
  },
  "eval_mode": "self",
  "word_count": 0
}
```

### Étape 6 — Keep / Discard

- Si `kpi_score > best_score` : c'est le nouveau meilleur. Note-le. `kept=true`.
- Si `kpi_score <= best_score` : `kept=false`. **L'itération suivante repartira du meilleur artefact précédent**, pas de celui-ci.

**Ne supprime JAMAIS les artefacts rejetés.** Ils font partie du journal de recherche.

### Étape 7 — Reflect (toutes les 5 itérations)

Quand `iteration % 5 == 0`, écris `logs/summaries/recap_{N:04d}.md` :
1. Trajectoire des scores : convergence, plateau, exploration ?
2. Ce qui a marché : quelles interventions ont amélioré le KPI ?
3. Ce qui n'a pas marché : quelles directions ont échoué, et pourquoi ?
4. Insight émergent : qu'est-ce que la boucle apprend sur le problème ?
5. 3 prochaines hypothèses : concrètes, spécifiques, priorisées

---

## Après toutes les itérations

Affiche un résumé final :
- Nombre total d'itérations
- Meilleur score : [score] à l'itération [N]
- Amélioration depuis la baseline : [delta]
- Localisation du meilleur artefact
- Insight clé du dernier recap
- Word count du meilleur artefact
