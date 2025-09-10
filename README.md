# TFE — Traducción de lenguaje de señas a voz (tiempo real, web)

Este repositorio contiene el código del TFE de **Máster en IA**: un sistema web para traducir señas a **voz** en tiempo real, con énfasis en **privacidad** (procesamiento por landmarks) y **baja latencia**.

## Estructura
- `web/`: cliente web (captura de cámara, UI y TTS).
- `api/`: backend FastAPI con WebSocket para inferencia.
- `models/`: (pendiente) pesos, exportaciones ONNX y fichas de modelos.
- `data/`: (pendiente) notas y scripts relacionados con datasets públicos.
- `docs-assets/`: figuras y diagramas para la memoria.

## Ejecutar
1. Backend:
   ```bash
   cd api
   pip install -r requirements.txt
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
