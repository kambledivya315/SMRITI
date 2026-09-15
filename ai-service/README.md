# SMRITI AI Microservice

AI-Powered Adaptive Difficulty & Activity Recommendation Engine for Elderly Dementia Patients in North Eastern Region (NER).

## Features
- **Scikit-learn Hybrid Difficulty Model:** Random Forest Classifier combined with non-punitive clinical elderly UX heuristics.
- **Cognitive Domain Balancer:** Recommends under-exercised cognitive stimulation areas (memory, attention, sequence pattern, daily routine).
- **Explainable AI Responses:** Every recommendation returns confidence score and an encouraging human rationale.

## Setup Instructions
```bash
cd ai-service
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
API Documentation will be available at `http://localhost:8000/docs`.
