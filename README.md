# Cloud Lab

A real-time volumetric cloud renderer for WebGL 2. Fly through a seeded formation, move the light across its rim, or take a section through the density field.

![Sunlight on an eroded cumulus rendered by Cloud Lab](preview.jpg)

**Eight cloud families × seven lighting rigs.** The form is independent of the light. Change from a silver backlight to moonlight without losing the seed, camera or phase of the wind.

## Use the renderer

Copy [engine](engine/) into a static site. Serve the directory over HTTP and keep the GLSL and noise volume next to the JavaScript modules. No build step or runtime package dependencies.

```html
<canvas id="sky" width="1280" height="720"></canvas>
<script type="module">
  import { createCloudRenderer, scene, frame } from './engine/index.mjs'

  const canvas = document.querySelector('#sky')
  const renderer = await createCloudRenderer(canvas)
  const sky = scene({ cloud: 'cumulus', lighting: 'gold', seed: 18 })
  const camera = frame(sky.cloud, canvas.width / canvas.height)

  function draw(ms) {
    renderer.draw(sky, camera, ms / 1000)
    requestAnimationFrame(draw)
  }
  requestAnimationFrame(draw)
</script>
```

The renderer owns the canvas context. You own time and the camera. Call `renderer.dispose()` when finished. To use it as a sky in another renderer, pass a separate canvas as a texture. The output includes tone mapping.

## Explore

* [Renderer reference](engine/README.md) covers units, parameters, integration, resource ownership and limitations.
* [Flight example](examples/index.html) shows one way to put the camera inside the cloud. From the repository root run `python3 -m http.server 8765 --bind 127.0.0.1` and open http://127.0.0.1:8765/examples/ .
* [Motion presets](examples/experiences.mjs) pair six formations and lights with camera paths and airflow.
* Run `node --test tests/*.test.mjs` for the deterministic geometry and camera tests.

## Inside a frame

| Stage | What happens |
| --- | --- |
| Scaffold | Seeded ellipsoids form a 112 × 80 × 112 distance field. |
| Erosion | Family-specific functions and tileable 3D noise shape a 160 × 112 × 160 volume. |
| Visibility | A 96 × 72 × 96 cache stores optical depth, upper and lower visibility, and illuminated mass. |
| Ray march | Local extinction, forward scattering and diffuse light are integrated along the view ray. |
| Finish | Air shafts, temporal accumulation, tone mapping, bloom and grain. |

Set `sky.pass = 2` and `sky.slice = 0.45` for a cutaway. Set `sky.pass = 4` and `sky.reveal = 0.5` to compare direct illumination with the final composite. Multiple scattering is approximated by successive orders and filtered light from neighbouring cells. Motion uses a time-varying coordinate field, with no fluid solver.

Cloud Lab is built by [Lovis Odin](https://github.com/lovisdotio).
