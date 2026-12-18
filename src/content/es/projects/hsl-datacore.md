---
title: HSL DataCore
summary: Escribís un data contract en YAML y genera los modelos dbt, los tests y los DAGs de Airflow.
status: in-progress
tags: [Python, ODCS, dbt, Airflow, dlt, FastAPI]
repo: https://github.com/luisbobadilladias/hsl-datacore
order: 4
---

Basado en el Open Data Contract Standard (ODCS v3.1): valida cada contrato y genera modelos dbt con tests de esquema y DAGs de Airflow. También carga fuentes con dlt, corre el pipeline completo de forma programada con alertas por e-mail y arma dashboards en Metabase, desde una CLI o un servicio en FastAPI.
