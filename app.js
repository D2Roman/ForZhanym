(() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // 1. Multilingual "I love you" dataset + personal phrase for Ксюша
  // ---------------------------------------------------------------------------
  const SPECIAL_PHRASE = {
    text: "Ксюша, я тебя люблю!",
    prefix: "от ",
    lang: "@D2Roman",
    link: "https://t.me/D2Roman",
    serif: true,
    special: true,
  };

  const PHRASES = [
    SPECIAL_PHRASE,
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
    { text: "నేను నిన్ను ప్రేమిస్తున్నాను", lang: "తెలుగు", serif: false },
    { text: "میں تم سے پیار کرتا ہوں", lang: "اردو", serif: false },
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

  // ---------------------------------------------------------------------------
  // 2. Scene, Camera, Renderer + Responsive Mobile Sizing
  // ---------------------------------------------------------------------------
  const canvas = document.getElementById("scene");
  const captionEl = document.getElementById("caption");
  const captionPhraseEl = document.getElementById("caption-phrase");
  const captionLangEl = document.getElementById("caption-lang");
  const secretCenterEl = document.getElementById("secret-center");
  const hintOverlayEl = document.getElementById("hint-overlay");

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

  function getDefaultCamZ() {
    const aspect = window.innerWidth / window.innerHeight;
    if (aspect < 1.0) {
      const halfFovRad = THREE.MathUtils.degToRad(camera.fov * 0.5);
      const neededZ = 2.25 / (aspect * Math.tan(halfFovRad));
      return THREE.MathUtils.clamp(neededZ, 5.6, 10.5);
    }
    return 5.4;
  }

  let defaultCamZ = getDefaultCamZ();
  let targetCamZ = defaultCamZ;
  let savedCamZ = defaultCamZ;
  camera.position.set(0, 0.08, defaultCamZ);

  const heartGroup = new THREE.Group();
  heartGroup.position.y = window.innerWidth < 600 ? 0.28 : 0.14;
  scene.add(heartGroup);

  // ---------------------------------------------------------------------------
  // 3. Build Texture Atlas of all phrases (1 draw call for all 3,000 instances!)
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

      let fontSize = item.serif ? 44 : 38;
      const makeFont = (sz) =>
        item.serif
          ? `italic 500 ${sz}px "Cormorant Garamond", Georgia, serif`
          : `400 ${sz}px "Inter", "Noto Sans", sans-serif`;

      ctx.font = makeFont(fontSize);
      let measured = ctx.measureText(item.text).width;
      while (measured > cellW - 44 && fontSize > 20) {
        fontSize -= 2;
        ctx.font = makeFont(fontSize);
        measured = ctx.measureText(item.text).width;
      }

      ctx.save();
      ctx.shadowColor = "rgba(255, 255, 255, 0.78)";
      ctx.shadowBlur = 10;
      ctx.fillStyle = "#ffffff";
      ctx.fillText(item.text, cx, cy);
      ctx.restore();

      ctx.fillStyle = "#ffffff";
      ctx.fillText(item.text, cx, cy);

      const u = col / cols;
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
      const y = (Math.random() * 2 - 1) * 0.85;
      const z = Math.random() * 2.4 - 1.1;

      const val = heartImplicit(x, y, z);
      if (val <= 0) {
        const isShell = val > -0.16;
        if (isShell || Math.random() < 0.34) {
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
  let specialIndices = [];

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
    specialIndices = [];

    for (let i = 0; i < count; i++) {
      const p = sampled[i];
      let phraseIdx;
      if (p.isShell && i % 160 === 0) {
        phraseIdx = 0;
      } else {
        phraseIdx = 1 + (i % (atlasData.metadata.length - 1));
      }

      const meta = atlasData.metadata[phraseIdx];
      if (meta.special) {
        specialIndices.push(i);
      }

      // Outer dispersed ring so when scattered (uAssemble -> 0), words frame the center edges
      const spreadAngle = Math.random() * Math.PI * 2;
      const spreadRadius = 3.4 + Math.random() * 5.0;
      const startPos = new THREE.Vector3(
        Math.cos(spreadAngle) * spreadRadius * 1.35,
        Math.sin(spreadAngle) * spreadRadius * 0.95 + (Math.random() - 0.5) * 1.6,
        (Math.random() - 0.5) * 3.5 - 0.8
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

      let baseColor;
      if (meta.special) {
        baseColor = new THREE.Color("#ffe599");
      } else {
        baseColor = PALETTE[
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
      }

      aColor[i * 3] = baseColor.r;
      aColor[i * 3 + 1] = baseColor.g;
      aColor[i * 3 + 2] = baseColor.b;

      const baseH = meta.special ? 0.11 : 0.075 + Math.random() * 0.058;
      const baseW = baseH * meta.aspect;
      aSize[i * 2] = baseW;
      aSize[i * 2 + 1] = baseH;

      aOpacity[i] = meta.special
        ? 0.92
        : 0.42 + p.depthFactor * 0.44 + (p.isShell ? 0.14 : 0);
      aHighlight[i] = 0.0;
      aPhase[i] = Math.random() * Math.PI * 2;

      instances.push({
        index: i,
        phrase: meta,
        target: p.target,
        start: startPos,
        width: baseW,
        height: baseH,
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
          float delay = fract(aPhase * 0.37) * 0.22;
          float t = clamp((uAssemble - delay) / (1.0 - delay), 0.0, 1.0);
          float ease = t * t * (3.0 - 2.0 * t);

          vec3 pos = mix(aStart, aTarget * uBeat, ease);
          pos.y += sin(uTime * 0.9 + aPhase) * 0.012;
          pos.x += cos(uTime * 0.7 + aPhase * 1.3) * 0.008;

          vec4 mvCenter = modelViewMatrix * vec4(pos, 1.0);

          float scaleBoost = 1.0 + aHighlight * 0.26;
          mvCenter.xy += position.xy * aSize * scaleBoost;

          float depthCue = clamp(smoothstep(-9.5, -2.6, mvCenter.z), 0.3, 1.0);

          vUv = vec2(
            aUvRect.x + uv.x * aUvRect.z,
            aUvRect.y + uv.y * aUvRect.w
          );
          vColor = mix(aColor, vec3(1.0, 0.96, 0.98), aHighlight * 0.92);
          // Gently soften scattered words when zoomed in
          float scatterFade = mix(0.45, 1.0, ease);
          vOpacity = mix(aOpacity * depthCue * scatterFade, 1.0, aHighlight);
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
  // 7. Interaction: Hover, Drag, Zoom, 5s Random Cycle, Double-Tap Scatter Reveal
  // ---------------------------------------------------------------------------
  const pointerNDC = new THREE.Vector2(-999, -999);
  let isPointerInside = false;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let downX = 0;
  let downY = 0;
  let lastTapTime = 0;
  let lastTapX = 0;
  let lastTapY = 0;
  let targetRotY = 0;
  let targetRotX = 0;

  let hoveredIndex = -1;
  let activeIndex = -1;
  let lastAutoSwitch = 0;
  let hasShownInitialSpecial = false;
  let isSecretMode = false;
  let introComplete = false;
  let currentDisplayedText = "";

  const tempWorld = new THREE.Vector3();
  const tempNDC = new THREE.Vector3();

  function updateCaption(phraseObj) {
    if (!phraseObj || isSecretMode) {
      captionEl.classList.remove("visible");
      return;
    }
    if (currentDisplayedText !== phraseObj.text) {
      currentDisplayedText = phraseObj.text;
      captionEl.classList.remove("visible");
      requestAnimationFrame(() => {
        if (isSecretMode) return;
        captionPhraseEl.textContent = phraseObj.text;
        captionPhraseEl.style.fontStyle = phraseObj.serif ? "italic" : "normal";

        captionLangEl.textContent = "";
        if (phraseObj.link) {
          if (phraseObj.prefix) {
            captionLangEl.appendChild(document.createTextNode(phraseObj.prefix));
          }
          const link = document.createElement("a");
          link.className = "caption-link";
          link.href = phraseObj.link;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = phraseObj.lang;
          captionLangEl.appendChild(link);
        } else {
          captionLangEl.textContent = phraseObj.lang;
        }
        captionEl.classList.add("visible");
      });
    } else if (!captionEl.classList.contains("visible")) {
      captionEl.classList.add("visible");
    }
  }

  function toggleSecretMode() {
    isSecretMode = !isSecretMode;
    if (isSecretMode) {
      savedCamZ = targetCamZ;
      targetCamZ = window.innerWidth < 600 ? 4.2 : 3.0;
      captionEl.classList.remove("visible");
      hintOverlayEl.classList.remove("visible");
      secretCenterEl.classList.add("visible");
      secretCenterEl.setAttribute("aria-hidden", "false");
    } else {
      targetCamZ = savedCamZ || defaultCamZ;
      secretCenterEl.classList.remove("visible");
      secretCenterEl.setAttribute("aria-hidden", "true");
      hintOverlayEl.classList.add("visible");
      lastAutoSwitch = performance.now();
    }
  }

  function findHoveredPhrase() {
    if (
      !isPointerInside ||
      isDragging ||
      isSecretMode ||
      !instancedMesh ||
      assembleProgress < 0.85
    ) {
      return -1;
    }

    const aspect = window.innerWidth / window.innerHeight;
    const halfFovRad = THREE.MathUtils.degToRad(camera.fov * 0.5);
    const tanHalfFov = Math.tan(halfFovRad);

    let bestIndex = -1;
    let bestZ = -Infinity;

    heartGroup.updateMatrixWorld();

    for (let i = 0; i < instances.length; i++) {
      const inst = instances[i];
      tempWorld.copy(inst.target).multiplyScalar(currentBeat);
      tempWorld.applyMatrix4(heartGroup.matrixWorld);

      tempNDC.copy(tempWorld).applyMatrix4(camera.matrixWorldInverse);
      const viewZ = tempNDC.z;
      if (viewZ >= -0.4) continue;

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

  function pickRandomFrontIndex() {
    if (!instances.length) return -1;
    heartGroup.updateMatrixWorld();

    const frontCandidates = [];
    for (let tries = 0; tries < 60; tries++) {
      const idx = Math.floor(Math.random() * instances.length);
      tempWorld.copy(instances[idx].target).applyMatrix4(heartGroup.matrixWorld);
      if (tempWorld.z > 0.3) {
        frontCandidates.push(idx);
      }
    }
    if (frontCandidates.length > 0) {
      return frontCandidates[Math.floor(Math.random() * frontCandidates.length)];
    }
    return Math.floor(Math.random() * instances.length);
  }

  function pickBestSpecialIndex() {
    if (!specialIndices.length) return pickRandomFrontIndex();
    heartGroup.updateMatrixWorld();
    let best = specialIndices[0];
    let maxZ = -Infinity;
    for (const idx of specialIndices) {
      tempWorld.copy(instances[idx].target).applyMatrix4(heartGroup.matrixWorld);
      if (tempWorld.z > maxZ) {
        maxZ = tempWorld.z;
        best = idx;
      }
    }
    return best;
  }

  canvas.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse") {
      isPointerInside = true;
      pointerNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
    }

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
    downX = e.clientX;
    downY = e.clientY;
    canvas.classList.add("is-dragging");
  });

  window.addEventListener("pointerup", (e) => {
    if (!isDragging) return;
    isDragging = false;
    canvas.classList.remove("is-dragging");

    const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
    if (moved < 10 && e.target === canvas && introComplete) {
      const now = performance.now();
      const tapDist = Math.hypot(e.clientX - lastTapX, e.clientY - lastTapY);
      if (now - lastTapTime < 360 && tapDist < 42) {
        lastTapTime = 0;
        toggleSecretMode();
      } else {
        lastTapTime = now;
        lastTapX = e.clientX;
        lastTapY = e.clientY;
      }
    }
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
      if (isSecretMode) return;
      targetCamZ = THREE.MathUtils.clamp(targetCamZ + e.deltaY * 0.003, 2.5, 11.5);
    },
    { passive: false }
  );

  let lastPinchDist = 0;
  canvas.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 2) {
        isDragging = false;
        lastPinchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    },
    { passive: true }
  );

  canvas.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length === 2 && !isSecretMode) {
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        if (lastPinchDist > 0) {
          const delta = lastPinchDist - dist;
          targetCamZ = THREE.MathUtils.clamp(targetCamZ + delta * 0.015, 2.5, 11.5);
        }
        lastPinchDist = dist;
      }
    },
    { passive: true }
  );

  // ---------------------------------------------------------------------------
  // 8. Resize Handling
  // ---------------------------------------------------------------------------
  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);

    const prevDefault = defaultCamZ;
    defaultCamZ = getDefaultCamZ();
    if (!isSecretMode && Math.abs(targetCamZ - prevDefault) < 0.4) {
      targetCamZ = defaultCamZ;
    }
    heartGroup.position.y = window.innerWidth < 600 ? 0.28 : 0.14;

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
    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 1400)),
        ]);
      } catch (_) {}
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

    if (!introComplete) {
      assembleProgress = Math.min(1.0, elapsed / 2.6);
      if (assembleProgress >= 1.0) {
        introComplete = true;
        if (!isSecretMode) {
          hintOverlayEl.classList.add("visible");
        }
      }
    } else {
      const assembleGoal = isSecretMode ? 0.0 : 1.0;
      assembleProgress += (assembleGoal - assembleProgress) * 0.042;
    }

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

    if (!isDragging) {
      targetRotY += isSecretMode ? 0.0012 : 0.0032;
    }
    heartGroup.rotation.y += (targetRotY - heartGroup.rotation.y) * 0.08;
    heartGroup.rotation.x += (targetRotX - heartGroup.rotation.x) * 0.08;

    const camLerp = isSecretMode ? 0.045 : 0.06;
    camera.position.z += (targetCamZ - camera.position.z) * camLerp;

    hoveredIndex = findHoveredPhrase();
    canvas.classList.toggle("is-hovering", hoveredIndex !== -1);

    if (isSecretMode) {
      activeIndex = -1;
    } else if (hoveredIndex !== -1) {
      activeIndex = hoveredIndex;
      updateCaption(instances[activeIndex].phrase);
    } else if (assembleProgress >= 0.85) {
      if (!hasShownInitialSpecial) {
        hasShownInitialSpecial = true;
        lastAutoSwitch = now;
        activeIndex = pickBestSpecialIndex();
        updateCaption(instances[activeIndex].phrase);
      } else if (now - lastAutoSwitch > 1000) {
        lastAutoSwitch = now;
        activeIndex = pickRandomFrontIndex();
        updateCaption(instances[activeIndex].phrase);
      }
    }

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
