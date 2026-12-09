import tomllib
from pathlib import Path

BACKEND = Path(__file__).resolve().parent.parent


def requirements_txt():
    lines = (BACKEND / "requirements.txt").read_text().splitlines()
    return sorted(line.strip() for line in lines if line.strip() and not line.startswith("#"))


def test_pyproject_lists_the_same_packages_as_requirements_txt():
    # Vercel installs from pyproject.toml, local installs and CI from requirements.txt;
    # if they differ, the live site runs with other packages than the tests did
    project = tomllib.loads((BACKEND / "pyproject.toml").read_text())["project"]
    assert sorted(project["dependencies"]) == requirements_txt()
