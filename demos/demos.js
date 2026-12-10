// The demos on this page and what each one says about itself, in English and in Polish.
// A demo names its own controls (in English) when it starts; CONTROL_NAMES_PL translates them.
const DEMO_GROUPS = [
  {
    id: 'msc',
    title: {
      en: 'GPU effects from my master\'s thesis (2009)',
      pl: 'Efekty GPU z mojej pracy magisterskiej (2009)',
    },
    intro: {
      en: 'Demos from my thesis on programming the GPU for advanced visual effects, University of Lodz. ' +
        'The originals were C++, OpenGL, GLUT and nVidia Cg; here they run on WebGL 2 with the shaders ported to GLSL.',
      pl: 'Dema z mojej pracy magisterskiej o programowaniu procesora graficznego do zaawansowanych efektów wizualnych, ' +
        'Uniwersytet Łódzki. Oryginały powstały w C++, OpenGL, GLUT i nVidia Cg; tutaj działają na WebGL 2, a shadery są przepisane na GLSL.',
    },
    source: 'https://github.com/marekkijo/sandbox/tree/main/msc',
    demos: [
      {
        name: 'msc_reflection',
        title: { en: 'Reflection', pl: 'Odbicie' },
        text: { en: 'A mirror torus inside a cube map.', pl: 'Lustrzany torus wewnątrz mapy sześciennej.' },
      },
      {
        name: 'msc_refraction',
        title: { en: 'Refraction', pl: 'Załamanie' },
        text: {
          en: 'A glass torus bending the environment behind it.',
          pl: 'Szklany torus załamujący obraz otoczenia za sobą.',
        },
      },
      {
        name: 'msc_fresnel',
        title: { en: 'Fresnel effect', pl: 'Efekt Fresnela' },
        text: {
          en: 'Reflection and refraction mixed by the viewing angle.',
          pl: 'Odbicie i załamanie mieszane zależnie od kąta patrzenia.',
        },
      },
      {
        name: 'msc_dispersion',
        title: { en: 'Chromatic dispersion', pl: 'Dyspersja chromatyczna' },
        text: {
          en: 'The Fresnel effect with a separate refraction index for each colour channel.',
          pl: 'Efekt Fresnela z osobnym współczynnikiem załamania dla każdej składowej koloru.',
        },
      },
      {
        name: 'msc_lighting',
        title: { en: 'Blinn-Phong lighting', pl: 'Oświetlenie Blinna-Phonga' },
        text: {
          en: 'A coarse sphere lit per vertex or per fragment.',
          pl: 'Zgrubna kula oświetlana per wierzchołek albo per fragment.',
        },
      },
      {
        name: 'msc_dynamic_texture',
        title: { en: 'Dynamic texture', pl: 'Dynamiczna tekstura' },
        text: {
          en: 'A wire cube rendered every frame into a 64 x 64 texture on another cube.',
          pl: 'Druciany sześcian rysowany co klatkę do tekstury 64 x 64 nałożonej na drugi sześcian.',
        },
      },
      {
        name: 'msc_depth_of_field',
        title: { en: 'Depth of field', pl: 'Głębia ostrości' },
        text: {
          en: 'A separable blur whose width follows the distance from the focal plane.',
          pl: 'Rozmycie separowalne, którego szerokość zależy od odległości od płaszczyzny ostrości.',
        },
      },
      {
        name: 'msc_bump_mapping',
        title: { en: 'Bump mapping', pl: 'Mapowanie wypukłości' },
        text: {
          en: 'A brick wall as a displaced 512 x 512 grid, or as a flat quad with a normal map generated from that grid.',
          pl: 'Ceglany mur jako przemieszczona siatka 512 x 512 albo płaski prostokąt z mapą normalnych wyliczoną z tej siatki.',
        },
      },
      {
        name: 'msc_vertex_animation',
        title: { en: 'Vertex animation', pl: 'Animacja wierzchołków' },
        text: {
          en: '10,000 points morphing between a random cloud and three text images, animated in the vertex shader.',
          pl: '10 000 punktów przechodzących między losową chmurą a trzema napisami, animowanych w vertex shaderze.',
        },
      },
    ],
  },
  {
    id: 'metaballs',
    title: { en: 'Metaballs (2009, rebuilt)', pl: 'Metaballs (2009, rekonstrukcja)' },
    intro: {
      en: 'A demo I wrote in 2009 in C++ with OpenGL and nVidia Cg. Its source is lost: a build of an early version with its shaders ' +
        'and a video of the later one are all that is left, so this is a reconstruction of what they show, not the old code.',
      pl: 'Demo, które napisałem w 2009 roku w C++ z OpenGL i nVidia Cg. Kod źródłowy zaginął: został tylko plik exe wczesnej wersji z shaderami ' +
        'i film z późniejszej, więc to rekonstrukcja tego, co na nich widać, a nie stary kod.',
    },
    source: 'https://github.com/marekkijo/sandbox/tree/main/metaballs',
    video: 'https://www.youtube.com/watch?v=g-nHMmEKCKo',
    demos: [
      {
        name: 'metaballs',
        title: { en: 'Metaballs', pl: 'Metaballs' },
        text: {
          en: 'Balls that merge into one surface, found by marching cubes every frame: as glass with chromatic dispersion, or painted and lit.',
          pl: 'Kule zlewające się w jedną powierzchnię, wyznaczaną co klatkę metodą marching cubes: jako szkło z dyspersją chromatyczną albo kolorowe i oświetlone.',
        },
      },
    ],
  },
  {
    id: 'retro2006',
    title: { en: 'OpenGL programs from 2006', pl: 'Programy OpenGL z 2006 roku' },
    intro: {
      en: 'Small programs from my first year with OpenGL, 2006. They were written for OpenGL 1.1 and glenv, my own Windows DLL with a panel of buttons. ' +
        'Here they are rewritten: the same pictures and the same maths, on WebGL 2 with shaders, with controls that work on a phone.',
      pl: 'Małe programy z mojego pierwszego roku z OpenGL, 2006. Powstały dla OpenGL 1.1 i glenv, mojej własnej biblioteki DLL dla Windows z panelem przycisków. ' +
        'Tutaj są napisane od nowa: te same obrazy i ta sama matematyka, na WebGL 2 z shaderami, ze sterowaniem działającym też na telefonie.',
    },
    source: 'https://github.com/marekkijo/sandbox/tree/main/retro2006',
    demos: [
      {
        name: 'retro_001_shapes',
        title: { en: 'Shapes from points', pl: 'Bryły z punktów' },
        text: {
          en: 'A box, a sphere, a cylinder, a vase and the surface of a function, each built from points.',
          pl: 'Prostopadłościan, kula, walec, wazon i powierzchnia funkcji, każde zbudowane z punktów.',
        },
      },
      {
        name: 'retro_002_snow',
        title: { en: 'Snow', pl: 'Śnieg' },
        text: {
          en: 'Snowflakes, each drifting its own way down.',
          pl: 'Płatki śniegu, z których każdy opada po swojemu.',
        },
      },
      {
        name: 'retro_003_solar_system',
        title: { en: 'Solar system', pl: 'Układ Słoneczny' },
        text: {
          en: 'The planets and their moons on tilted orbits, with orbit lines and motion blur.',
          pl: 'Planety i ich księżyce na nachylonych orbitach, z liniami orbit i rozmyciem ruchu.',
        },
      },
      {
        name: 'retro_004_light_shadow',
        title: { en: 'Light and shading', pl: 'Światło i cieniowanie' },
        text: {
          en: 'A lit sphere, cone, box and cylinder with smooth or flat shading and motion blur.',
          pl: 'Oświetlona kula, stożek, prostopadłościan i walec z cieniowaniem gładkim lub płaskim i rozmyciem ruchu.',
        },
      },
      {
        name: 'retro_005_snow_koch',
        title: { en: 'Koch snow', pl: 'Śnieg Kocha' },
        text: {
          en: 'Snow of Koch fractal flakes with fog, light and motion blur, and the flake itself to reshape.',
          pl: 'Śnieg z płatków fraktala Kocha z mgłą, światłem i rozmyciem ruchu oraz sam płatek do przekształcania.',
        },
      },
      {
        name: 'retro_005_anaglyph',
        title: { en: 'Koch snow in 3D', pl: 'Śnieg Kocha w 3D' },
        text: {
          en: 'The same scene in red and green 3D for anaglyph glasses.',
          pl: 'Ta sama scena w czerwono-zielonym 3D dla okularów anaglifowych.',
        },
      },
      {
        name: 'retro_006_stl_viewer',
        title: { en: 'STL viewer', pl: 'Przeglądarka STL' },
        text: {
          en: 'Fourteen STL models to turn around, filled or as a wireframe.',
          pl: 'Czternaście modeli STL do obracania, wypełnionych albo jako siatka.',
        },
      },
      {
        name: 'retro_008_motion_blur',
        title: { en: 'Motion blur', pl: 'Rozmycie ruchu' },
        text: {
          en: 'A spinning block of 512 cubes, each frame blended into the ones before it.',
          pl: 'Wirujący blok 512 sześcianów; każda klatka miesza się z poprzednimi.',
        },
      },
    ],
  },
  {
    id: 'games2010',
    title: { en: 'Games (2010)', pl: 'Gry (2010)' },
    intro: {
      en: 'A chess game written in 2010 with Qt 4 and OpenGL, with my own chess engine and my own animation library, tweener. ' +
        'Every move of a piece is a tween: tweener changes the position over time with one of 31 easing functions ' +
        '(quadratic to quintic, sine, exponential, circular, elastic, back and bounce, each in, out and in-out), ' +
        'with delays and a callback at the end. The engine and tweener are the original code; the Qt window is replaced with SDL3 and WebGL 2.',
      pl: 'Szachy napisane w 2010 roku w Qt 4 i OpenGL, z moim własnym silnikiem szachowym i moją własną biblioteką animacji, tweener. ' +
        'Każdy ruch figury to tween: tweener zmienia pozycję w czasie według jednej z 31 funkcji wygładzania (easing) ' +
        '(od kwadratowej do piątego stopnia, sinusoidalna, wykładnicza, kołowa, sprężysta, z odbiciem wstecz i ze sprężynowaniem, każda w wersji in, out i in-out), ' +
        'z opóźnieniem i funkcją wywoływaną na końcu. Silnik i tweener to oryginalny kod; okno Qt zastąpiły SDL3 i WebGL 2.',
    },
    source: 'https://github.com/marekkijo/sandbox/tree/main/real_chess',
    demos: [
      {
        name: 'real_chess',
        title: { en: 'RealChess', pl: 'RealChess' },
        text: {
          en: 'Chess against the computer, the computer against itself, or two players, with the moves animated by tweener. ' +
            'Threefold repetition, the fifty-move rule and insufficient material end the game in a draw, and the computer avoids repeating a position. ' +
            'View (V) switches the 2D board of 2010 to 3D: the Khronos "A Beautiful Game" set (CC BY 4.0, by Moeen Sayed and Mujtaba Sayed) ' +
            'or pieces the game turns itself. Drag to turn the board, scroll or pinch to zoom.',
          pl: 'Szachy przeciw komputerowi, komputer przeciw sobie albo dwóch graczy, z ruchami animowanymi przez tweener. ' +
            'Trzykrotne powtórzenie pozycji, zasada 50 ruchów i brak materiału kończą grę remisem, a komputer unika powtarzania pozycji. ' +
            'Widok (V) zamienia planszę 2D z 2010 na 3D: zestaw Khronos „A Beautiful Game” (CC BY 4.0, autorzy Moeen Sayed i Mujtaba Sayed) ' +
            'albo figury toczone przez samą grę. Przeciągnij, aby obrócić planszę, przewiń lub uszczypnij, aby przybliżyć.',
        },
      },
      {
        name: 'tweener_demo',
        title: { en: 'Tweener', pl: 'Tweener' },
        text: {
          en: 'The animation library of RealChess on its own. Curves: each of the 31 easings animates a value while a linear tween moves the time axis, ' +
            'and the plot is drawn from what the library writes, frame by frame. Point: tap to send a point there with the chosen easing, ' +
            'next to the same trip done linearly. Source: sandbox/tweener.',
          pl: 'Biblioteka animacji z RealChess osobno. Krzywe: każda z 31 funkcji animuje wartość, a liniowy tween przesuwa oś czasu; ' +
            'wykres powstaje z tego, co biblioteka zapisuje, klatka po klatce. Punkt: dotknij, aby wysłać tam punkt z wybraną funkcją, ' +
            'obok tej samej drogi pokonanej liniowo. Kod: sandbox/tweener.',
        },
      },
    ],
  },
  {
    id: 'wolf',
    title: { en: 'Raycaster and voxels (2023 to 2025)', pl: 'Raycaster i woksele (2023 – 2025)' },
    intro: {
      en: 'A raycaster in the style of early 1990s shooters, written from scratch in C++ on SDL3. ' +
        'It reads the Wolfenstein 3D file formats, here filled with walls, sprites and maps that a script of mine generates.',
      pl: 'Raycaster w stylu strzelanek z początku lat 90., napisany od zera w C++ na SDL3. ' +
        'Czyta formaty plików Wolfensteina 3D, tutaj wypełnione ścianami, sprite\'ami i mapami generowanymi przez mój skrypt.',
    },
    source: 'https://github.com/marekkijo/sandbox/tree/main/wolf',
    demos: [
      {
        name: 'wolf_raycaster',
        title: { en: 'Raycaster', pl: 'Raycaster' },
        text: {
          en: 'A textured raycaster with distance and orientation shading and an overlay map.',
          pl: 'Teksturowany raycaster z cieniowaniem zależnym od odległości i orientacji ścian oraz nakładaną mapą.',
        },
      },
      {
        name: 'wolf_sprite_voxelizer',
        title: { en: 'Sprite voxelizer', pl: 'Wokselizator sprite\'ów' },
        text: { en: '2D sprites turned into 3D voxel models.', pl: 'Sprite\'y 2D zamienione w wokselowe modele 3D.' },
      },
      {
        name: 'wolf_vswap_file_viewer',
        title: { en: 'Texture viewer', pl: 'Przeglądarka tekstur' },
        text: {
          en: 'The wall textures and the sprites the raycaster draws with, one by one.',
          pl: 'Tekstury ścian i sprite\'y, którymi rysuje raycaster, jedna po drugiej.',
        },
      },
      {
        name: 'wolf_geometry_test',
        title: { en: 'Ray search test', pl: 'Test szukania promieniem' },
        text: {
          en: 'A map from above that marks the walls a ray from the player looks at and the ones it hits: a test of the search order of the raycaster.',
          pl: 'Mapa z góry z zaznaczonymi ścianami, które sprawdza promień wypuszczony przez gracza, i tymi, w które trafia: test kolejności przeszukiwania w raycasterze.',
        },
      },
    ],
  },
  {
    id: 'ai',
    title: { en: 'Machine learning (2026)', pl: 'Uczenie maszynowe (2026)' },
    intro: {
      en: 'A program that learns a game by playing it, with nothing in its code that says how to play. ' +
        'The repository explains both methods step by step, for a reader who has never dealt with machine learning.',
      pl: 'Program, który uczy się gry, grając w nią, bez żadnej linii kodu mówiącej, jak grać. ' +
        'Repozytorium objaśnia obie metody krok po kroku, dla kogoś, kto nie miał do czynienia z uczeniem maszynowym.',
    },
    source: 'https://github.com/marekkijo/sandbox/tree/main/ai/ai_pong',
    demos: [
      {
        name: 'ai_pong',
        title: { en: 'AI Pong', pl: 'AI Pong' },
        text: {
          en: 'A Pong paddle that teaches itself to play, by Q-learning or by neuroevolution. Its buttons are in the picture; ' +
            'Tab changes the method, 1 to 4 the speed, P lets you play against it.',
          pl: 'Paletka Ponga, która sama uczy się grać: metodą Q-learning albo neuroewolucji. Przyciski są na obrazie; ' +
            'Tab zmienia metodę, 1 do 4 prędkość, P pozwala zagrać przeciw niej.',
        },
      },
    ],
  },
];

const CONTROL_NAMES_PL = {
  // What the pointer does
  'Rotate': 'Obrót',
  'Zoom': 'Przybliżenie',
  'Move': 'Przesuwanie',
  'Walk': 'Chodzenie',
  'Look around': 'Rozglądanie się',
  'Move the light': 'Przesuwanie światła',
  'Turn the cubes': 'Obrót sześcianów',
  'Turn the cube in the texture': 'Obrót sześcianu w teksturze',
  'Move forward and back': 'Ruch w przód i w tył',
  'Pick a piece, then a square': 'Wybierz figurę, potem pole',
  'Turn the board (3D)': 'Obrót planszy (3D)',
  'Zoom (3D)': 'Przybliżenie (3D)',
  // Thesis demos
  'Index of refraction ratio': 'Stosunek współczynników załamania',
  'Fresnel factor': 'Współczynnik Fresnela',
  'Refraction ratio, red': 'Załamanie, czerwony',
  'Refraction ratio, green': 'Załamanie, zielony',
  'Refraction ratio, blue': 'Załamanie, niebieski',
  'Per fragment lighting': 'Oświetlenie per fragment',
  'Wireframe': 'Siatka',
  'Shininess': 'Połysk',
  'Light distance': 'Odległość światła',
  'Smooth texture filtering': 'Wygładzanie tekstury',
  'Focal distance': 'Odległość ostrości',
  'Focal range': 'Zakres ostrości',
  'Blur power': 'Siła rozmycia',
  'Blur passes': 'Przebiegi rozmycia',
  'Cubes': 'Sześciany',
  'Bumps made by': 'Wypukłości z',
  'Geometry': 'Geometrii',
  'Normal map': 'Mapy normalnych',
  'Point size': 'Rozmiar punktu',
  // Metaballs
  'Material': 'Materiał',
  'Glass': 'Szkło',
  'Painted': 'Kolorowy',
  'Balls': 'Kule',
  'Detail': 'Szczegółowość',
  'Balls move': 'Kule w ruchu',
  'Speed': 'Prędkość',
  'Refraction ratio': 'Współczynnik załamania',
  'Dispersion': 'Dyspersja',
  'Brightness': 'Jasność',
  // Programs from 2006
  'Shape': 'Kształt',
  'Box': 'Prostopadłościan',
  'Sphere': 'Kula',
  'Cylinder': 'Walec',
  'Vase': 'Wazon',
  'Function': 'Funkcja',
  'Cone': 'Stożek',
  'Solid': 'Bryła',
  'Rotate X': 'Obrót wokół X',
  'Rotate Y': 'Obrót wokół Y',
  'Rotate Z': 'Obrót wokół Z',
  'Density': 'Gęstość',
  'Density around': 'Gęstość dookoła',
  'Size': 'Rozmiar',
  'Width': 'Szerokość',
  'Height': 'Wysokość',
  'Radius': 'Promień',
  'a (x squared)': 'a (x do kwadratu)',
  'c (y squared)': 'c (y do kwadratu)',
  'Snow falls': 'Śnieg pada',
  'Clear the snow': 'Usuń śnieg',
  'Planets move': 'Planety w ruchu',
  'Orbits of the planets': 'Orbity planet',
  'Orbits of the moons': 'Orbity księżyców',
  'Motion blur': 'Rozmycie ruchu',
  'Blur length': 'Długość rozmycia',
  'Smooth shading': 'Gładkie cieniowanie',
  'Show': 'Pokaż',
  'Snowfall': 'Śnieg',
  'One snowflake': 'Jeden płatek',
  'Light': 'Światło',
  'Fog': 'Mgła',
  'Corners': 'Rogi',
  'Steps': 'Kroki',
  'Random spikes': 'Losowe kolce',
  'Other random spikes': 'Wylosuj inne kolce',
  'Red and green 3D': 'Czerwono-zielone 3D',
  'Model': 'Model',
  'Boat': 'Łódź',
  'Creature': 'Stwór',
  'Crazy guy': 'Wariat',
  'Fish': 'Ryba',
  'Goblet': 'Kielich',
  'Head': 'Głowa',
  'Insect': 'Owad',
  'Mountains': 'Góry',
  'Rock': 'Skała',
  'Rose': 'Róża',
  'Shark': 'Rekin',
  // RealChess
  'New game': 'Nowa gra',
  // Tweener
  'View': 'Widok',
  '2D (2010)': '2D (2010)',
  '3D: Khronos set': '3D: zestaw Khronos',
  '3D: turned pieces': '3D: figury toczone',
  'Curves': 'Krzywe',
  'Point': 'Punkt',
  'Easing': 'Funkcja',
  'Duration (s)': 'Czas trwania (s)',
  'Compare with LINEAR': 'Porównaj z LINEAR',
  'Send the point there (Point view)': 'Wyślij tam punkt (widok Punkt)',
  // Raycaster and voxels
  'Textures': 'Tekstury',
  'Darker with distance': 'Ciemniej z odległością',
  'Darker side walls': 'Ciemniejsze boczne ściany',
  'Columns': 'Kolumny',
  'Rows': 'Wiersze',
  'Full': 'Pełna',
  'Map': 'Mapa',
  'Map turns with the view': 'Mapa obraca się z widokiem',
  'Walk through walls': 'Przechodzenie przez ściany',
  'Level': 'Poziom',
  'Sprite': 'Sprite',
  'Walls': 'Ściany',
  'Sprites': 'Sprite\'y',
  'Wall': 'Ściana',
  'Turn by itself': 'Obraca się samo',
};
