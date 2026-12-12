---
title: HSL DataCore
summary: Write a data contract in YAML and get the dbt models, tests and Airflow DAGs generated for you.
status: in-progress
tags: [Python, ODCS, dbt, Airflow, dlt, FastAPI]
order: 4
---

Built on the Open Data Contract Standard (ODCS v3.1): it validates each contract, then generates dbt models with schema tests and Airflow DAGs. It also ingests sources with dlt, runs the pipeline end to end and sets up Metabase dashboards, through a CLI, a FastAPI service and a visual contract editor.
