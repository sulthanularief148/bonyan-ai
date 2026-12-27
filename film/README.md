# The film

The tower on the first screen and in front of the form is a Blender film, shown picture by picture while the visitor scrolls (`src/lib/film.ts`).

```bash
python -m venv v && ./v/bin/pip install bpy numpy                      # Blender as a Python package
./v/bin/python film.py tall 20 80 0-71 72 tall2                        # 72 pictures for phones
./v/bin/python film.py tall 20 80 $(seq -s, 45 2 131) 143 tall2odd     # the pictures in between, where parts fly in
pip install opencv-python && python smooth.py tall2 72 tall2odd tallout  # 143 steady steps
python export.py ../public/film
```

The camera must stay calm. If the building moves more than about 5 pixels from one picture to the next, scrolling shows double edges.

`film.py` builds the tower, moves it from drawing (0) to finished building (1) and renders it. `grade.py` adds glow, contrast and light grain. `smooth.py` removes the flicker between pictures and fills in the missing steps. `export.py` writes the WebP pictures, the stills and the panels for "Who it is for". The building is invented. It is not a real project.
