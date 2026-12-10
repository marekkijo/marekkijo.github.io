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
        text: {
          en: 'A mirror torus inside a cube map. The model and the background can be changed.',
          pl: 'Lustrzany torus wewnątrz mapy sześciennej. Model i tło można zmieniać.',
        },
        about: {
          en: 'For every pixel the shader reflects the direction of view about the surface normal (reflect in GLSL) and looks that direction up in a cube map: six photographs of the surroundings on the faces of a cube. The surroundings are never drawn again, so the mirror costs one texture read per pixel.',
          pl: 'Dla każdego piksela shader odbija kierunek patrzenia względem normalnej powierzchni (reflect w GLSL) i odczytuje ten kierunek z mapy sześciennej: sześciu zdjęć otoczenia na ścianach sześcianu. Otoczenie nie jest rysowane ponownie, więc lustro kosztuje jeden odczyt tekstury na piksel.',
        },
      },
      {
        name: 'msc_refraction',
        title: { en: 'Refraction', pl: 'Załamanie' },
        text: {
          en: 'A glass torus bending the environment behind it. The model and the background can be changed.',
          pl: 'Szklany torus załamujący obraz otoczenia za sobą. Model i tło można zmieniać.',
        },
        about: {
          en: 'As with reflection, but the direction of view is bent by Snell\'s law (refract in GLSL) with the ratio of the refraction indices of air and glass, and the bent ray reads the cube map. Only the first surface is taken into account: cheap, and convincing enough. L and P change the ratio.',
          pl: 'Jak przy odbiciu, ale kierunek patrzenia jest załamywany zgodnie z prawem Snelliusa (refract w GLSL) ze stosunkiem współczynników załamania powietrza i szkła, a załamany promień czyta mapę sześcienną. Liczy się tylko pierwsza powierzchnia: tanio i wystarczająco przekonująco. L i P zmieniają ten stosunek.',
        },
      },
      {
        name: 'msc_fresnel',
        title: { en: 'Fresnel effect', pl: 'Efekt Fresnela' },
        text: {
          en: 'Reflection and refraction mixed by the viewing angle. The model and the background can be changed.',
          pl: 'Odbicie i załamanie mieszane zależnie od kąta patrzenia. Model i tło można zmieniać.',
        },
        about: {
          en: 'Real glass reflects more when seen at a grazing angle and lets more light through when seen head on. The shader reads both a reflected and a refracted ray from the cube map and mixes them by the angle between the view and the normal; the Fresnel factor sets how fast the mix changes with the angle.',
          pl: 'Prawdziwe szkło odbija więcej, gdy patrzymy na nie pod ostrym kątem, a przepuszcza więcej, gdy patrzymy na wprost. Shader odczytuje z mapy sześciennej promień odbity i załamany i miesza je zależnie od kąta między kierunkiem patrzenia a normalną; współczynnik Fresnela decyduje, jak szybko ta proporcja zmienia się z kątem.',
        },
      },
      {
        name: 'msc_dispersion',
        title: { en: 'Chromatic dispersion', pl: 'Dyspersja chromatyczna' },
        text: {
          en: 'The Fresnel effect with a separate refraction index for each colour channel. The model and the background can be changed.',
          pl: 'Efekt Fresnela z osobnym współczynnikiem załamania dla każdej składowej koloru. Model i tło można zmieniać.',
        },
        about: {
          en: 'A prism splits white light because each wavelength bends by a different amount. Here the refracted ray is computed three times, with a separate ratio for red, green and blue, and each colour channel is read from its own direction, which gives coloured fringes at the edges. The result is mixed with the reflection as in the Fresnel effect.',
          pl: 'Pryzmat rozszczepia białe światło, bo każda długość fali załamuje się inaczej. Tutaj promień załamany jest liczony trzy razy, z osobnym współczynnikiem dla czerwieni, zieleni i błękitu, a każda składowa koloru jest czytana z własnego kierunku, co daje kolorowe obwódki na krawędziach. Wynik jest mieszany z odbiciem jak w efekcie Fresnela.',
        },
      },
      {
        name: 'msc_lighting',
        title: { en: 'Blinn-Phong lighting', pl: 'Oświetlenie Blinna-Phonga' },
        text: {
          en: 'A coarse sphere lit per vertex or per fragment.',
          pl: 'Zgrubna kula oświetlana per wierzchołek albo per fragment.',
        },
        about: {
          en: 'Blinn-Phong lighting: diffuse light from the angle between the normal and the light, and a highlight from the half vector between the light and the view. Per vertex, the light is computed at the corners of a 10 x 10 sphere and blended across each triangle, so the highlight smears and jumps from vertex to vertex; per fragment, it is computed for every pixel and stays round. V switches between the two.',
          pl: 'Oświetlenie Blinna-Phonga: światło rozproszone z kąta między normalną a kierunkiem światła i odblask z wektora połówkowego między światłem a kierunkiem patrzenia. Per wierzchołek światło jest liczone w narożnikach kuli 10 x 10 i interpolowane na trójkątach, więc odblask się rozmywa i skacze od wierzchołka do wierzchołka; per fragment jest liczone dla każdego piksela i pozostaje okrągłe. V przełącza między nimi.',
        },
      },
      {
        name: 'msc_dynamic_texture',
        title: { en: 'Dynamic texture', pl: 'Dynamiczna tekstura' },
        text: {
          en: 'A wire cube rendered every frame into a 64 x 64 texture on another cube.',
          pl: 'Druciany sześcian rysowany co klatkę do tekstury 64 x 64 nałożonej na drugi sześcian.',
        },
        about: {
          en: 'Render to texture: every frame the wire cube is drawn into a framebuffer object of 64 x 64 pixels, and that picture becomes the texture on the faces of the big cube. In 2009 it was copied from the screen with glCopyTexImage2D. F turns on smooth filtering of the small texture.',
          pl: 'Renderowanie do tekstury: co klatkę druciany sześcian jest rysowany do bufora ramki 64 x 64 piksele, a ten obraz staje się teksturą na ścianach dużego sześcianu. W 2009 roku był kopiowany z ekranu funkcją glCopyTexImage2D. F włącza wygładzanie tej małej tekstury.',
        },
      },
      {
        name: 'msc_depth_of_field',
        title: { en: 'Depth of field', pl: 'Głębia ostrości' },
        text: {
          en: 'A separable blur whose width follows the distance from the focal plane, in four scenes inside a cube map they reflect.',
          pl: 'Rozmycie separowalne, którego szerokość zależy od odległości od płaszczyzny ostrości, w czterech scenach wewnątrz odbijanej przez nie mapy sześciennej.',
        },
        about: {
          en: 'As through a camera lens, only what is at the focal distance is sharp. The scene shader writes the distance of each pixel from the focal plane into the alpha channel. Then a blur runs several times, horizontally and then vertically (separable, so much cheaper than a 2D blur), and its width at each pixel follows that distance. Two framebuffers take turns as the source and the target of each pass.',
          pl: 'Jak w obiektywie aparatu, ostre jest tylko to, co leży w odległości ostrości. Shader sceny zapisuje odległość każdego piksela od płaszczyzny ostrości w kanale alfa. Potem kilka razy działa rozmycie, poziomo i pionowo (separowalne, więc dużo tańsze niż rozmycie 2D), a jego szerokość w każdym pikselu zależy od tej odległości. Dwa bufory ramki na zmianę są źródłem i celem kolejnych przebiegów.',
        },
      },
      {
        name: 'msc_bump_mapping',
        title: { en: 'Bump mapping', pl: 'Mapowanie wypukłości' },
        text: {
          en: 'A brick wall as a displaced 512 x 512 grid, or as a flat quad with a normal map generated from that grid.',
          pl: 'Ceglany mur jako przemieszczona siatka 512 x 512 albo płaski prostokąt z mapą normalnych wyliczoną z tej siatki.',
        },
        about: {
          en: 'Two ways to make a wall bumpy. Geometry: a 512 x 512 grid whose vertices are pushed out by a height map, over half a million triangles. Normal map: a flat quad of two triangles whose lighting takes the normal from a texture, which is computed from that grid when the demo starts. G switches between them and W shows the triangles; from the front the two look almost the same.',
          pl: 'Dwa sposoby na wypukły mur. Geometria: siatka 512 x 512, której wierzchołki wypycha mapa wysokości, ponad pół miliona trójkątów. Mapa normalnych: płaski prostokąt z dwóch trójkątów, którego oświetlenie bierze normalną z tekstury, wyliczonej z tej siatki przy starcie dema. G przełącza między nimi, a W pokazuje trójkąty; z przodu oba wyglądają prawie tak samo.',
        },
      },
      {
        name: 'msc_vertex_animation',
        title: { en: 'Vertex animation', pl: 'Animacja wierzchołków' },
        text: {
          en: '10,000 points morphing between a random cloud and three text images, animated in the vertex shader.',
          pl: '10 000 punktów przechodzących między losową chmurą a trzema napisami, animowanych w vertex shaderze.',
        },
        about: {
          en: 'The point sets are uploaded to the GPU once. Every frame the vertex shader gets two of them and the time, and moves each point from its place in one set to its place in the next along an S-curve; after each transition the sets shift by one. Nothing is sent to the GPU while the points fly.',
          pl: 'Zestawy punktów trafiają do GPU raz. Co klatkę vertex shader dostaje dwa z nich i czas, i przesuwa każdy punkt z miejsca w jednym zestawie do miejsca w następnym po krzywej S; po każdym przejściu zestawy przesuwają się o jeden. Podczas lotu punktów nic nie jest wysyłane do GPU.',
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
          en: 'Balls that merge into one surface, found by marching cubes every frame: as glass with chromatic dispersion in a background of your choice, or painted and lit.',
          pl: 'Kule zlewające się w jedną powierzchnię, wyznaczaną co klatkę metodą marching cubes: jako szkło z dyspersją chromatyczną na wybranym tle albo kolorowe i oświetlone.',
        },
        about: {
          en: 'Each ball adds radius² / distance² to a field in space, and the surface is where the field equals 1, so two balls close together merge into one. Every frame the field is sampled on a grid and marching cubes turns it into triangles: each cell of the grid is cut according to which of its corners are inside. The normals come from the slope of the field, which makes the surface smooth. The glass is the dispersion shader of the thesis demos.',
          pl: 'Każda kula dodaje promień² / odległość² do pola w przestrzeni, a powierzchnia jest tam, gdzie pole równa się 1, więc dwie bliskie kule zlewają się w jedną. Co klatkę pole jest próbkowane na siatce, a marching cubes zamienia je w trójkąty: każda komórka siatki jest przecinana zależnie od tego, które jej narożniki są w środku. Normalne pochodzą z nachylenia pola, dzięki czemu powierzchnia jest gładka. Szkło to shader dyspersji z dem pracy magisterskiej.',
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
        about: {
          en: 'My first program with OpenGL, from before triangles and light. The solids are points placed by their formulas, a sphere from two angles, a vase whose radius follows a cosine along its height, a surface z = f(x, y), and rings of lines through them. Their size and how dense the points are can be changed.',
          pl: 'Mój pierwszy program w OpenGL, sprzed trójkątów i światła. Bryły to punkty rozmieszczone według wzorów, kula z dwóch kątów, wazon, którego promień zmienia się wzdłuż wysokości jak cosinus, powierzchnia z = f(x, y), i pierścienie linii przez nie. Można zmieniać ich rozmiar i gęstość punktów.',
        },
      },
      {
        name: 'retro_002_snow',
        title: { en: 'Snow', pl: 'Śnieg' },
        text: {
          en: 'Snowflakes, each drifting its own way down.',
          pl: 'Płatki śniegu, z których każdy opada po swojemu.',
        },
        about: {
          en: 'Every snowflake is a small Koch snowflake: a triangle whose sides are replaced, again and again, by four shorter segments with a spike in the middle. Each flake has its own size, speed, drift and spin. Today they are all instances of one shape, drawn in one call; in 2006 each was a list of glVertex calls, every frame.',
          pl: 'Każdy płatek to mały płatek Kocha: trójkąt, którego boki są raz po raz zastępowane czterema krótszymi odcinkami z ostrzem pośrodku. Każdy płatek ma własny rozmiar, prędkość, dryf i obrót. Dziś wszystkie są instancjami jednego kształtu, rysowanymi jednym wywołaniem; w 2006 roku każdy był listą wywołań glVertex, co klatkę.',
        },
      },
      {
        name: 'retro_003_solar_system',
        title: { en: 'Solar system', pl: 'Układ Słoneczny' },
        text: {
          en: 'The planets and their moons on tilted orbits, with orbit lines and motion blur.',
          pl: 'Planety i ich księżyce na nachylonych orbitach, z liniami orbit i rozmyciem ruchu.',
        },
        about: {
          en: 'Each body circles its parent on a tilted orbit, so the moons follow their planets: a hierarchy of transformations, as on the matrix stack of OpenGL 1.1. Sizes, distances and speeds are made up to look good, not to scale. Motion blur blends each frame into the ones before it.',
          pl: 'Każde ciało krąży wokół swojego rodzica po nachylonej orbicie, więc księżyce podążają za planetami: hierarchia przekształceń, jak na stosie macierzy OpenGL 1.1. Rozmiary, odległości i prędkości są dobrane tak, by dobrze wyglądały, nie w skali. Rozmycie ruchu miesza każdą klatkę z poprzednimi.',
        },
      },
      {
        name: 'retro_004_light_shadow',
        title: { en: 'Light and shading', pl: 'Światło i cieniowanie' },
        text: {
          en: 'A lit sphere, cone, box and cylinder with smooth or flat shading and motion blur.',
          pl: 'Oświetlona kula, stożek, prostopadłościan i walec z cieniowaniem gładkim lub płaskim i rozmyciem ruchu.',
        },
        about: {
          en: 'The solids are built triangle by triangle with a normal at each vertex, and lit by one light with a sharp highlight, per vertex, as OpenGL 1.1 did it. Flat shading gives each triangle one colour, taken from one of its vertices; smooth shading blends the colours of the vertices across the triangle.',
          pl: 'Bryły są budowane trójkąt po trójkącie z normalną w każdym wierzchołku i oświetlane jednym światłem z ostrym odblaskiem, per wierzchołek, tak jak robił to OpenGL 1.1. Cieniowanie płaskie daje każdemu trójkątowi jeden kolor, wzięty z jednego z jego wierzchołków; gładkie miesza kolory wierzchołków na całym trójkącie.',
        },
      },
      {
        name: 'retro_005_snow_koch',
        title: { en: 'Koch snow', pl: 'Śnieg Kocha' },
        text: {
          en: 'Snow of Koch fractal flakes with fog, light and motion blur, and the flake itself to reshape.',
          pl: 'Śnieg z płatków fraktala Kocha z mgłą, światłem i rozmyciem ruchu oraz sam płatek do przekształcania.',
        },
        about: {
          en: 'The Koch snowflake up close: start with a polygon, replace the middle third of each side with two sides of a smaller triangle, and repeat. The number of steps, the corners of the starting polygon and random spikes change its shape. Behind it falls the snow, with light and linear fog, as glFog did it.',
          pl: 'Płatek Kocha z bliska: zaczynamy od wielokąta, środkową jedną trzecią każdego boku zastępujemy dwoma bokami mniejszego trójkąta i powtarzamy. Liczba kroków, liczba narożników wielokąta i losowe ostrza zmieniają jego kształt. Za nim pada śnieg, ze światłem i liniową mgłą, jak robił to glFog.',
        },
      },
      {
        name: 'retro_005_anaglyph',
        title: { en: 'Koch snow in 3D', pl: 'Śnieg Kocha w 3D' },
        text: {
          en: 'The same scene in red and green 3D for anaglyph glasses.',
          pl: 'Ta sama scena w czerwono-zielonym 3D dla okularów anaglifowych.',
        },
        about: {
          en: 'The scene is drawn twice, from two eye positions a little apart: once only into the red channel and once only into the green one. Through red and green glasses each eye sees only its own picture, and the brain puts the two together into depth.',
          pl: 'Scena jest rysowana dwa razy, z dwóch lekko przesuniętych pozycji oczu: raz tylko do kanału czerwonego, raz tylko do zielonego. Przez czerwono-zielone okulary każde oko widzi tylko swój obraz, a mózg składa je w głębię.',
        },
      },
      {
        name: 'retro_006_stl_viewer',
        title: { en: 'STL viewer', pl: 'Przeglądarka STL' },
        text: {
          en: 'Fourteen STL models to turn around, filled or as a wireframe.',
          pl: 'Czternaście modeli STL do obracania, wypełnionych albo jako siatka.',
        },
        about: {
          en: 'A binary STL file is a list of triangles, each with a normal and three corners: the format of 3D printers. The viewer checks the size of the file before reading it, scales the model to fit the view and draws it lit, filled or as a wireframe. In the browser a model is downloaded only when it is chosen.',
          pl: 'Binarny plik STL to lista trójkątów, każdy z normalną i trzema narożnikami: format drukarek 3D. Przeglądarka sprawdza rozmiar pliku przed odczytem, skaluje model do widoku i rysuje go oświetlonego, wypełnionego albo jako siatkę. W przeglądarce internetowej model jest pobierany dopiero, gdy zostanie wybrany.',
        },
      },
      {
        name: 'retro_008_motion_blur',
        title: { en: 'Motion blur', pl: 'Rozmycie ruchu' },
        text: {
          en: 'A spinning block of 512 cubes, each frame blended into the ones before it.',
          pl: 'Wirujący blok 512 sześcianów; każda klatka miesza się z poprzednimi.',
        },
        about: {
          en: 'In 2006 this was the accumulation buffer of OpenGL. Now each new frame is blended into a half float texture that keeps the history, and the weight of the new frame decides how long the trail is; [ and ] change it. The 512 cubes are instances of one cube, drawn in one call.',
          pl: 'W 2006 roku był to bufor akumulacji OpenGL. Teraz każda nowa klatka jest mieszana z teksturą typu half float, która przechowuje historię, a waga nowej klatki decyduje o długości smugi; zmieniają ją [ i ]. 512 sześcianów to instancje jednego sześcianu, rysowane jednym wywołaniem.',
        },
      },
    ],
  },
  {
    id: 'glow',
    title: { en: 'Glow (2007, rebuilt)', pl: 'Glow (2007, rekonstrukcja)' },
    intro: {
      en: 'A screensaver I wrote in 2007: glowing points, each a blurred sprite added to what is behind it. Its source is lost; the installer, ' +
        'its settings window and a video are left, so this is a rebuild that keeps every setting of the original and adds many more.',
      pl: 'Wygaszacz ekranu, który napisałem w 2007 roku: świecące punkty, każdy jako rozmyty sprite dodany do tego, co pod nim. Kod źródłowy zaginął; ' +
        'zostały instalator, okno ustawień i film, więc to rekonstrukcja, która zachowuje wszystkie ustawienia oryginału i dodaje wiele nowych.',
    },
    source: 'https://github.com/marekkijo/sandbox/tree/main/glow',
    video: 'https://www.youtube.com/watch?v=AmnGyBpe4eE',
    demos: [
      {
        name: 'glow',
        title: { en: 'Glow', pl: 'Glow' },
        text: {
          en: 'Up to 100,000 glowing particles: orbits, a galaxy, a vortex, a swarm, fireworks, shapes they fly between, five sprites, five kinds of blending, trails and bloom. Eight presets, the first one the screensaver of 2007.',
          pl: 'Do 100 000 świecących cząstek: orbity, galaktyka, wir, rój, fajerwerki, kształty, między którymi przelatują, pięć sprite\'ów, pięć rodzajów mieszania, smugi i bloom. Osiem presetów, pierwszy to wygaszacz z 2007 roku.',
        },
        about: {
          en: 'Every particle is one square facing the camera, drawn by instancing, with a sprite computed in the fragment shader. Additive blending is what makes them glow: where they overlap the light adds up. The HDR mode adds without a limit in a half float image and tone maps the result with the ACES curve; bloom blurs the bright parts at half the size and adds them again. Trails fade the previous frame towards the background instead of clearing it. The shapes are animated by tweener, the animation library of RealChess: the shape is cut into slices, each with a tween of its own, delayed one after another, with any of its 31 easings.',
          pl: 'Każda cząstka to jeden kwadrat zwrócony do kamery, rysowany instancjonowaniem, ze spritem liczonym w fragment shaderze. To mieszanie addytywne sprawia, że świecą: tam, gdzie się nakładają, światło się sumuje. Tryb HDR dodaje bez ograniczenia w obrazie half float i mapuje wynik krzywą ACES; bloom rozmywa jasne miejsca w połowie rozdzielczości i dodaje je ponownie. Smugi wygaszają poprzednią klatkę w stronę tła zamiast ją czyścić. Kształty animuje tweener, biblioteka animacji z RealChess: kształt jest pocięty na plastry, każdy z własną animacją, opóźnioną jedna po drugiej, z dowolną z 31 funkcji wygładzania.',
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
            'Threefold repetition, the fifty-move rule and insufficient material end the game in a draw. ' +
            'View (V) switches the 2D board of 2010 to 3D, with two piece sets on that board: the shapes of the Khronos "A Beautiful Game" set ' +
            '(CC BY 4.0, by Moeen Sayed and Mujtaba Sayed) or pieces the game turns itself, both in marble the game makes. ' +
            'Drag to turn the board, scroll or pinch to zoom; with two players or two computers the camera flies over the board to the side to move.',
          pl: 'Szachy przeciw komputerowi, komputer przeciw sobie albo dwóch graczy, z ruchami animowanymi przez tweener. ' +
            'Trzykrotne powtórzenie pozycji, zasada 50 ruchów i brak materiału kończą grę remisem. ' +
            'Widok (V) zamienia planszę 2D z 2010 na 3D, z dwoma zestawami figur na tej planszy: kształty zestawu Khronos „A Beautiful Game” ' +
            '(CC BY 4.0, autorzy Moeen Sayed i Mujtaba Sayed) albo figury toczone przez samą grę, oba w marmurze generowanym przez grę. ' +
            'Przeciągnij, aby obrócić planszę, przewiń lub uszczypnij, aby przybliżyć; przy dwóch graczach lub dwóch komputerach kamera przelatuje nad planszą na stronę, która ma ruch.',
        },
        about: {
          en: 'The engine of 2010 tries the moves of both sides a few moves ahead, deeper on each level, scores material and checkmates, and picks at random among the best moves. Every piece glides with a tween of tweener, and the camera flight over the board is a tween too; the computer starts thinking only after the camera has landed. The turned pieces are profiles spun around their axis, the Khronos pieces keep only their shapes, and both get one marble texture, drawn by the game, wrapped around each piece.',
          pl: 'Silnik z 2010 roku sprawdza ruchy obu stron kilka posunięć do przodu, tym głębiej, im wyższy poziom, liczy materiał i maty i losuje jeden z najlepszych ruchów. Każda figura przesuwa się tweenem z biblioteki tweener, a przelot kamery nad planszą to też tween; komputer zaczyna myśleć dopiero, gdy kamera wyląduje. Figury toczone to profile obrócone wokół osi, figury Khronos zachowują tylko kształt, a obie dostają jedną teksturę marmuru, rysowaną przez grę i owiniętą wokół całej figury.',
        },
      },
      {
        name: 'tweener_demo',
        title: { en: 'Tweener', pl: 'Tweener' },
        text: {
          en: 'The animation library of RealChess on its own. Curves: each of the 31 easings animates a value while a linear tween moves the time axis, ' +
            'and the plot is drawn from what the library writes, frame by frame; tap a curve to open it in the Point view. Point: tap to send a point there with the chosen easing, ' +
            'next to the same trip done linearly. Source: sandbox/tweener.',
          pl: 'Biblioteka animacji z RealChess osobno. Krzywe: każda z 31 funkcji animuje wartość, a liniowy tween przesuwa oś czasu; ' +
            'wykres powstaje z tego, co biblioteka zapisuje, klatka po klatce; dotknij krzywej, aby otworzyć ją w widoku Punkt. Punkt: dotknij, aby wysłać tam punkt z wybraną funkcją, ' +
            'obok tej samej drogi pokonanej liniowo. Kod: sandbox/tweener.',
        },
        about: {
          en: 'tweener keeps a list of tweens. Every frame it moves each one to the current time, writes the eased value into the int, float or double it was given and, when the time is up, sets the exact end value and calls the callback, which may start the next tween. The easings are the classic equations of Robert Penner. The clock counts milliseconds since the start in double precision, so long sessions don\'t judder.',
          pl: 'tweener trzyma listę tweenów. Co klatkę przesuwa każdy z nich do bieżącego czasu, zapisuje wygładzoną wartość do podanej zmiennej int, float lub double, a gdy czas minie, ustawia dokładną wartość końcową i wywołuje funkcję zwrotną, która może uruchomić kolejny tween. Funkcje wygładzania to klasyczne wzory Roberta Pennera. Zegar liczy milisekundy od startu w podwójnej precyzji, więc animacje nie drgają nawet po wielu godzinach.',
        },
      },
    ],
  },
  {
    id: 'tictactoe3d',
    title: { en: 'TicTacToe 3D (rebuilt)', pl: 'Kółko i krzyżyk 3D (rekonstrukcja)' },
    intro: {
      en: 'Noughts and crosses in a cube, which I wrote in OpenGL years ago. Only a video is left, so this is a rebuild from it and from what I remember.',
      pl: 'Kółko i krzyżyk w sześcianie, które napisałem w OpenGL lata temu. Został tylko film, więc to rekonstrukcja z niego i z tego, co pamiętam.',
    },
    source: 'https://github.com/marekkijo/sandbox/tree/main/tictactoe3d',
    video: 'https://www.youtube.com/watch?v=dIpI1zB4uWA',
    demos: [
      {
        name: 'tictactoe3d',
        title: { en: 'TicTacToe 3D', pl: 'Kółko i krzyżyk 3D' },
        text: {
          en: 'A cube of 3, 4 or 5 cells a side, against the computer or a friend. Turn the cube with the mouse and choose the move in its slices beside it; the slice and the cell light up in the cube.',
          pl: 'Sześcian o boku 3, 4 albo 5 pól, przeciw komputerowi albo drugiej osobie. Sześcian obraca się myszą, a ruch wybiera się w jego warstwach obok; warstwa i pole podświetlają się w sześcianie.',
        },
        about: {
          en: 'A full line of one mark wins in any of the 13 directions, across the diagonals of the whole cube too: 49 lines in 3 × 3 × 3, 76 in 4 × 4 × 4, 109 in 5 × 5 × 5. In 3 × 3 × 3 the first player who takes the center cannot lose, so a switch forbids it as the first move. The computer looks ahead with minimax and alpha-beta pruning over the most promising moves, deeper and deeper while a budget lasts, and scores a position by the lines still open to one player only.',
          pl: 'Pełna linia jednego znaku wygrywa w każdym z 13 kierunków, także po przekątnych całego sześcianu: 49 linii w 3 × 3 × 3, 76 w 4 × 4 × 4, 109 w 5 × 5 × 5. W 3 × 3 × 3 pierwszy gracz, który zajmie środek, nie może przegrać, więc przełącznik zabrania go w pierwszym ruchu. Komputer patrzy w przód algorytmem minimax z cięciami alfa-beta po najbardziej obiecujących ruchach, coraz głębiej, dopóki starcza budżetu, i ocenia pozycję po liniach otwartych jeszcze tylko dla jednego gracza.',
        },
      },
    ],
  },
  {
    id: 'clouds',
    title: { en: 'Clouds (rebuilt)', pl: 'Chmury (rekonstrukcja)' },
    intro: {
      en: 'A quite amateur experiment from long ago: a cloud as I imagined it could be done, thought up without the papers that already described it. A proof of concept, rebuilt from a video.',
      pl: 'Całkiem amatorski eksperyment sprzed lat: chmura tak, jak wyobrażałem sobie, że da się ją zrobić, wymyślona bez prac, które już to opisywały. Proof of concept, odtworzony z filmu.',
    },
    source: 'https://github.com/marekkijo/sandbox/tree/main/clouds',
    video: 'https://www.youtube.com/watch?v=2GSG4ZeNZnM',
    demos: [
      {
        name: 'clouds',
        title: { en: 'Clouds', pl: 'Chmury' },
        text: {
          en: 'A cloud of blurred sprites lit by a light that turns around it. Turn the cloud with the mouse, the light with the right button or two fingers.',
          pl: 'Chmura z rozmytych sprite\'ów oświetlona światłem, które krąży wokół niej. Chmurę obraca się myszą, światło prawym przyciskiem albo dwoma palcami.',
        },
        about: {
          en: 'Each point of the cloud is a gaussian blob. The blobs are sorted from the back to the front every frame, so the nearer ones cover the farther ones. Every blob has a normal, the direction out of the center with a small random tilt, and its brightness follows the angle between that normal and the light: the side facing the light is bright, the far side dark. As an extra, the shading can follow the path of the light instead: the points are counted in a coarse grid, and a blob is darker the more cloud lies between it and the light.',
          pl: 'Każdy punkt chmury to gaussowski rozmyty blob. Co klatkę bloby są sortowane od tyłu do przodu, więc bliższe zakrywają dalsze. Każdy blob ma normalną, kierunek od środka z małym losowym odchyleniem, a jego jasność zależy od kąta między tą normalną a światłem: strona zwrócona do światła jest jasna, druga ciemna. Dodatkowo cieniowanie może iść za drogą światła: punkty są zliczane w zgrubnej siatce i blob jest tym ciemniejszy, im więcej chmury leży między nim a światłem.',
        },
      },
    ],
  },
  {
    id: 'tsp',
    title: { en: 'Travelling salesman (rebuilt)', pl: 'Problem komiwojażera (rekonstrukcja)' },
    intro: {
      en: 'The travelling salesman problem solved by an artificial neural network, which I wrote years ago. Only a video is left, so this is a rebuild.',
      pl: 'Problem komiwojażera rozwiązywany siecią neuronową, którą napisałem lata temu. Został tylko film, więc to rekonstrukcja.',
    },
    source: 'https://github.com/marekkijo/sandbox/tree/main/tsp',
    video: 'https://www.youtube.com/watch?v=L7lmUd2WyWg',
    demos: [
      {
        name: 'tsp',
        title: { en: 'TSP', pl: 'Komiwojażer' },
        text: {
          en: 'A ring of neurons stretches over the cities until it passes through all of them, next to nearest neighbour with 2-opt. Click to add cities, drag them while it learns, or try it on a sphere.',
          pl: 'Pierścień neuronów rozciąga się na miasta, aż przejdzie przez wszystkie, obok najbliższego sąsiada z 2-opt. Kliknięcie dodaje miasto, można je przeciągać w trakcie uczenia albo spróbować na kuli.',
        },
        about: {
          en: 'The network is a self-organizing map of Kohonen. Every iteration a random city pulls the neuron nearest to it, the winner, and the neurons next to the winner along the ring, less the farther they are. The pull and the reach of the neighbourhood shrink as it learns, so the ring first takes the rough shape of the cities and then settles through every one of them; the order of their winners along the ring is the tour. Point at a city to see its winner and the neighbours it pulls.',
          pl: 'Sieć to samoorganizująca się mapa Kohonena. W każdej iteracji losowe miasto przyciąga najbliższy mu neuron, zwycięzcę, i sąsiadów zwycięzcy na pierścieniu, tym słabiej, im są dalej. Siła i zasięg sąsiedztwa maleją w trakcie uczenia, więc pierścień najpierw przyjmuje ogólny kształt miast, a potem układa się przez każde z nich; kolejność ich zwycięzców na pierścieniu to trasa. Wskazanie miasta pokazuje jego zwycięzcę i sąsiadów, których przyciąga.',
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
        about: {
          en: 'The world is a flat grid of walls. For every column of the screen a ray goes out from the player at its angle in the field of view until it hits a wall. The distance, measured along the direction of view so that walls do not bulge, gives the height of that column of wall, and the place where the ray hit gives the column of the texture. Nothing here is 3D: it is 2D geometry, one ray per column of pixels.',
          pl: 'Świat to płaska siatka ścian. Dla każdej kolumny ekranu z pozycji gracza wychodzi promień pod swoim kątem w polu widzenia, aż trafi w ścianę. Odległość, mierzona wzdłuż kierunku patrzenia, żeby ściany się nie wybrzuszały, daje wysokość tej kolumny ściany, a miejsce trafienia daje kolumnę tekstury. Nie ma tu 3D: to geometria 2D, jeden promień na kolumnę pikseli.',
        },
      },
      {
        name: 'wolf_sprite_voxelizer',
        title: { en: 'Sprite voxelizer', pl: 'Wokselizator sprite\'ów' },
        text: { en: '2D sprites turned into 3D voxel models.', pl: 'Sprite\'y 2D zamienione w wokselowe modele 3D.' },
        about: {
          en: 'A sprite is a flat 64 x 64 picture. The voxelizer pushes it through a block of 64 x 64 x 64 voxels from the front and the back, then the same picture seen from the sides carves away what it does not cover. Every voxel that is left becomes a small cube with the colour of its pixel, all in one mesh.',
          pl: 'Sprite to płaski obrazek 64 x 64. Wokselizator przepycha go przez blok 64 x 64 x 64 wokseli od przodu i od tyłu, a potem ten sam obrazek widziany z boków wycina to, czego nie zakrywa. Każdy pozostały woksel staje się małym sześcianem w kolorze swojego piksela, wszystkie w jednej siatce.',
        },
      },
      {
        name: 'wolf_vswap_file_viewer',
        title: { en: 'Texture viewer', pl: 'Przeglądarka tekstur' },
        text: {
          en: 'The wall textures and the sprites the raycaster draws with, one by one.',
          pl: 'Tekstury ścian i sprite\'y, którymi rysuje raycaster, jedna po drugiej.',
        },
        about: {
          en: 'VSWAP is the file in which Wolfenstein 3D kept its pictures: 64 x 64 wall textures stored column by column and sprites stored as runs of columns, in a palette of 256 colours. The viewer decodes them one at a time. The file here has the same format, filled with pictures that a script of mine generates.',
          pl: 'VSWAP to plik, w którym Wolfenstein 3D trzymał grafikę: tekstury ścian 64 x 64 zapisane kolumna po kolumnie i sprite\'y zapisane jako odcinki kolumn, w palecie 256 kolorów. Przeglądarka dekoduje je po kolei. Plik tutaj ma ten sam format, wypełniony obrazkami generowanymi przez mój skrypt.',
        },
      },
      {
        name: 'wolf_geometry_test',
        title: { en: 'Ray search test', pl: 'Test szukania promieniem' },
        text: {
          en: 'A map from above that marks the walls a ray from the player looks at and the ones it hits: a test of the search order of the raycaster.',
          pl: 'Mapa z góry z zaznaczonymi ścianami, które sprawdza promień wypuszczony przez gracza, i tymi, w które trafia: test kolejności przeszukiwania w raycasterze.',
        },
        about: {
          en: 'To find the wall a ray hits, the raycaster checks the blocks of the map in ever larger L-shaped rings around the player, on the side the ray points to, and stops at the first ring with a hit. Seen from above, this shows which blocks a ray from the player checks and which wall it hits, so the order of the search can be checked and made shorter.',
          pl: 'Żeby znaleźć ścianę, w którą trafia promień, raycaster sprawdza bloki mapy w coraz większych pierścieniach w kształcie litery L wokół gracza, po stronie, w którą leci promień, i kończy na pierwszym pierścieniu z trafieniem. Widok z góry pokazuje, które bloki sprawdza promień wypuszczony przez gracza i w którą ścianę trafia, więc kolejność przeszukiwania można sprawdzić i skrócić.',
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
        about: {
          en: 'Q-learning turns the game into a small state (where the ball is and where it goes, relative to the paddle) and keeps a table of how good each move turned out in each state: a hit is rewarded, a miss punished, and the table is updated after every step. Neuroevolution lets 25 small neural networks play at once; the best are kept and copied, with small random changes, into the next generation. The chart shows how many times the paddle hits each ball as it learns.',
          pl: 'Q-learning zamienia grę w mały stan (gdzie jest piłka i dokąd leci, względem paletki) i prowadzi tabelę, jak dobry okazał się każdy ruch w każdym stanie: trafienie jest nagradzane, pudło karane, a tabela aktualizowana po każdym kroku. Neuroewolucja pozwala grać jednocześnie 25 małym sieciom neuronowym; najlepsze są zachowywane i kopiowane, z drobnymi losowymi zmianami, do następnego pokolenia. Wykres pokazuje, ile razy paletka odbija każdą piłkę w miarę nauki.',
        },
      },
    ],
  },
  {
    id: 'glass',
    title: { en: 'Light through glass (2026)', pl: 'Światło w szkle (2026)' },
    intro: {
      en: 'A new take on chromatic dispersion and metaballs of 2009. Those refracted light once, at the first surface; ' +
        'here it is refracted and reflected as many times as it really is, with an index for every wavelength, traced per pixel on the GPU.',
      pl: 'Nowe podejście do dyspersji chromatycznej i metaballi z 2009 roku. Tamte załamywały światło raz, na pierwszej powierzchni; ' +
        'tutaj jest załamywane i odbijane tyle razy, ile naprawdę, z osobnym współczynnikiem dla każdej długości fali, śledzone dla każdego piksela na GPU.',
    },
    source: 'https://github.com/marekkijo/sandbox/tree/main/glass',
    demos: [
      {
        name: 'glass',
        title: { en: 'Glass', pl: 'Szkło' },
        text: {
          en: 'Multiple refraction with dispersion, in clear, turbid or graded glass: metaballs, a diamond, a prism, a lens, a goblet and more, with caustics on the floor. ' +
            'Path tracing, a fast ray tree or the 2009 approximation, to compare.',
          pl: 'Wielokrotne załamanie z dyspersją, w szkle przezroczystym, mętnym albo gradientowym: metaballe, diament, pryzmat, soczewka, kielich i inne, z kaustykami na podłodze. ' +
            'Śledzenie ścieżek, szybkie drzewo promieni albo przybliżenie z 2009 roku, do porównania.',
        },
        about: {
          en: 'The path tracer gives every path of light one wavelength. At each surface it is reflected or refracted with the probability the Fresnel equations give, totally reflected where Snell\'s law has no answer, and refracted by the index of its own wavelength (Cauchy\'s formula from the index and the Abbe number of the material), so white light splits into colours; the colours are put together with the CIE colour matching functions. In turbid glass light is scattered after a random distance; in graded glass the index grows towards the inside and the ray bends on its way. Frames add up while nothing changes, so the picture is noisy for a moment after every change. The ray tree is fast and without noise: for a few wavelengths it splits the ray at every surface and follows both parts.',
          pl: 'Śledzenie ścieżek daje każdej ścieżce światła jedną długość fali. Na każdej powierzchni światło odbija się albo załamuje z prawdopodobieństwem z równań Fresnela, odbija się całkowicie tam, gdzie prawo Snelliusa nie ma rozwiązania, i załamuje ze współczynnikiem swojej długości fali (wzór Cauchy\'ego z współczynnika załamania i liczby Abbego materiału), więc białe światło rozszczepia się na kolory; kolory są składane funkcjami dopasowania barw CIE. W mętnym szkle światło jest rozpraszane po losowej drodze; w szkle gradientowym współczynnik rośnie w głąb i promień zakrzywia się po drodze. Klatki się sumują, dopóki nic się nie zmienia, więc po każdej zmianie obraz przez chwilę szumi. Drzewo promieni jest szybkie i bez szumu: dla kilku długości fali rozdziela promień na każdej powierzchni i śledzi obie części.',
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
  'Auto-rotate': 'Automatyczny obrót',
  'Auto-rotate the cube in the texture': 'Automatyczny obrót sześcianu w teksturze',
  'Focal distance': 'Odległość ostrości',
  'Focal range': 'Zakres ostrości',
  'Blur power': 'Siła rozmycia',
  'Blur passes': 'Przebiegi rozmycia',
  'Cubes': 'Sześciany',
  'Bumps made by': 'Wypukłości z',
  'Geometry': 'Geometrii',
  'Normal map': 'Mapy normalnych',
  'Point size': 'Rozmiar punktu',
  'Torus': 'Torus',
  'Three glass balls': 'Trzy szklane kule',
  'Four balls (2009)': 'Cztery kule (2009)',
  'Torus knot': 'Węzeł torusowy',
  'Background': 'Tło',
  'Lake': 'Jezioro',
  'Church': 'Kościół',
  'Meadow': 'Łąka',
  'Beach': 'Plaża',
  'Snowy field': 'Zaśnieżone pole',
  'Shanghai at night': 'Szanghaj nocą',
  'Leadenhall Market': 'Leadenhall Market',
  'None': 'Brak',
  'Rounded cube': 'Zaokrąglony sześcian',
  'Sunset': 'Zachód słońca',
  'Studio': 'Studio',
  'Checkerboard': 'Szachownica',
  'Scene': 'Scena',
  'Cube of cubes': 'Sześcian z sześcianów',
  'Avenue of spheres': 'Aleja kul',
  'Spiral of rings': 'Spirala pierścieni',
  'Colonnade': 'Kolumnada',
  'Environment map': 'Mapa otoczenia',
  'Reflections': 'Odbicia',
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
  '3D: Khronos set': '3D: Khronos',
  '3D: turned pieces': '3D: toczone',
  'Curves': 'Krzywe',
  'Point': 'Punkt',
  'Easing': 'Funkcja',
  'Duration (s)': 'Czas trwania (s)',
  'Compare with LINEAR': 'Porównaj z LINEAR',
  'Curves: open an easing in the Point view; Point: send the point there': 'Krzywe: otwórz funkcję w widoku Punkt; Punkt: wyślij tam punkt',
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
  // Glass
  'Renderer': 'Renderowanie',
  'Path tracing': 'Ścieżki',
  'Ray tree': 'Drzewo promieni',
  'As in 2009': 'Jak w 2009',
  'Metaballs': 'Metaballe',
  'Prism': 'Pryzmat',
  'Diamond': 'Diament',
  'Lens': 'Soczewka',
  'Water': 'Woda',
  'Crown glass': 'Szkło kronowe',
  'Flint glass': 'Szkło flintowe',
  'Exaggerated': 'Przesadzona',
  'Custom': 'Własny',
  'Index of refraction': 'Współczynnik załamania',
  'Abbe number (less is more dispersion)': 'Liczba Abbego (mniej to większa dyspersja)',
  'Medium': 'Ośrodek',
  'Clear': 'Przezroczysty',
  'Turbid': 'Mętny',
  'Graded index': 'Gradientowy',
  'Turbid and graded': 'Mętny i gradientowy',
  'Turbidity': 'Mętność',
  'Scattering forward': 'Rozpraszanie do przodu',
  'Index growth inside': 'Wzrost współczynnika w głąb',
  'Growth depth': 'Głębokość wzrostu',
  'Tint': 'Zabarwienie',
  'Amber': 'Bursztyn',
  'Ruby': 'Rubin',
  'Emerald': 'Szmaragd',
  'Sapphire': 'Szafir',
  'Smoke': 'Dymne',
  'Tint strength': 'Siła zabarwienia',
  'Bounces': 'Odbicia',
  'Wavelengths': 'Długości fal',
  'Samples per frame': 'Próbki na klatkę',
  'Resolution': 'Rozdzielczość',
  'Half': 'Połowa',
  'Quarter': 'Ćwierć',
  'Background brightness': 'Jasność tła',
  'Floor and lamp': 'Podłoga i lampa',
  'Lamp size': 'Rozmiar lampy',
  'Lamp brightness': 'Jasność lampy',
  'Exposure': 'Ekspozycja',
  'Move the lamp': 'Przesuwanie lampy',
  // Glow, TicTacToe 3D, Clouds, TSP
  'A click': 'Kliknięcie',
  'Add a city (or new cities)': 'Dodanie miasta (albo nowe miasta)',
  'Additive': 'Addytywne',
  'Adds a city': 'Dodaje miasto',
  'Alpha': 'Alfa',
  'Ambient light': 'Światło otoczenia',
  'Animate second blue': 'Animacja drugiego niebieskiego',
  'Animate second green': 'Animacja drugiego zielonego',
  'Animate second red': 'Animacja drugiego czerwonego',
  'Base blue': 'Bazowy niebieski',
  'Base green': 'Bazowy zielony',
  'Base red': 'Bazowy czerwony',
  'Base to second': 'Od bazowego do drugiego',
  'Billow': 'Kłębienie',
  'Billowing': 'Siła kłębienia',
  'Black': 'Czarne',
  'Blending': 'Mieszanie',
  'Bloom radius': 'Promień bloomu',
  'Bloom strength': 'Siła bloomu',
  'Bloom threshold': 'Próg bloomu',
  'Both': 'Oba',
  'By distance': 'Wg odległości',
  'By life': 'Wg życia',
  'By speed': 'Wg prędkości',
  'By the normals (original)': 'Wg normalnych (oryginał)',
  'By the path of the light': 'Wg drogi światła',
  'Chart': 'Wykres',
  'Circle': 'Okrąg',
  'Cities': 'Miasta',
  'Clusters': 'Skupiska',
  'Cold': 'Zimne',
  'Colors': 'Kolory',
  'Computer': 'Komputer',
  'Computer against computer': 'Komputer przeciw komputerowi',
  'Count': 'Liczba',
  'Cube': 'Sześcian',
  'Day': 'Dzień',
  'Denser in the middle': 'Gęściej w środku',
  'Dot': 'Kropka',
  'Easy': 'Łatwy',
  'Fire': 'Ogień',
  'Fireflies': 'Świetliki',
  'Fireworks': 'Fajerwerki',
  'Flat': 'Płaska',
  'Follow pointer': 'Za wskaźnikiem',
  'Fountain': 'Fontanna',
  'Frame rate': 'Klatki na sekundę',
  'From the back': 'Od tyłu',
  'From the left': 'Od lewej',
  'Galaxy': 'Galaktyka',
  'Gaussian': 'Gaussowski',
  'Gravity': 'Grawitacja',
  'Grid': 'Siatka',
  'HDR, tone mapped': 'HDR z mapowaniem tonów',
  'Hard': 'Trudny',
  'Helix': 'Helisa',
  'Hold time': 'Czas zatrzymania',
  'Ice': 'Lód',
  'Ink': 'Atrament',
  'Iterations per frame': 'Iteracje na klatkę',
  'Largest size': 'Największy rozmiar',
  'Largest sprite': 'Największy sprite',
  'Layers from the top': 'Warstwy od góry',
  'Learn again': 'Ucz od nowa',
  'Learning rate': 'Tempo uczenia',
  'Letters': 'Litery',
  'Light height': 'Wysokość światła',
  'Light speed': 'Prędkość światła',
  'Light turns by itself': 'Światło krąży samo',
  'Lines through the cell': 'Linie przez pole',
  'Makes new cities': 'Tworzy nowe miasta',
  'Min to max': 'Od min do max',
  'Morph time': 'Czas przejścia',
  'Motion': 'Ruch',
  'Move a city; rotate the sphere': 'Przesuwanie miasta; obrót kuli',
  'Move the light around': 'Obrót światła',
  'Move the point they follow': 'Przesuwanie punktu, za którym lecą',
  'Multiply': 'Mnożenie',
  'Neighbourhood': 'Sąsiedztwo',
  'Neighbourhood half-life': 'Półokres sąsiedztwa',
  'Neon tornado': 'Neonowe tornado',
  'Neurons per city': 'Neurony na miasto',
  'New cities': 'Nowe miasta',
  'New cloud': 'Nowa chmura',
  'Next shape by itself': 'Następny kształt sam',
  'Night': 'Noc',
  'Night blue': 'Nocny granat',
  'No center as the first move': 'Bez środka w pierwszym ruchu',
  'Noise': 'Szum',
  'Normal': 'Normalny',
  'Normal tilt': 'Odchylenie normalnych',
  'Number of cities': 'Liczba miast',
  'Numbers': 'Liczby',
  'One iteration': 'Jedna iteracja',
  'Opacity': 'Krycie',
  'Orbits': 'Orbity',
  'Palette': 'Paleta',
  'Particles': 'Cząstki',
  'Pause': 'Pauza',
  'Place a mark (in the slices)': 'Postawienie znaku (w warstwach)',
  'Plane': 'Płaszczyzna',
  'Players': 'Gracze',
  'Points': 'Punkty',
  'Rainbow': 'Tęcza',
  'Random': 'Losowo',
  'Rate half-life': 'Półokres tempa',
  'Remove all cities': 'Usuń wszystkie miasta',
  'Ring': 'Pierścień',
  'Ring of neurons': 'Pierścień neuronów',
  'Rotate the cloud': 'Obrót chmury',
  'Rotate the cube': 'Obrót sześcianu',
  'Rotation X': 'Prędkość obrotu X',
  'Rotation Y': 'Prędkość obrotu Y',
  'Rotation Z': 'Prędkość obrotu Z',
  'Second blue': 'Drugi niebieski',
  'Second green': 'Drugi zielony',
  'Second red': 'Drugi czerwony',
  'Set on max': 'Zawsze max',
  'Shading': 'Cieniowanie',
  'Shapes': 'Kształty',
  'Sharpness': 'Ostrość',
  'Shell': 'Powłoka',
  'Show the light': 'Pokaż światło',
  'Sky': 'Niebo',
  'Slices': 'Warstwy',
  'Smallest size': 'Najmniejszy rozmiar',
  'Smallest sprite': 'Najmniejszy sprite',
  'Soft ring': 'Miękki pierścień',
  'Softness': 'Miękkość',
  'Sort from the back': 'Sortowanie od tyłu',
  'Sphere turns': 'Kula się obraca',
  'Spiral': 'Spirala',
  'Spread': 'Rozrzut',
  'Stagger': 'Rozłożenie w czasie',
  'Star': 'Gwiazda',
  'Start again': 'Od nowa',
  'Surface': 'Powierzchnia',
  'Swarm': 'Rój',
  'Take back': 'Cofnij ruch',
  'Text': 'Tekst',
  'The computer against you (O)': 'Komputer przeciw tobie (O)',
  'Tour of 2-opt': 'Trasa 2-opt',
  'Tour of the network': 'Trasa sieci',
  'Trail length': 'Długość smugi',
  'Trails': 'Smugi',
  'Turquoise (original)': 'Turkusowe (oryginał)',
  'Two colors': 'Dwa kolory',
  'Two players': 'Dwóch graczy',
  'Vortex': 'Wir',
  'White': 'Białe',
  'Winner and neighbours': 'Zwycięzca i sąsiedzi',
  'You (X) against the computer': 'Ty (X) przeciw komputerowi',
};
