---
title: HSL DataCore
summary: Escribís un data contract en YAML y genera los modelos dbt, los tests y los DAGs de Airflow.
status: in-progress
tags: [Python, ODCS, dbt, Airflow, dlt, FastAPI]
order: 4
---

Basado en el Open Data Contract Standard (ODCS v3.1): valida cada contrato y genera modelos dbt con tests de esquema y DAGs de Airflow. También ingesta fuentes con dlt, corre el pipeline de punta a punta y arma dashboards en Metabase, con una CLI, un servicio en FastAPI y un editor visual de contratos.
