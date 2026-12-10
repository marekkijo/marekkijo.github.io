// The demos on this page and what each one says about itself.
const DEMO_GROUPS = [
  {
    id: 'msc',
    title: 'GPU effects from my master\'s thesis (2009)',
    intro: 'Demos from my thesis on programming the GPU for advanced visual effects, University of Lodz. ' +
      'The originals were C++, OpenGL, GLUT and nVidia Cg; here they run on WebGL 2 with the shaders ported to GLSL. ' +
      'Left mouse button rotates, right button or wheel zooms.',
    source: 'https://github.com/marekkijo/sandbox/tree/main/msc',
    demos: [
      ['msc_reflection', 'Reflection', 'A mirror torus inside a cube map.', ''],
      ['msc_refraction', 'Refraction', 'A glass torus bending the environment behind it.', 'L / P: index of refraction ratio'],
      ['msc_fresnel', 'Fresnel effect', 'Reflection and refraction mixed by the viewing angle.', 'L / P: eta, N / M: Fresnel factor'],
      ['msc_dispersion', 'Chromatic dispersion', 'The Fresnel effect with a separate refraction index for each colour channel.', 'J / I, K / O, L / P: eta for red, green, blue; N / M: Fresnel factor'],
      ['msc_lighting', 'Blinn-Phong lighting', 'A coarse sphere lit per vertex or per fragment.', 'V: per vertex / per fragment, W: wireframe, N / M: shininess; right mouse button moves the light'],
      ['msc_dynamic_texture', 'Dynamic texture', 'A wire cube rendered every frame into a 64 x 64 texture on another cube.', 'F: nearest / smooth filtering; right mouse button turns the inner cube'],
      ['msc_depth_of_field', 'Depth of field', 'A separable blur whose width follows the distance from the focal plane.', 'W / S / A / D: move, L / P: focal distance, K / O: focal range, J / I: blur power, U / H: blur passes, + / -: cube count'],
      ['msc_bump_mapping', 'Bump mapping', 'A brick wall as a displaced 512 x 512 grid, or as a flat quad with a normal map generated from that grid.', 'G: geometry / normal map, W: wireframe, N / M: shininess; right mouse button moves the light'],
      ['msc_vertex_animation', 'Vertex animation', '10,000 points morphing between a random cloud and three text images, animated in the vertex shader.', 'N / M: point size'],
    ],
  },
  {
    id: 'retro2006',
    title: 'OpenGL programs from 2006',
    intro: 'Small OpenGL 1.1 programs written in 2006 against glenv, my own Windows DLL with a panel of buttons and number fields. ' +
      'Both glenv and the old fixed-function OpenGL are recreated so the original code runs in the browser almost unchanged.',
    source: 'https://github.com/marekkijo/sandbox/tree/main/retro2006',
    demos: [
      ['retro_001_shapes', 'Shapes', 'A box, sphere, cylinder, a twisted shape and a function surface built from points.', 'Buttons on the left, sizes and density on the right'],
      ['retro_002_snow', 'Koch snow', 'Snow of Koch fractal flakes, each drifting its own way down.', ''],
      ['retro_003_solar_system', 'Solar system', 'The planets and their moons on inclined orbits, with orbit lines and motion blur.', ''],
      ['retro_004_light_shadow', 'Light and shading', 'A lit sphere, cone, box and cylinder with smooth or flat shading and motion blur.', ''],
      ['retro_005_snow_koch', 'Koch snow with fog', 'The snow with fog, lighting and motion blur, plus a Koch fractal editor.', ''],
      ['retro_005_anaglyph', 'Anaglyph snow', 'The same scene in red and green 3D for anaglyph glasses.', ''],
      ['retro_006_stl_viewer', 'STL viewer', 'A viewer for STL models, filled or as a wireframe.', 'Buttons on the left pick the model and how it is drawn'],
      ['retro_008_motion_blur', 'Motion blur', 'A spinning wireframe cube made of cubes, blurred through the accumulation buffer.', ''],
    ],
  },
  {
    id: 'games2010',
    title: 'Games (2010)',
    intro: 'A chess game written in 2010 with Qt 4 and OpenGL, with my own chess engine and animation library. ' +
      'The engine and the animations are the original code; the Qt window is replaced with SDL3 and WebGL 2.',
    source: 'https://github.com/marekkijo/sandbox/tree/main/real_chess',
    demos: [
      ['real_chess', 'RealChess', 'Chess against the computer, the computer against itself, or two players, with animated moves.', 'Mouse: pick a mode and a level, click a piece, then a highlighted square'],
    ],
  },
  {
    id: 'wolf',
    title: 'Raycaster and voxels (2023 to 2025)',
    intro: 'A raycaster in the style of early 1990s shooters, written from scratch in C++ on SDL3. ' +
      'It reads the Wolfenstein 3D file formats, here filled with walls, sprites and maps that a script of mine generates.',
    source: 'https://github.com/marekkijo/sandbox/tree/main/wolf',
    demos: [
      ['wolf_raycaster', 'Raycaster', 'A textured raycaster with distance and orientation shading and an overlay map.', 'Arrows / WASD: move, M: map, O: rotate map, T: textures, G / L: shading, N: no clipping, [ / ]: number of rays, - / =: pixel size'],
      ['wolf_sprite_voxelizer', 'Sprite voxelizer', '2D sprites turned into 3D voxel models.', 'Left mouse button rotates, wheel zooms, right button: next sprite'],
    ],
  },
];

function findDemo(id) {
  for (const group of DEMO_GROUPS) {
    for (const [name, title, text, keys] of group.demos) {
      if (name === id) return { group, name, title, text, keys };
    }
  }
  return null;
}
