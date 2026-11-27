# Portfolio API

My first API, built with Python and FastAPI. It stores a list of portfolio projects and lets other programs read, add, change and delete them.

## Run it on your computer

You need Python 3.10 or newer.

```bash
cd portfolio-api
pip install -r requirements.txt
uvicorn main:app --reload
```

Then open http://127.0.0.1:8000/docs in your browser. That page lists every endpoint, and you can try each one with the **Try it out** button.

## Endpoints

| Method | URL | What it does |
|---|---|---|
| GET | `/projects` | List all projects (`?tool=Python` filters by tool) |
| GET | `/projects/{id}` | Get one project |
| POST | `/projects` | Add a project |
| PUT | `/projects/{id}` | Replace a project |
| DELETE | `/projects/{id}` | Delete a project |

## Run the tests

```bash
pytest
```
