# The film

The tower on the first screen and in front of the form is a Blender film, shown picture by picture while the visitor scrolls (`src/lib/film.ts`).

```bash
python -m venv v && ./v/bin/pip install bpy numpy          # Blender as a Python package
./v/bin/python film.py tall 20 80 0-59 60 tall             # 60 pictures for phones
./v/bin/python film.py wide 20 80 0-71 72 wide             # 72 pictures for wide screens
pip install opencv-python && python export.py ../public/film
```

`film.py` builds the tower, moves it from drawing (0) to finished building (1) and renders it. `grade.py` adds glow, contrast and light grain. `export.py` writes the WebP pictures, the stills and the panels for "Who it is for". The building is invented. It is not a real project.
