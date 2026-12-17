<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-isic-2394 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-239-v1`
- **Display Name**: ISIC-2394 Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `isic2394ToRepositoryAnchor` -> `gov.RepositoryAnchor`, `isic2394ToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 11 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `Isic2394SchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (ISIC-2394).
- `Isic2394ConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.SangyoKeizaiBunrui.
- `Isic2394CrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting ISIC-2394 concepts to external registries.
- `Isic2394Receipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for ISIC-2394.
