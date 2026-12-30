(() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // 1. Multilingual "I love you" dataset
  // ---------------------------------------------------------------------------
  const PHRASES = [
    { text: "Я тебя люблю", lang: "Русский", serif: true },
    { text: "I love you", lang: "English", serif: true },
    { text: "Je t'aime", lang: "Français", serif: true },
    { text: "Ti amo", lang: "Italiano", serif: true },
    { text: "Te amo", lang: "Español", serif: true },
    { text: "Ich liebe dich", lang: "Deutsch", serif: true },
    { text: "Eu te amo", lang: "Português", serif: true },
    { text: "愛してる", lang: "日本語", serif: false },
    { text: "사랑해", lang: "한국어", serif: false },
    { text: "我爱你", lang: "中文", serif: false },
    { text: "أحبك", lang: "العربية", serif: false },
    { text: "دوستت دارم", lang: "فارسی", serif: false },
    { text: "Σ' αγαπώ", lang: "Ελληνικά", serif: true },
    { text: "Seni seviyorum", lang: "Türkçe", serif: true },
    { text: "Kocham cię", lang: "Polski", serif: true },
    { text: "Ik hou van jou", lang: "Nederlands", serif: true },
    { text: "Jag älskar dig", lang: "Svenska", serif: true },
    { text: "Jeg elsker deg", lang: "Norsk", serif: true },
    { text: "Jeg elsker dig", lang: "Dansk", serif: true },
    { text: "Minä rakastan sinua", lang: "Suomi", serif: true },
    { text: "Miluji tě", lang: "Čeština", serif: true },
    { text: "Ľúbim ťa", lang: "Slovenčina", serif: true },
    { text: "Szeretlek", lang: "Magyar", serif: true },
    { text: "Te iubesc", lang: "Română", serif: true },
    { text: "Я тебе кохаю", lang: "Українська", serif: true },
    { text: "Я цябе кахаю", lang: "Беларуская", serif: true },
    { text: "Обичам те", lang: "Български", serif: true },
    { text: "Волим те", lang: "Srpski", serif: true },
    { text: "Volim te", lang: "Hrvatski", serif: true },
    { text: "Ljubim te", lang: "Slovenščina", serif: true },
    { text: "Aš tave myliu", lang: "Lietuvių", serif: true },
    { text: "Es tevi mīlu", lang: "Latviešu", serif: true },
    { text: "Ma armastan sind", lang: "Eesti", serif: true },
    { text: "Səni sevirəm", lang: "Azərbaycanca", serif: true },
    { text: "Ես քեզ սիրում եմ", lang: "Հայերեն", serif: false },
    { text: "მიყვარხარ", lang: "ქართული", serif: false },
    { text: "Мен сені жақсы көремін", lang: "Қазақша", serif: true },
    { text: "Men seni sevaman", lang: "Oʻzbekcha", serif: true },
    { text: "Nakupenda", lang: "Kiswahili", serif: true },
    { text: "ฉันรักคุณ", lang: "ไทย", serif: false },
    { text: "Anh yêu em", lang: "Tiếng Việt", serif: true },
    { text: "Aku cinta kamu", lang: "Bahasa Indonesia", serif: true },
    { text: "Saya cinta padamu", lang: "Bahasa Melayu", serif: true },
    { text: "Mahal kita", lang: "Tagalog", serif: true },
    { text: "אני אוהב אותך", lang: "עברית", serif: false },
    { text: "मैं तुमसे प्यार करता हूँ", lang: "हिन्दी", serif: false },
    { text: "আমি তোমায় ভালোবাসি", lang: "বাংলা", serif: false },
    { text: "நான் உன்னை காதலிக்கிறேன்", lang: "தமிழ்", serif: false },
    { text: "நேను నిన్ను ప్రేమిస్తున్నాను", lang: "తెలుగు", serif: false },
    { text: "मैं تم سے پیار کرتا ہوں", lang: "اردو", serif: false },
    { text: "Ég elska þig", lang: "Íslenska", serif: true },
    { text: "Grá agam duit", lang: "Gaeilge", serif: true },
    { text: "Rwy'n dy garu di", lang: "Cymraeg", serif: true },
    { text: "T'estimo", lang: "Català", serif: true },
    { text: "Maite zaitut", lang: "Euskara", serif: true },
    { text: "Quérote", lang: "Galego", serif: true },
    { text: "Të dua", lang: "Shqip", serif: true },
    { text: "Inħobbok", lang: "Malti", serif: true },
    { text: "Mi amas vin", lang: "Esperanto", serif: true },
    { text: "Aloha wau iā ʻoe", lang: "Hawaiʻi", serif: true },
    { text: "Aroha ahau ki a koe", lang: "Māori", serif: true },
    { text: "Ek het jou lief", lang: "Afrikaans", serif: true },
    { text: "Ngiyakuthanda", lang: "isiZulu", serif: true },
    { text: "Mo nífẹ̀ẹ́ rẹ", lang: "Yorùbá", serif: true },
    { text: "Би чамд хайртай", lang: "Монгол", serif: true },
  ];

  // Fix Telugu string cleanly
  PHRASES[48].text = "నేను నిన్ను ప్రేమిస్తున్నాను";
  PHRASES[49].text = "میں تم سے پیار کرتا ہوں";

  // ---------------------------------------------------------------------------
  // 2. Scene, Camera, Renderer
  // ---------------------------------------------------------------------------
  const canvas = document.getElementById("scene");
  const captionEl = document.getElementById("caption");
  const captionPhraseEl = document.getElementById("caption-phrase");
  const captionLangEl = document.getElementById("caption-lang");

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  const DEFAULT_CAM_Z = 5.4;
  camera.position.set(0, 0.08, DEFAULT_CAM_Z);

  // Heart group so we can rotate & pulse the entire cloud cleanly
  const heartGroup = new THREE.Group();
  heartGroup.position.y = 0.12;
  scene.add(heartGroup);

  // ---------------------------------------------------------------------------
  // 3. Build Texture Atlas of all phrases (1 draw call for all 1,200+ words!)
  // ---------------------------------------------------------------------------
  function buildPhraseAtlas(phrases) {
    const cellW = 512;
    const cellH = 96;
    const cols = 8;
    const rows = Math.ceil(phrases.length / cols);

    const atlasCanvas = document.createElement("canvas");
    atlasCanvas.width = cols * cellW;
    atlasCanvas.height = rows * cellH;
    const ctx = atlasCanvas.getContext("2d");

    ctx.clearRect(0, 0, atlasCanvas.width, atlasCanvas.height);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const metadata = phrases.map((item, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const cx = col * cellW + cellW / 2;
      const cy = row * cellH + cellH / 2;

      const fontFamily = item.serif
        ? 'italic 500 44px "Cormorant Garamond", Georgia, serif'
        : '400 38px "Inter", "Noto Sans", sans-serif';
      ctx.font = fontFamily;

      // Shrink font if phrase is unusually wide
      let fontSize = item.serif ? 44 : 38;
      let measured = ctx.measureText(item.text).width;
      while (measured > cellW - 44 && fontSize > 20) {
        fontSize -= 2;
        ctx.font = item.serif
          ? `italic 500 ${fontSize}px "Cormorant Garamond", Georgia, serif`
          : `400 ${fontSize}px "Inter", "Noto Sans", sans-serif`;
        measured = ctx.measureText(item.text).width;
      }

      // Soft outer glow baked into white alpha texture
      ctx.save();
      ctx.shadowColor = "rgba(255, 255, 255, 0.75)";
      ctx.shadowBlur = 10;
      ctx.fillStyle = "#ffffff";
      ctx.fillText(item.text, cx, cy);
      ctx.restore();

      // Crisp core pass
      ctx.fillStyle = "#ffffff";
      ctx.fillText(item.text, cx, cy);

      const u = col / cols;
      // Flip V for WebGL canvas texture coordinates
      const v = 1 - (row + 1) / rows;
      const uw = 1 / cols;
      const vh = 1 / rows;
      const aspect = Math.max(1.8, (measured + 28) / cellH);

      return {
        ...item,
        uvRect: new THREE.Vector4(u, v, uw, vh),
        aspect,
      };
    });

    const texture = new THREE.CanvasTexture(atlasCanvas);
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = true;
    texture.needsUpdate = true;

    return { texture, metadata };
  }

  // ---------------------------------------------------------------------------
  // 4. 3D Volumetric Heart Sampling
  //    Implicit surface: (x^2 + 9/4 y^2 + z^2 - 1)^3 - x^2 z^3 - 9/80 y^2 z^3 <= 0
  //    Here X = left/right, Z = vertical, Y = depth. We map Z -> Y (up) and Y -> Z (depth).
  // ---------------------------------------------------------------------------
  function heartImplicit(x, y, z) {
    const a = x * x + 2.25 * y * y + z * z - 1.0;
    return a * a * a - x * x * z * z * z - 0.1125 * y * y * z * z * z;
  }

  function sampleHeartPoints(count) {
    const points = [];
    let attempts = 0;
    const maxAttempts = count * 100;

    while (points.length < count && attempts < maxAttempts) {
      attempts++;
      const x = (Math.random() * 2 - 1) * 1.25;
      const y = (Math.random() * 2 - 1) * 0.85; // depth
      const z = Math.random() * 2.4 - 1.1; // vertical

      const val = heartImplicit(x, y, z);
      if (val <= 0) {
        // Bias toward outer shell (~68% shell, ~32% interior) for a crisp 3D silhouette
        const isShell = val > -0.16;
        if (isShell || Math.random() < 0.34) {
          // Scale to world units
          points.push({
            target: new THREE.Vector3(x * 1.52, z * 1.48 - 0.08, y * 1.52),
            depthFactor: THREE.MathUtils.clamp((y + 0.75) / 1.5, 0, 1),
            isShell,
          });
        }
      }
    }
    return points;
  }

  // ---------------------------------------------------------------------------
  // 5. Instanced Billboarded Text Cloud
  // ---------------------------------------------------------------------------
  const INSTANCE_COUNT = 3000;
  let atlasData = null;
  let instancedMesh = null;
  let instances = [];

  // Rich, vibrant multi-shade palette: deep ruby, scarlet, crimson, coral, magenta, hot-pink, rose-gold & blush
  const PALETTE = [
    new THREE.Color("#8a0624"),
    new THREE.Color("#b30c34"),
    new THREE.Color("#d91438"),
    new THREE.Color("#f01e4a"),
    new THREE.Color("#ff3355"),
    new THREE.Color("#ff4d6d"),
    new THREE.Color("#e8287c"),
    new THREE.Color("#ff3b8d"),
    new THREE.Color("#ff6b81"),
    new THREE.Color("#ff758f"),
    new THREE.Color("#ff8fa3"),
    new THREE.Color("#ffa6c1"),
    new THREE.Color("#ffc2d1"),
    new THREE.Color("#ffe0e9"),
  ];

  function createHeartCloud() {
    atlasData = buildPhraseAtlas(PHRASES);
    const sampled = sampleHeartPoints(INSTANCE_COUNT);
    const count = sampled.length;

    const baseGeo = new THREE.PlaneGeometry(1, 1);

    const aTarget = new Float32Array(count * 3);
    const aStart = new Float32Array(count * 3);
    const aUvRect = new Float32Array(count * 4);
    const aColor = new Float32Array(count * 3);
    const aSize = new Float32Array(count * 2);
    const aOpacity = new Float32Array(count);
    const aHighlight = new Float32Array(count);
    const aPhase = new Float32Array(count);

    instances = [];

    for (let i = 0; i < count; i++) {
      const p = sampled[i];
      const phraseIdx = i % atlasData.metadata.length;
      const meta = atlasData.metadata[phraseIdx];

      // Dispersed horizontal streak start position for the scatter-to-assemble intro
      const spreadAngle = Math.random() * Math.PI * 2;
      const spreadRadius = 3.2 + Math.random() * 5.2;
      const startPos = new THREE.Vector3(
        Math.cos(spreadAngle) * spreadRadius * 1.45,
        (Math.random() - 0.5) * 4.5,
        Math.sin(spreadAngle) * spreadRadius * 0.9 + (Math.random() - 0.5) * 3.0
      );

      aTarget[i * 3] = p.target.x;
      aTarget[i * 3 + 1] = p.target.y;
      aTarget[i * 3 + 2] = p.target.z;

      aStart[i * 3] = startPos.x;
      aStart[i * 3 + 1] = startPos.y;
      aStart[i * 3 + 2] = startPos.z;

      aUvRect[i * 4] = meta.uvRect.x;
      aUvRect[i * 4 + 1] = meta.uvRect.y;
      aUvRect[i * 4 + 2] = meta.uvRect.z;
      aUvRect[i * 4 + 3] = meta.uvRect.w;

      // Richly varied color shades across the heart with subtle depth weighting
      const baseColor =
        PALETTE[
          Math.min(
            PALETTE.length - 1,
            Math.floor((p.depthFactor * 0.35 + Math.random() * 0.72) * PALETTE.length)
          )
        ].clone();
      baseColor.offsetHSL(
        (Math.random() - 0.5) * 0.04,
        (Math.random() - 0.5) * 0.1,
        (Math.random() - 0.5) * 0.08
      );
      aColor[i * 3] = baseColor.r;
      aColor[i * 3 + 1] = baseColor.g;
      aColor[i * 3 + 2] = baseColor.b;

      const baseH = 0.075 + Math.random() * 0.058;
      const baseW = baseH * meta.aspect;
      aSize[i * 2] = baseW;
      aSize[i * 2 + 1] = baseH;

      aOpacity[i] = 0.42 + p.depthFactor * 0.44 + (p.isShell ? 0.14 : 0);
      aHighlight[i] = 0.0;
      aPhase[i] = Math.random() * Math.PI * 2;

      instances.push({
        index: i,
        phrase: meta,
        target: p.target,
        start: startPos,
        width: baseW,
        height: baseH,
        highlight: 0,
      });
    }

    baseGeo.setAttribute("aTarget", new THREE.InstancedBufferAttribute(aTarget, 3));
    baseGeo.setAttribute("aStart", new THREE.InstancedBufferAttribute(aStart, 3));
    baseGeo.setAttribute("aUvRect", new THREE.InstancedBufferAttribute(aUvRect, 4));
    baseGeo.setAttribute("aColor", new THREE.InstancedBufferAttribute(aColor, 3));
    baseGeo.setAttribute("aSize", new THREE.InstancedBufferAttribute(aSize, 2));
    baseGeo.setAttribute("aOpacity", new THREE.InstancedBufferAttribute(aOpacity, 1));
    const highlightAttr = new THREE.InstancedBufferAttribute(aHighlight, 1);
    highlightAttr.setUsage(THREE.DynamicDrawUsage);
    baseGeo.setAttribute("aHighlight", highlightAttr);
    baseGeo.setAttribute("aPhase", new THREE.InstancedBufferAttribute(aPhase, 1));

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: atlasData.texture },
        uAssemble: { value: 0.0 },
        uTime: { value: 0.0 },
        uBeat: { value: 1.0 },
      },
      vertexShader: `
        attribute vec3 aTarget;
        attribute vec3 aStart;
        attribute vec4 aUvRect;
        attribute vec3 aColor;
        attribute vec2 aSize;
        attribute float aOpacity;
        attribute float aHighlight;
        attribute float aPhase;

        uniform float uAssemble;
        uniform float uTime;
        uniform float uBeat;

        varying vec2 vUv;
        varying vec3 vColor;
        varying float vOpacity;
        varying float vHighlight;

        void main() {
          // Staggered smooth assembly curve
          float delay = fract(aPhase * 0.37) * 0.25;
          float t = clamp((uAssemble - delay) / (1.0 - delay), 0.0, 1.0);
          float ease = 1.0 - pow(1.0 - t, 3.0);

          vec3 pos = mix(aStart, aTarget * uBeat, ease);

          // Subtle organic floating drift
          pos.y += sin(uTime * 0.9 + aPhase) * 0.008 * ease;
          pos.x += cos(uTime * 0.7 + aPhase * 1.3) * 0.006 * ease;

          vec4 mvCenter = modelViewMatrix * vec4(pos, 1.0);

          // Billboarded quad in view space (always horizontal & readable)
          float scaleBoost = 1.0 + aHighlight * 0.26;
          mvCenter.xy += position.xy * aSize * scaleBoost;

          // Depth-based brightness cue in camera space
          float depthCue = clamp(smoothstep(-7.5, -2.8, mvCenter.z), 0.28, 1.0);

          vUv = vec2(
            aUvRect.x + uv.x * aUvRect.z,
            aUvRect.y + uv.y * aUvRect.w
          );
          vColor = mix(aColor, vec3(1.0, 0.96, 0.98), aHighlight * 0.92);
          vOpacity = mix(aOpacity * depthCue, 1.0, aHighlight);
          vHighlight = aHighlight;

          gl_Position = projectionMatrix * mvCenter;
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;

        varying vec2 vUv;
        varying vec3 vColor;
        varying float vOpacity;
        varying float vHighlight;

        void main() {
          vec4 tex = texture2D(uMap, vUv);
          float alpha = tex.a * vOpacity;
          if (alpha < 0.02) discard;

          vec3 col = vColor * (1.0 + vHighlight * 0.55);
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    instancedMesh = new THREE.InstancedMesh(baseGeo, material, count);
    instancedMesh.frustumCulled = false;
    heartGroup.add(instancedMesh);
  }

  // ---------------------------------------------------------------------------
  // 6. Floating Ambient Sparkle Dust Particles
  // ---------------------------------------------------------------------------
  function createParticles() {
    const pCount = 220;
    const positions = new Float32Array(pCount * 3);
    const sizes = new Float32Array(pCount);
    const phases = new Float32Array(pCount);

    for (let i = 0; i < pCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 9.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6.0;
      sizes[i] = 1.5 + Math.random() * 3.2;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() },
      },
      vertexShader: `
        attribute float aSize;
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vAlpha;

        void main() {
          vec3 p = position;
          p.y += sin(uTime * 0.35 + aPhase) * 0.18;
          p.x += cos(uTime * 0.25 + aPhase * 1.4) * 0.14;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = aSize * uPixelRatio * (5.0 / -mv.z);
          vAlpha = 0.22 + 0.35 * (0.5 + 0.5 * sin(uTime * 1.1 + aPhase));
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float glow = smoothstep(0.5, 0.0, d);
          gl_FragColor = vec4(1.0, 0.72, 0.82, glow * glow * vAlpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);
    return mat;
  }

  // ---------------------------------------------------------------------------
  // 7. Interaction: Hover Highlight + Drag Orbit + Zoom + Idle Showcase
  // ---------------------------------------------------------------------------
  const pointerNDC = new THREE.Vector2(-999, -999);
  let isPointerInside = false;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let targetRotY = 0;
  let targetRotX = 0;
  let targetCamZ = DEFAULT_CAM_Z;

  let hoveredIndex = -1;
  let activeIndex = -1;
  let autoCycleIndex = 0;
  let lastAutoSwitch = 0;
  let lastUserInteraction = 0;

  const tempWorld = new THREE.Vector3();
  const tempNDC = new THREE.Vector3();

  function updateCaption(phraseObj) {
    if (!phraseObj) {
      captionEl.classList.remove("visible");
      return;
    }
    if (captionPhraseEl.textContent !== phraseObj.text) {
      captionEl.classList.remove("visible");
      // Brief fade-swap
      requestAnimationFrame(() => {
        captionPhraseEl.textContent = phraseObj.text;
        captionPhraseEl.style.fontStyle = phraseObj.serif ? "italic" : "normal";
        captionLangEl.textContent = phraseObj.lang;
        captionEl.classList.add("visible");
      });
    } else if (!captionEl.classList.contains("visible")) {
      captionEl.classList.add("visible");
    }
  }

  function findHoveredPhrase() {
    if (!isPointerInside || isDragging || !instancedMesh || assembleProgress < 0.85) {
      return -1;
    }

    const aspect = window.innerWidth / window.innerHeight;
    const halfFovRad = THREE.MathUtils.degToRad(camera.fov * 0.5);
    const tanHalfFov = Math.tan(halfFovRad);

    let bestIndex = -1;
    let bestZ = -Infinity; // closest to camera in view space (larger z = closer, since z is negative)

    heartGroup.updateMatrixWorld();

    for (let i = 0; i < instances.length; i++) {
      const inst = instances[i];
      tempWorld.copy(inst.target).multiplyScalar(currentBeat);
      tempWorld.applyMatrix4(heartGroup.matrixWorld);

      // View-space position
      tempNDC.copy(tempWorld).applyMatrix4(camera.matrixWorldInverse);
      const viewZ = tempNDC.z;
      if (viewZ >= -0.4) continue; // behind camera

      // Approximate half-extents in NDC
      const dist = -viewZ;
      const ndcHalfH = (inst.height * 0.65) / (dist * tanHalfFov);
      const ndcHalfW = (inst.width * 0.52) / (dist * tanHalfFov * aspect);

      tempNDC.copy(tempWorld).project(camera);

      const dx = Math.abs(pointerNDC.x - tempNDC.x);
      const dy = Math.abs(pointerNDC.y - tempNDC.y);

      if (dx <= Math.max(ndcHalfW, 0.032) && dy <= Math.max(ndcHalfH, 0.025)) {
        if (viewZ > bestZ) {
          bestZ = viewZ;
          bestIndex = i;
        }
      }
    }

    return bestIndex;
  }

  canvas.addEventListener("pointermove", (e) => {
    isPointerInside = true;
    pointerNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointerNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
    lastUserInteraction = performance.now();

    if (isDragging) {
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      targetRotY += dx * 0.0065;
      targetRotX = THREE.MathUtils.clamp(targetRotX + dy * 0.0045, -0.75, 0.75);
    }
  });

  canvas.addEventListener("pointerdown", (e) => {
    isDragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    canvas.classList.add("is-dragging");
    lastUserInteraction = performance.now();
  });

  window.addEventListener("pointerup", () => {
    isDragging = false;
    canvas.classList.remove("is-dragging");
  });

  canvas.addEventListener("pointerleave", () => {
    isPointerInside = false;
    hoveredIndex = -1;
    canvas.classList.remove("is-hovering");
  });

  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      targetCamZ = THREE.MathUtils.clamp(targetCamZ + e.deltaY * 0.003, 2.2, 8.0);
      lastUserInteraction = performance.now();
    },
    { passive: false }
  );

  // ---------------------------------------------------------------------------
  // 8. Resize Handling
  // ---------------------------------------------------------------------------
  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    if (particleMat) {
      particleMat.uniforms.uPixelRatio.value = renderer.getPixelRatio();
    }
  });

  // ---------------------------------------------------------------------------
  // 9. Animation Loop
  // ---------------------------------------------------------------------------
  let particleMat = null;
  let assembleProgress = 0;
  let currentBeat = 1.0;
  let startTime = performance.now();

  async function init() {
    // Wait briefly for Google Fonts so canvas atlas renders with Cormorant Garamond
    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 1400)),
        ]);
      } catch (_) {
        // Fallback fonts still work cleanly
      }
    }

    createHeartCloud();
    particleMat = createParticles();
    startTime = performance.now();
    lastAutoSwitch = startTime;
    animate();
  }

  function animate() {
    requestAnimationFrame(animate);

    const now = performance.now();
    const elapsed = (now - startTime) * 0.001;

    // Scatter-to-assemble over first ~2.6 seconds
    assembleProgress = Math.min(1.0, elapsed / 2.6);

    // Subtle organic heartbeat pulse
    const beatWave = Math.sin(elapsed * 2.1) * 0.5 + 0.5;
    currentBeat = 1.0 + Math.pow(beatWave, 4.0) * 0.022;

    if (instancedMesh) {
      const mat = instancedMesh.material;
      mat.uniforms.uAssemble.value = assembleProgress;
      mat.uniforms.uTime.value = elapsed;
      mat.uniforms.uBeat.value = currentBeat;
    }

    if (particleMat) {
      particleMat.uniforms.uTime.value = elapsed;
    }

    // Smooth continuous rotation when not dragging
    if (!isDragging) {
      targetRotY += 0.0032;
    }
    heartGroup.rotation.y += (targetRotY - heartGroup.rotation.y) * 0.08;
    heartGroup.rotation.x += (targetRotX - heartGroup.rotation.x) * 0.08;
    camera.position.z += (targetCamZ - camera.position.z) * 0.08;

    // Hover detection
    hoveredIndex = findHoveredPhrase();
    canvas.classList.toggle("is-hovering", hoveredIndex !== -1);

    // If user is hovering a phrase, highlight it; otherwise gently cycle featured phrases
    if (hoveredIndex !== -1) {
      activeIndex = hoveredIndex;
      updateCaption(instances[activeIndex].phrase);
    } else if (assembleProgress >= 0.85) {
      const idleFor = now - lastUserInteraction;
      if (now - lastAutoSwitch > 3200 || activeIndex === -1) {
        lastAutoSwitch = now;
        // Pick a front-facing phrase so the highlight is clearly visible
        let chosen = (autoCycleIndex * 17) % instances.length;
        for (let tries = 0; tries < 25; tries++) {
          const candidate = (autoCycleIndex * 17 + tries * 31) % instances.length;
          tempWorld.copy(instances[candidate].target).applyMatrix4(heartGroup.matrixWorld);
          if (tempWorld.z > 0.35) {
            chosen = candidate;
            break;
          }
        }
        autoCycleIndex++;
        activeIndex = chosen;
        if (idleFor > 600 || !captionEl.classList.contains("visible")) {
          updateCaption(instances[activeIndex].phrase);
        }
      }
    }

    // Smoothly animate per-instance highlight attribute
    if (instancedMesh) {
      const attr = instancedMesh.geometry.getAttribute("aHighlight");
      const arr = attr.array;
      let dirty = false;

      for (let i = 0; i < instances.length; i++) {
        const goal = i === activeIndex ? 1.0 : 0.0;
        const curr = arr[i];
        const next = curr + (goal - curr) * 0.14;
        if (Math.abs(next - curr) > 0.001) {
          arr[i] = next < 0.002 ? 0 : next > 0.998 ? 1 : next;
          dirty = true;
        }
      }

      if (dirty) {
        attr.needsUpdate = true;
      }
    }

    renderer.render(scene, camera);
  }

  init();
})();
