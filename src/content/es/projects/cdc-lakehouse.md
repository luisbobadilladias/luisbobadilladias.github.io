---
title: CDC Lakehouse
summary: Cada cambio en PostgreSQL llega en tiempo real a un lakehouse en Apache Iceberg, con el historial completo.
status: available
tags: [Debezium, Redpanda, PySpark, Iceberg, Trino]
repo: https://github.com/luisbobadilladias/cdc-lakehouse
order: 1
---

Debezium lee el WAL de PostgreSQL sin cargar la base, Redpanda transporta los eventos y PySpark los escribe en Iceberg como SCD tipo 2. Con Trino se consulta cómo estaba cualquier registro en cualquier momento.
