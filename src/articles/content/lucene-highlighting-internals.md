# Deep Dive: Lucene Highlighting with SpanNear & Regex

We parse queries to an AST → build **SpanNear/SpanOr**. For complex patterns, we used per-request in-memory indexing and a regex fallback.
- Accurate offsets → precise highlights
- Proximity (`FOLLOWEDBY`, `NEAR`) respected
- Regex fallback for tokens Lucene can't split cleanly
