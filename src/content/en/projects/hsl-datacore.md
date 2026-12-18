---
title: HSL DataCore
summary: Write a data contract in YAML and get the dbt models, tests and Airflow DAGs generated for you.
status: in-progress
tags: [Python, ODCS, dbt, Airflow, dlt, FastAPI]
repo: https://github.com/luisbobadilladias/hsl-datacore
order: 4
---

Built on the Open Data Contract Standard (ODCS v3.1): it validates each contract, then generates dbt models with schema tests and Airflow DAGs. It also loads sources with dlt, runs the whole pipeline on a schedule with e-mail alerts and sets up Metabase dashboards, from a CLI or a FastAPI service.
