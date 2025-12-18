# auto-clock-one-ocr-models

**OCR pattern templates and training helpers** — optional repository to store custom OCR configs, training scripts and preprocessing utilities.

## Purpose
Hold OCR templates, Tesseract configs, and training scripts for custom damage sheet parsing.

## Getting started
Prereqs: Python 3.8+, Tesseract (optional), node for some helper scripts.

Install:

```bash
cd auto-clock-one-ocr-models
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

## Structure
- `models/` — tesseract configs, trained models
- `scripts/` — image preprocessors and training helpers
- `requirements.txt` — python deps

## Workflow
- Use `scripts/preprocessImage.js` to normalize scan images
- Use `scripts/trainPattern.js` to build or tune templates

## CI
A Python-based workflow is included to run linting and tests.

## License
MIT (see `LICENSE`)
