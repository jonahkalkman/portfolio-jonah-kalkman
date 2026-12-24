/**
 * WebGL reveal: the image appears as coarse blocks that keep splitting into
 * smaller ones, each at its own pace, until the full image is left.
 */

/** Blocks across the image at the start. */
const COLUMNS = 9;

const VERTEX = `#version 300 es
in vec2 position;
out vec2 uv;
void main() {
  uv = vec2(position.x, -position.y) * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D image;
uniform vec2 grid;       // blocks at the start
uniform vec2 cropOffset; // same crop as object-fit: cover
uniform vec2 cropSize;
uniform vec2 resolution;
uniform float progress;
in vec2 uv;
out vec4 color;

const float LEVELS = 5.0;
const float SPREAD = 0.45;

float random(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 block = floor(uv * grid);

  // Blocks pop in one by one during the first part.
  float visible = step(random(block + 7.0) * 0.25, progress);

  // Then each block refines at its own moment.
  float start = 0.15 + random(block) * SPREAD;
  float local = clamp((progress - start) / (1.0 - 0.15 - SPREAD), 0.0, 1.0);
  float level = floor(local * LEVELS);

  vec2 texels = vec2(textureSize(image, 0)) * cropSize;
  vec2 cells = grid * exp2(level);
  bool sharp = level >= LEVELS;
  vec2 point = sharp ? uv : (floor(uv * cells) + 0.5) / cells;
  // Average colour of the area this block or pixel covers.
  vec2 covered = texels / (sharp ? resolution : cells);
  float lod = max(0.0, log2(max(covered.x, covered.y)));

  vec3 rgb = textureLod(image, cropOffset + point * cropSize, lod).rgb;
  color = vec4(rgb * visible, visible);
}`;

/** The part of the image that is visible with its CSS object-fit: cover. */
function getCrop(img: HTMLImageElement) {
  const imageRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = img.clientWidth / img.clientHeight;
  const [x = 50, y = 50] = getComputedStyle(img)
    .objectPosition.split(" ")
    .map(parseFloat);
  const width = Math.min(1, boxRatio / imageRatio);
  const height = Math.min(1, imageRatio / boxRatio);

  return {
    offset: [((1 - width) * x) / 100, ((1 - height) * y) / 100] as const,
    size: [width, height] as const,
  };
}

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/**
 * Plays the reveal of a loaded image on a canvas that covers it. Returns null
 * when WebGL isn't available, so the caller can show the image itself.
 */
export function playRasterReveal(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  duration: number,
) {
  if (!img.naturalWidth || !img.clientWidth) return null;
  const gl = canvas.getContext("webgl2");
  const program = gl && createProgram(gl);
  if (!gl || !program) return null;

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(img.clientWidth * pixelRatio);
  canvas.height = Math.round(img.clientHeight * pixelRatio);
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.useProgram(program);

  // One triangle that covers the whole canvas.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(
    gl.TEXTURE_2D,
    gl.TEXTURE_MIN_FILTER,
    gl.LINEAR_MIPMAP_LINEAR,
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const crop = getCrop(img);
  const rows = Math.round((COLUMNS * img.clientHeight) / img.clientWidth);
  gl.uniform2f(uniform("grid"), COLUMNS, rows);
  gl.uniform2f(uniform("cropOffset"), ...crop.offset);
  gl.uniform2f(uniform("cropSize"), ...crop.size);
  gl.uniform2f(uniform("resolution"), canvas.width, canvas.height);
  const progressUniform = uniform("progress");

  let frame = 0;
  const finished = new Promise<void>((resolve) => {
    let startTime: number | undefined;
    const draw = (now: number) => {
      startTime ??= now;
      const progress = Math.min(1, (now - startTime) / duration);
      gl.uniform1f(progressUniform, progress);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (progress < 1) frame = requestAnimationFrame(draw);
      else resolve();
    };
    frame = requestAnimationFrame(draw);
  });

  return { finished, cancel: () => cancelAnimationFrame(frame) };
}
