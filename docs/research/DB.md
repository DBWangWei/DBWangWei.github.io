---
tags:
  - research
  - db
---

# DB + AI

## Area in one sentence

I build data systems that make high-dimensional search, graph processing, entity resolution, and learned indexing more efficient and useful in practice.

## Questions

- How should an index adapt to the data distribution, query workload, and available hardware?
- How can approximate search stay fast while making accuracy and resource trade-offs explicit?
- How can graphs and language models improve data integration without hiding system costs?

## Representative results

- **Search at scale.** Work on approximate nearest-neighbor search, reverse nearest neighbors, filtered search, and high-dimensional similarity queries develops indexes and query-processing methods for large vector collections.
- **Learned and hybrid indexes.** Several projects combine graph structures, projections, quantization, and learned components to improve search efficiency while keeping the system interface practical.
- **Data integration.** Entity resolution, entity alignment, graph reasoning, and rule learning connect database techniques with modern machine learning.

## Selected publication trail

- **HRNN**, VLDB 2027. A hybrid graph index for reverse k-nearest-neighbor search on high-dimensional vectors.
- **Reverse Neighbor Sliding and Order Selection**, SIGMOD 2027. Multi-proximity graph merging for large vector indexes.
- **E2E**, KDD 2026. Efficient filtered approximate k-nearest-neighbor search through adaptive termination.
- **Elastic Index Selection**, VLDB 2026. Label-hybrid approximate k-nearest-neighbor search.
- **Quantization Meets Projection**, VLDB 2026. Combining two complementary ideas for approximate nearest-neighbor search.
- **PUER**, EMNLP Findings 2025. Few-shot positive-unlabeled entity resolution with reinforcement learning.
- **Structural Clustering for Bipartite Graphs**, TKDE 2025. Graph structure and clustering for data integration.
- **High-Dimensional Similarity Query Processing for Data Science**, KDD 2021. A foundation for the current vector-search direction.

[Browse all publications tagged DB →](../intro/publications.md)
