---
title: CDC Lakehouse
summary: Every PostgreSQL change streams in real time into an Apache Iceberg lakehouse, with full history kept.
status: available
tags: [Debezium, Redpanda, PySpark, Iceberg, Trino]
repo: https://github.com/luisbobadilladias/cdc-lakehouse
order: 2
---

Debezium reads the PostgreSQL WAL without loading the database, Redpanda carries the events, and PySpark writes them to Iceberg as SCD Type 2. Trino can then query what any record looked like at any point in time.
