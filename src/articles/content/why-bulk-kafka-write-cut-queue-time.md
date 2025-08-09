# Why Bulk Kafka Write Cut My Queue Execution Time by ~70%

In a supervision pipeline, we moved from per-message sends to **bulk** writes.
Key factors:
- Batching (linger.ms, batch.size)
- Idempotent producer + retries
- Compression (lz4)
- Backpressure aligned with consumer throughput

**Result:** queue execution improved from ~12h → ~3–4h with better stability.
