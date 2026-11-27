"""
My first API: a Portfolio API.

An API lets other programs talk to yours over the internet.
This one stores a list of projects. Other programs can:
  - read all projects        GET    /projects
  - read one project         GET    /projects/{id}
  - add a project            POST   /projects
  - change a project         PUT    /projects/{id}
  - delete a project         DELETE /projects/{id}

Run it with:   uvicorn main:app --reload
Then open:     http://127.0.0.1:8000/docs   (a page where you can try every endpoint)
"""

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI(
    title="Portfolio API",
    description="A small API that stores my portfolio projects.",
    version="1.0.0",
)


# ---- 1. The shape of the data -------------------------------------------
# A "model" describes what a project looks like. FastAPI uses it to check
# incoming data and to build the documentation page automatically.

class ProjectIn(BaseModel):
    """What someone sends when they create or update a project."""
    name: str = Field(..., min_length=1, examples=["DocPilot"])
    description: str = Field(..., examples=["A chatbot that answers questions about company documents."])
    tools: list[str] = Field(default_factory=list, examples=[["Python", "FastAPI"]])
    link: str | None = Field(default=None, examples=["https://github.com/you/docpilot"])


class Project(ProjectIn):
    """What the API sends back: the same fields plus an id."""
    id: int


# ---- 2. Where the data lives ----------------------------------------------
# For now the projects are kept in memory (a Python dictionary).
# They reset every time the server restarts. A later step is a real database.

projects: dict[int, Project] = {
    1: Project(id=1, name="Portfolio website", description="My personal site.",
               tools=["HTML", "CSS", "JavaScript"], link=None),
    2: Project(id=2, name="Portfolio API", description="This API!",
               tools=["Python", "FastAPI"], link=None),
}
next_id = 3


# ---- 3. The endpoints ---------------------------------------------------
# Each function below answers one kind of request.
# The decorator (@app.get, @app.post, ...) says which URL and method it handles.

@app.get("/")
def home():
    """A friendly welcome message, so you know the API is running."""
    return {"message": "Welcome to my Portfolio API. Go to /docs to try it."}


@app.get("/projects", response_model=list[Project])
def list_projects(tool: str | None = None):
    """Get every project. Add ?tool=Python to only see projects that use Python."""
    result = list(projects.values())
    if tool:
        result = [p for p in result if tool.lower() in (t.lower() for t in p.tools)]
    return result


@app.get("/projects/{project_id}", response_model=Project)
def get_project(project_id: int):
    """Get one project by its id."""
    if project_id not in projects:
        raise HTTPException(status_code=404, detail="Project not found")
    return projects[project_id]


@app.post("/projects", response_model=Project, status_code=201)
def create_project(data: ProjectIn):
    """Add a new project. The API gives it an id."""
    global next_id
    project = Project(id=next_id, **data.model_dump())
    projects[next_id] = project
    next_id += 1
    return project


@app.put("/projects/{project_id}", response_model=Project)
def update_project(project_id: int, data: ProjectIn):
    """Replace a project's details."""
    if project_id not in projects:
        raise HTTPException(status_code=404, detail="Project not found")
    projects[project_id] = Project(id=project_id, **data.model_dump())
    return projects[project_id]


@app.delete("/projects/{project_id}", status_code=204)
def delete_project(project_id: int):
    """Delete a project."""
    if project_id not in projects:
        raise HTTPException(status_code=404, detail="Project not found")
    del projects[project_id]
