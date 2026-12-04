(function () {
  const W = 2200;
  const H = 1700;

  const PROGRAMAS = [
    {
      id: "verano",
      etiqueta: "Verano 2027",
      sub: "4 semanas · 7 a 17 años",
      frase: "cuatro semanas del verano 2027"
    },
    {
      id: "trimestre",
      etiqueta: "Un trimestre",
      sub: "12 a 18 años · internado",
      frase: "un trimestre"
    },
    {
      id: "anio",
      etiqueta: "Año académico 2027–2028",
      sub: "Septiembre 2027 · 12 a 18 años",
      frase: "tu año académico 2027–2028"
    }
  ];

  const REMITENTES = [
    { id: "papas", etiqueta: "Tus papás", inicio: "Tus papás quieren que vivas " },
    { id: "mama", etiqueta: "Tu mamá", inicio: "Tu mamá quiere que vivas " },
    { id: "papa", etiqueta: "Tu papá", inicio: "Tu papá quiere que vivas " },
    { id: "familia", etiqueta: "Tu familia", inicio: "Tu familia quiere que vivas " }
  ];

  const TEMAS = {
    marino: {
      nombre: "Azul marino",
      sub: "Ideal para WhatsApp",
      bgCenter: "#112B45",
      bgEdge: "#081726",
      border: "#C7A86B",
      borderSoft: "rgba(199, 168, 107, 0.38)",
      eyebrow: "#C7A86B",
      title: "#F5F1E8",
      student: "#E4CB94",
      text: "#F5F1E8",
      textMuted: "rgba(245, 241, 232, 0.80)",
      textSoft: "rgba(245, 241, 232, 0.68)",
      highlight: "#E4CB94",
      accentLine: "rgba(199, 168, 107, 0.48)",
      greenTint: "rgba(38, 61, 53, 0.44)",
      artStroke: "#D9BE84",
      artFill: "rgba(217, 190, 132, 0.14)",
      artAlpha: 0.24,
      pineStroke: "#8CB59B",
      pineAlpha: 0.28,
      snowColor: "#F5F1E8",
      snowAlpha: 0.22
    },
    crema: {
      nombre: "Crema",
      sub: "Ideal para imprimir",
      bgCenter: "#FAF7F0",
      bgEdge: "#EFE8D8",
      border: "#C7A86B",
      borderSoft: "rgba(199, 168, 107, 0.56)",
      eyebrow: "#7E6330",
      title: "#0B1F33",
      student: "#0B1F33",
      text: "#0B1F33",
      textMuted: "rgba(11, 31, 51, 0.78)",
      textSoft: "rgba(11, 31, 51, 0.66)",
      highlight: "#7E6330",
      accentLine: "rgba(199, 168, 107, 0.65)",
      greenTint: "rgba(38, 61, 53, 0.08)",
      artStroke: "#8E723C",
      artFill: "rgba(199, 168, 107, 0.16)",
      artAlpha: 0.23,
      pineStroke: "#263D35",
      pineAlpha: 0.20,
      snowColor: "#B39254",
      snowAlpha: 0.24
    }
  };

  let logoImg = null;
  let logoReady = false;

  const EMOJI_KEYS = ["tree", "gift", "snowflake", "sparkles", "uk"];
  const emojiImgs = {};
  let emojisLoaded = false;

  function loadEmojis(cb) {
    if (emojisLoaded) { cb(); return; }
    let remaining = EMOJI_KEYS.length;
    function done() {
      remaining -= 1;
      if (remaining <= 0) { emojisLoaded = true; cb(); }
    }
    EMOJI_KEYS.forEach(k => {
      if (emojiImgs[k]) { done(); return; }
      const img = new Image();
      img.onload = done;
      img.onerror = done;
      img.src = `assets/img/emojis/${k}.png`;
      emojiImgs[k] = img;
    });
  }

  function loadLogo(cb) {
    if (logoReady && logoImg) { cb(); return; }
    if (!logoImg) {
      logoImg = new Image();
      logoImg.onload = function () { logoReady = true; cb(); };
      logoImg.onerror = function () { cb(); };
      logoImg.src = "assets/img/logo-seal.png";
    } else {
      logoImg.addEventListener("load", cb, { once: true });
    }
  }

  function slugify(str) {
    return (str || "estudiante")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "estudiante";
  }

  /* Dibuja texto con tracking (letter-spacing) centrado */
  function drawTrackedText(ctx, text, cx, y, tracking) {
    const chars = Array.from(text);
    const widths = chars.map(ch => ctx.measureText(ch).width);
    const total = widths.reduce((a, b) => a + b, 0) + tracking * Math.max(0, chars.length - 1);
    let x = cx - total / 2;
    ctx.textAlign = "left";
    chars.forEach((ch, idx) => {
      ctx.fillText(ch, x, y);
      x += widths[idx] + tracking;
    });
    ctx.textAlign = "center";
  }

  /* Envuelve texto plano centrado y retorna la Y final */
  function drawWrappedText(ctx, text, cx, startY, maxWidth, lineHeight) {
    const words = text.split(/\s+/);
    const lines = [];
    let current = "";
    for (let i = 0; i < words.length; i++) {
      const test = current ? current + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = words[i];
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    ctx.textAlign = "center";
    lines.forEach((line, idx) => {
      ctx.fillText(line, cx, startY + idx * lineHeight);
    });
    return startY + lines.length * lineHeight;
  }

  /* Envuelve segmentos con estilos distintos centrados */
  function drawRichWrappedText(ctx, segments, cx, startY, maxWidth, lineHeight) {
    const tokens = [];
    segments.forEach(seg => {
      const parts = seg.text.split(/(\s+)/);
      parts.forEach(p => {
        if (!p) return;
        tokens.push({ text: p, font: seg.font, color: seg.color, isSpace: /^\s+$/.test(p) });
      });
    });

    const lines = [];
    let line = [];
    let lineW = 0;

    tokens.forEach(tok => {
      ctx.font = tok.font;
      const w = tok.isSpace ? Math.max(ctx.measureText(" ").width, 11) : ctx.measureText(tok.text).width;
      if (tok.isSpace && line.length === 0) return;
      if (lineW + w > maxWidth && line.length > 0 && !tok.isSpace) {
        while (line.length && line[line.length - 1].isSpace) line.pop();
        lines.push(line);
        line = [tok];
        lineW = w;
      } else {
        line.push(tok);
        lineW += w;
      }
    });
    if (line.length) {
      while (line.length && line[line.length - 1].isSpace) line.pop();
      if (line.length) lines.push(line);
    }

    ctx.textAlign = "left";
    lines.forEach((ln, idx) => {
      let totalW = 0;
      ln.forEach(tok => {
        ctx.font = tok.font;
        tok._w = tok.isSpace ? Math.max(ctx.measureText(" ").width, 11) : ctx.measureText(tok.text).width;
        totalW += tok._w;
      });
      let x = cx - totalW / 2;
      const y = startY + idx * lineHeight;
      ln.forEach(tok => {
        ctx.font = tok.font;
        ctx.fillStyle = tok.color;
        ctx.fillText(tok.text, x, y);
        x += tok._w;
      });
    });
    ctx.textAlign = "center";
    return startY + lines.length * lineHeight;
  }

  /* Estrella navideña minimalista de 8 puntas */
  function drawStar(ctx, cx, cy, outerR, innerR, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / 4 - Math.PI / 2;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    const diag = outerR * 0.62;
    for (let j = 0; j < 4; j++) {
      const a = (j * Math.PI) / 2 + Math.PI / 4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * diag, cy + Math.sin(a) * diag);
      ctx.stroke();
    }
    ctx.restore();
  }

  /* Copo de nieve geométrico fino */
  function drawSnowflake(ctx, cx, cy, r, color, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = Math.max(1.2, r * 0.055);
    ctx.lineCap = "round";

    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      /* Ramitas en V */
      ctx.moveTo(0, -r * 0.48);
      ctx.lineTo(-r * 0.22, -r * 0.66);
      ctx.moveTo(0, -r * 0.48);
      ctx.lineTo(r * 0.22, -r * 0.66);

      ctx.moveTo(0, -r * 0.76);
      ctx.lineTo(-r * 0.14, -r * 0.90);
      ctx.moveTo(0, -r * 0.76);
      ctx.lineTo(r * 0.14, -r * 0.90);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(2, r * 0.09), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /* Rama navideña de pino + bayas doradas para las esquinas superiores */
  function drawPineCorner(ctx, ox, oy, flipX, theme) {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(flipX, 1);

    /* Rama principal curva hacia la derecha */
    ctx.strokeStyle = theme.pineStroke;
    ctx.globalAlpha = theme.pineAlpha;
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";

    /* Tallo horizontal */
    ctx.beginPath();
    ctx.moveTo(0, 12);
    ctx.quadraticCurveTo(130, 16, 285, 62);
    ctx.stroke();

    /* Agujas de pino a lo largo del tallo horizontal */
    ctx.lineWidth = 1.6;
    for (let t = 0.08; t <= 0.94; t += 0.065) {
      const px = (1 - t) * (1 - t) * 0 + 2 * (1 - t) * t * 130 + t * t * 285;
      const py = (1 - t) * (1 - t) * 12 + 2 * (1 - t) * t * 16 + t * t * 62;
      const len = 34 * (1 - t * 0.45);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + len * 0.72, py - len * 0.68);
      ctx.moveTo(px, py);
      ctx.lineTo(px + len * 0.62, py + len * 0.78);
      ctx.stroke();
    }

    /* Tallo vertical descendente */
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.quadraticCurveTo(18, 120, 62, 265);
    ctx.stroke();

    ctx.lineWidth = 1.6;
    for (let t = 0.1; t <= 0.94; t += 0.07) {
      const px = (1 - t) * (1 - t) * 12 + 2 * (1 - t) * t * 18 + t * t * 62;
      const py = (1 - t) * (1 - t) * 0 + 2 * (1 - t) * t * 120 + t * t * 265;
      const len = 32 * (1 - t * 0.45);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px - len * 0.68, py + len * 0.72);
      ctx.moveTo(px, py);
      ctx.lineTo(px + len * 0.78, py + len * 0.62);
      ctx.stroke();
    }

    /* Bayas navideñas doradas en el nodo de la esquina */
    ctx.fillStyle = theme.artStroke;
    ctx.globalAlpha = theme.artAlpha + 0.16;
    [
      [44, 42, 7.5],
      [62, 34, 6.2],
      [52, 58, 6.0],
      [148, 36, 5.2],
      [36, 138, 5.2]
    ].forEach(([bx, by, br]) => {
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  /* Ilustración grabada de Big Ben (Elizabeth Tower) con desvanecido suave */
  function drawBigBenWatermark(ctx, theme) {
    const ow = 560;
    const oh = 860;
    const off = document.createElement("canvas");
    off.width = ow;
    off.height = oh;
    const c = off.getContext("2d");

    const cx = 210;
    const baseY = oh - 10;

    c.strokeStyle = theme.artStroke;
    c.fillStyle = theme.artFill;
    c.lineWidth = 2.2;
    c.lineCap = "round";
    c.lineJoin = "round";

    /* --- Cuerpo principal de la torre --- */
    const shaftW = 128;
    const shaftTop = 415;
    c.fillRect(cx - shaftW / 2, shaftTop, shaftW, baseY - shaftTop);
    c.strokeRect(cx - shaftW / 2, shaftTop, shaftW, baseY - shaftTop);

    /* Paneles verticales góticos en el fuste */
    c.lineWidth = 1.4;
    [-42, -21, 0, 21, 42].forEach(dx => {
      c.beginPath();
      c.moveTo(cx + dx, shaftTop + 18);
      c.lineTo(cx + dx, baseY);
      c.stroke();
    });

    /* Ventanales góticos horizontales en bandas */
    [465, 555, 645, 735].forEach(y => {
      c.beginPath();
      c.moveTo(cx - shaftW / 2, y);
      c.lineTo(cx + shaftW / 2, y);
      c.stroke();
      [-48, -28, -8, 12, 32].forEach(dx => {
        c.beginPath();
        c.moveTo(cx + dx, y + 36);
        c.lineTo(cx + dx, y + 14);
        c.quadraticCurveTo(cx + dx + 8, y + 6, cx + dx + 16, y + 14);
        c.lineTo(cx + dx + 16, y + 36);
        c.stroke();
      });
    });

    /* --- Cámara del reloj (ensanchada) --- */
    const clockW = 152;
    const clockTop = 266;
    const clockH = 149;
    c.lineWidth = 2.2;
    c.fillRect(cx - clockW / 2, clockTop, clockW, clockH);
    c.strokeRect(cx - clockW / 2, clockTop, clockW, clockH);

    /* Cornisas superior e inferior del reloj */
    c.strokeRect(cx - clockW / 2 - 8, clockTop - 10, clockW + 16, 10);
    c.strokeRect(cx - clockW / 2 - 6, clockTop + clockH, clockW + 12, 10);

    /* Marco cuadrado del reloj + carátula circular */
    const faceR = 48;
    const faceY = clockTop + clockH / 2;
    c.lineWidth = 1.6;
    c.strokeRect(cx - 56, faceY - 56, 112, 112);

    c.lineWidth = 2.4;
    c.beginPath();
    c.arc(cx, faceY, faceR, 0, Math.PI * 2);
    c.stroke();
    c.lineWidth = 1.3;
    c.beginPath();
    c.arc(cx, faceY, faceR - 9, 0, Math.PI * 2);
    c.stroke();

    /* Marcas horarias */
    for (let h = 0; h < 12; h++) {
      const a = (h * Math.PI) / 6;
      c.beginPath();
      c.moveTo(cx + Math.cos(a) * (faceR - 9), faceY + Math.sin(a) * (faceR - 9));
      c.lineTo(cx + Math.cos(a) * (faceR - 2), faceY + Math.sin(a) * (faceR - 2));
      c.stroke();
    }
    /* Manecillas (cerca de las 12:00 — Nochebuena) */
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(cx, faceY);
    c.lineTo(cx - 8, faceY - 26);
    c.moveTo(cx, faceY);
    c.lineTo(cx + 3, faceY - 36);
    c.stroke();

    /* --- Campanario (Belfry) y techumbre escalonada --- */
    c.lineWidth = 2.0;
    /* Techo bajo */
    c.beginPath();
    c.moveTo(cx - clockW / 2 - 4, clockTop - 10);
    c.lineTo(cx - 52, 206);
    c.lineTo(cx + 52, 206);
    c.lineTo(cx + clockW / 2 + 4, clockTop - 10);
    c.closePath();
    c.fill();
    c.stroke();

    /* Linterna del campanario */
    c.fillRect(cx - 48, 148, 96, 58);
    c.strokeRect(cx - 48, 148, 96, 58);
    c.lineWidth = 1.4;
    [-30, -10, 10, 30].forEach(dx => {
      c.beginPath();
      c.moveTo(cx + dx, 206);
      c.lineTo(cx + dx, 158);
      c.stroke();
    });

    /* Aguja victoriana (Spire) */
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(cx - 52, 148);
    c.lineTo(cx, 36);
    c.lineTo(cx + 52, 148);
    c.closePath();
    c.fill();
    c.stroke();

    /* Finial superior + torrecillas laterales */
    c.beginPath();
    c.moveTo(cx, 36);
    c.lineTo(cx, 12);
    c.stroke();
    c.beginPath();
    c.arc(cx, 36, 5, 0, Math.PI * 2);
    c.stroke();

    /* Pináculos en las 2 esquinas de la cámara del reloj */
    [-1, 1].forEach(s => {
      const px = cx + s * (clockW / 2 + 2);
      c.beginPath();
      c.moveTo(px - 6, clockTop - 10);
      c.lineTo(px, clockTop - 42);
      c.lineTo(px + 6, clockTop - 10);
      c.stroke();
    });

    /* --- Ala del Palacio de Westminster hacia la derecha (se desvanece suavemente) --- */
    const wingTop = 640;
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(cx + shaftW / 2, wingTop);
    c.lineTo(ow - 20, wingTop);
    c.lineTo(ow - 20, baseY);
    c.lineTo(cx + shaftW / 2, baseY);
    c.closePath();
    c.fill();
    c.stroke();

    /* Tejado inclinado y pináculos del palacio */
    c.beginPath();
    c.moveTo(cx + shaftW / 2, wingTop);
    c.lineTo(cx + shaftW / 2 + 24, wingTop - 38);
    c.lineTo(ow - 40, wingTop - 38);
    c.lineTo(ow - 20, wingTop);
    c.stroke();

    c.lineWidth = 1.3;
    for (let wx = cx + shaftW / 2 + 28; wx < ow - 40; wx += 44) {
      /* Pináculo */
      c.beginPath();
      c.moveTo(wx - 5, wingTop);
      c.lineTo(wx, wingTop - 52);
      c.lineTo(wx + 5, wingTop);
      c.stroke();
      /* Ventanas en dos niveles */
      [wingTop + 26, wingTop + 106].forEach(wy => {
        c.beginPath();
        c.moveTo(wx - 10, wy + 52);
        c.lineTo(wx - 10, wy + 12);
        c.quadraticCurveTo(wx, wy, wx + 10, wy + 12);
        c.lineTo(wx + 10, wy + 52);
        c.stroke();
      });
    }

    /* Máscara de desvanecido suave (hacia arriba-derecha y hacia abajo) */
    c.globalCompositeOperation = "destination-in";
    const fadeRight = c.createLinearGradient(0, 0, ow, 0);
    fadeRight.addColorStop(0, "rgba(0,0,0,0.85)");
    fadeRight.addColorStop(0.58, "rgba(0,0,0,0.75)");
    fadeRight.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = fadeRight;
    c.fillRect(0, 0, ow, oh);

    const fadeVert = c.createLinearGradient(0, 0, 0, oh);
    fadeVert.addColorStop(0, "rgba(0,0,0,0.92)");
    fadeVert.addColorStop(0.76, "rgba(0,0,0,0.85)");
    fadeVert.addColorStop(1, "rgba(0,0,0,0.08)");
    c.fillStyle = fadeVert;
    c.fillRect(0, 0, ow, oh);

    ctx.save();
    ctx.globalAlpha = theme.artAlpha;
    ctx.drawImage(off, 92, H - oh - 76);
    ctx.restore();
  }

  /* Ilustración grabada de arbolito de Navidad con desvanecido suave */
  function drawChristmasTreeWatermark(ctx, theme) {
    const ow = 520;
    const oh = 740;
    const off = document.createElement("canvas");
    off.width = ow;
    off.height = oh;
    const c = off.getContext("2d");

    const cx = ow * 0.56;
    const topY = 92;

    /* Estrella en la punta */
    drawStar(c, cx, topY - 22, 26, 8.5, theme.artStroke);

    /* Niveles escalonados del árbol */
    const tiers = [
      { y1: topY,       y2: topY + 115, w1: 0,   w2: 76 },
      { y1: topY + 86,  y2: topY + 220, w1: 38,  w2: 120 },
      { y1: topY + 184, y2: topY + 335, w1: 68,  w2: 162 },
      { y1: topY + 292, y2: topY + 455, w1: 98,  w2: 204 },
      { y1: topY + 408, y2: topY + 565, w1: 126, w2: 238 }
    ];

    c.strokeStyle = theme.artStroke;
    c.fillStyle = theme.artFill;
    c.lineWidth = 2.2;
    c.lineCap = "round";
    c.lineJoin = "round";

    tiers.forEach(t => {
      c.beginPath();
      c.moveTo(cx - t.w1, t.y1);
      c.quadraticCurveTo(cx - (t.w1 + t.w2) * 0.52, (t.y1 + t.y2) * 0.55, cx - t.w2, t.y2);
      /* Borde inferior ondulado de ramas */
      c.quadraticCurveTo(cx - t.w2 * 0.52, t.y2 + 22, cx, t.y2 + 8);
      c.quadraticCurveTo(cx + t.w2 * 0.52, t.y2 + 22, cx + t.w2, t.y2);
      c.quadraticCurveTo(cx + (t.w1 + t.w2) * 0.52, (t.y1 + t.y2) * 0.55, cx + t.w1, t.y1);
      c.closePath();
      c.fill();
      c.stroke();

      /* Guirnalda curva fina dentro del nivel */
      c.save();
      c.lineWidth = 1.3;
      c.setLineDash([4, 6]);
      c.beginPath();
      c.moveTo(cx - t.w2 * 0.72, t.y2 - 22);
      c.quadraticCurveTo(cx, t.y2 + 8, cx + t.w2 * 0.72, t.y2 - 22);
      c.stroke();
      c.restore();
    });

    /* Tronco */
    c.lineWidth = 2.0;
    c.fillRect(cx - 22, topY + 572, 44, 62);
    c.strokeRect(cx - 22, topY + 572, 44, 62);

    /* Pequeñas esferas navideñas y destellos */
    c.fillStyle = theme.artStroke;
    const ornaments = [
      [cx - 24, topY + 86, 5.5],
      [cx + 30, topY + 102, 5.0],
      [cx - 58, topY + 188, 6.2],
      [cx + 12, topY + 174, 5.5],
      [cx + 68, topY + 205, 6.0],
      [cx - 92, topY + 298, 6.5],
      [cx - 14, topY + 286, 6.0],
      [cx + 84, topY + 312, 6.5],
      [cx - 126, topY + 415, 7.0],
      [cx - 38, topY + 402, 6.2],
      [cx + 46, topY + 420, 6.8],
      [cx + 132, topY + 432, 6.2],
      [cx - 150, topY + 528, 7.0],
      [cx - 56, topY + 516, 6.4],
      [cx + 36, topY + 530, 6.6],
      [cx + 146, topY + 538, 6.5]
    ];
    ornaments.forEach(([ox, oy, or]) => {
      c.beginPath();
      c.arc(ox, oy, or, 0, Math.PI * 2);
      c.fill();
    });

    /* Máscara de desvanecido suave hacia izquierda y base */
    c.globalCompositeOperation = "destination-in";
    const fadeLeft = c.createLinearGradient(0, 0, ow, 0);
    fadeLeft.addColorStop(0, "rgba(0,0,0,0)");
    fadeLeft.addColorStop(0.28, "rgba(0,0,0,0.72)");
    fadeLeft.addColorStop(1, "rgba(0,0,0,0.92)");
    c.fillStyle = fadeLeft;
    c.fillRect(0, 0, ow, oh);

    const fadeVert = c.createLinearGradient(0, 0, 0, oh);
    fadeVert.addColorStop(0, "rgba(0,0,0,0.95)");
    fadeVert.addColorStop(0.78, "rgba(0,0,0,0.85)");
    fadeVert.addColorStop(1, "rgba(0,0,0,0.06)");
    c.fillStyle = fadeVert;
    c.fillRect(0, 0, ow, oh);

    ctx.save();
    ctx.globalAlpha = theme.artAlpha + 0.04;
    ctx.drawImage(off, W - ow - 92, H - oh - 76);
    ctx.restore();
  }

  /* Ornamento geométrico de esquina clásica */
  function drawCorner(ctx, x, y, sx, sy, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sx, sy);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(0, 44);
    ctx.lineTo(0, 0);
    ctx.lineTo(44, 0);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(14, 7);
    ctx.lineTo(21, 14);
    ctx.lineTo(14, 21);
    ctx.lineTo(7, 14);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  function drawDivider(ctx, cx, y, width, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 1.6;

    const half = width / 2;
    ctx.beginPath();
    ctx.moveTo(cx - half, y);
    ctx.lineTo(cx - 14, y);
    ctx.moveTo(cx + 14, y);
    ctx.lineTo(cx + half, y);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx, y - 6);
    ctx.lineTo(cx + 6, y);
    ctx.lineTo(cx, y + 6);
    ctx.lineTo(cx - 6, y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /* Textura sutil de estrellas y nieve en los bordes (sin invadir el centro de texto) */
  function drawAmbientSparkles(ctx, theme) {
    /* Copos geométricos en los flancos superiores */
    drawSnowflake(ctx, 260, 290, 34, theme.snowColor, theme.snowAlpha);
    drawSnowflake(ctx, 375, 198, 20, theme.snowColor, theme.snowAlpha * 0.85);
    drawSnowflake(ctx, 185, 435, 18, theme.snowColor, theme.snowAlpha * 0.72);

    drawSnowflake(ctx, W - 260, 290, 34, theme.snowColor, theme.snowAlpha);
    drawSnowflake(ctx, W - 375, 198, 20, theme.snowColor, theme.snowAlpha * 0.85);
    drawSnowflake(ctx, W - 185, 435, 18, theme.snowColor, theme.snowAlpha * 0.72);

    /* Pequeños destellos y puntitos de nieve perimetrales */
    const specks = [
      [165, 580, 4.5], [220, 690, 3], [148, 820, 3.5], [315, 520, 2.8],
      [W - 165, 580, 4.5], [W - 220, 690, 3], [W - 148, 820, 3.5], [W - 315, 520, 2.8],
      [460, 155, 3], [W - 460, 155, 3], [520, 1480, 3], [W - 520, 1480, 3]
    ];
    ctx.save();
    ctx.fillStyle = theme.artStroke;
    ctx.globalAlpha = theme.snowAlpha + 0.08;
    specks.forEach(([sx, sy, sr]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  /* Emojis estilo iPhone (Apple Color Emoji PNGs locales) distribuidos en las 4 esquinas */
  function drawFestiveEmojis(ctx, theme) {
    const items = [
      { key: "snowflake", x: 215,     y: 240,  size: 66, rot: -12 },
      { key: "sparkles",  x: 365,     y: 175,  size: 50, rot: 8 },
      { key: "uk",        x: W - 215, y: 240,  size: 66, rot: 10 },
      { key: "sparkles",  x: W - 365, y: 175,  size: 50, rot: -8 },
      { key: "gift",      x: 205,     y: 1460, size: 72, rot: -10 },
      { key: "sparkles",  x: 335,     y: 1515, size: 46, rot: 12 },
      { key: "tree",      x: W - 205, y: 1456, size: 76, rot: 8 },
      { key: "snowflake", x: W - 335, y: 1512, size: 52, rot: -10 }
    ];

    items.forEach(it => {
      const img = emojiImgs[it.key];
      if (!img || !img.complete || !img.naturalWidth) return;
      ctx.save();
      ctx.translate(it.x, it.y);
      ctx.rotate((it.rot * Math.PI) / 180);
      ctx.shadowColor = theme === TEMAS.marino ? "rgba(0, 0, 0, 0.35)" : "rgba(11, 31, 51, 0.16)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 4;
      ctx.drawImage(img, -it.size / 2, -it.size / 2, it.size, it.size);
      ctx.restore();
    });
  }

  function drawCertificate(canvas, state) {
    const ctx = canvas.getContext("2d");
    const theme = TEMAS[state.tema] || TEMAS.marino;
    const prog = PROGRAMAS.find(p => p.id === state.programa) || PROGRAMAS[0];
    const rem = REMITENTES.find(r => r.id === state.remitente) || REMITENTES[0];

    const estudiante = (state.estudiante || "").trim() || "Nombre del estudiante";
    const esPlaceholderEst = !(state.estudiante || "").trim();
    const firmantes = (state.firmantes || "").trim() || "Mamá y Papá";
    const esPlaceholderFirm = !(state.firmantes || "").trim();

    ctx.clearRect(0, 0, W, H);

    /* 1. Fondo con degradado radial sutil */
    const bgGrad = ctx.createRadialGradient(W / 2, H * 0.44, 120, W / 2, H / 2, W * 0.72);
    bgGrad.addColorStop(0, theme.bgCenter);
    bgGrad.addColorStop(1, theme.bgEdge);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    /* Acento sutil verde bosque en el borde superior */
    const topGlow = ctx.createRadialGradient(W / 2, 0, 20, W / 2, 0, 920);
    topGlow.addColorStop(0, theme.greenTint);
    topGlow.addColorStop(1, "rgba(38, 61, 53, 0)");
    ctx.fillStyle = topGlow;
    ctx.fillRect(0, 0, W, H * 0.5);

    /* 2. Ilustraciones sutiles con desvanecido dentro del marco interior */
    const m1 = 68;
    const m2 = 90;
    ctx.save();
    ctx.beginPath();
    ctx.rect(m2, m2, W - m2 * 2, H - m2 * 2);
    ctx.clip();

    drawBigBenWatermark(ctx, theme);
    drawChristmasTreeWatermark(ctx, theme);
    drawPineCorner(ctx, m2 + 4, m2 + 4, 1, theme);
    drawPineCorner(ctx, W - m2 - 4, m2 + 4, -1, theme);
    drawAmbientSparkles(ctx, theme);
    if (state.emojis) {
      drawFestiveEmojis(ctx, theme);
    }

    ctx.restore();

    /* 3. Marco doble dorado */
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 2.6;
    ctx.strokeRect(m1, m1, W - m1 * 2, H - m1 * 2);

    ctx.strokeStyle = theme.borderSoft;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(m2, m2, W - m2 * 2, H - m2 * 2);

    /* Ornamentos en las 4 esquinas */
    const cm = m2 + 18;
    drawCorner(ctx, cm, cm, 1, 1, theme.border);
    drawCorner(ctx, W - cm, cm, -1, 1, theme.border);
    drawCorner(ctx, cm, H - cm, 1, -1, theme.border);
    drawCorner(ctx, W - cm, H - cm, -1, -1, theme.border);

    /* 4. Estrella navideña superior + líneas doradas */
    const starY = 158;
    ctx.strokeStyle = theme.accentLine;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 220, starY);
    ctx.lineTo(W / 2 - 34, starY);
    ctx.moveTo(W / 2 + 34, starY);
    ctx.lineTo(W / 2 + 220, starY);
    ctx.stroke();
    drawStar(ctx, W / 2, starY, 20, 6.5, theme.border);

    /* 5. Frase superior de campaña */
    ctx.fillStyle = theme.eyebrow;
    ctx.font = '600 23px "Jakarta", sans-serif';
    ctx.textBaseline = "alphabetic";
    drawTrackedText(ctx, "ESTA NAVIDAD, TE REGALAMOS UN FUTURO SIN FRONTERAS", W / 2, 232, 4.8);

    /* 6. Encabezado principal en The Foriene Serif (siempre Regular) */
    ctx.fillStyle = theme.title;
    ctx.font = '400 108px "The Foriene Serif", Georgia, serif';
    ctx.textAlign = "center";
    ctx.fillText("Certificado navideño", W / 2, 352);

    drawDivider(ctx, W / 2, 396, 210, theme.border);

    /* 7. "Este certificado es para" */
    ctx.fillStyle = theme.textMuted;
    ctx.font = '400 30px "Jakarta", sans-serif';
    ctx.fillText("Este certificado es para", W / 2, 462);

    /* 8. Nombre del estudiante en Mea Culpa */
    let nameSize = 148;
    ctx.font = `400 ${nameSize}px "Mea Culpa", cursive`;
    while (ctx.measureText(estudiante).width > 1620 && nameSize > 76) {
      nameSize -= 4;
      ctx.font = `400 ${nameSize}px "Mea Culpa", cursive`;
    }
    ctx.save();
    ctx.fillStyle = theme.student;
    if (esPlaceholderEst) ctx.globalAlpha = 0.55;
    ctx.fillText(estudiante, W / 2, 616);
    ctx.restore();

    /* Línea fina debajo del nombre */
    ctx.strokeStyle = theme.accentLine;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 320, 654);
    ctx.lineTo(W / 2 + 320, 654);
    ctx.stroke();

    /* 9. Cuerpo: frase del programa */
    const bodyBaseFont = '400 33px "Jakarta", sans-serif';
    const bodyBoldFont = '800 33px "Jakarta", sans-serif';
    const afterProgY = drawRichWrappedText(
      ctx,
      [
        { text: rem.inicio, font: bodyBaseFont, color: theme.text },
        { text: prog.frase, font: bodyBoldFont, color: theme.highlight },
        { text: " en un internado en Inglaterra.", font: bodyBaseFont, color: theme.text }
      ],
      W / 2,
      740,
      1660,
      52
    );

    /* 10. Cuerpo: frase emotiva */
    ctx.fillStyle = theme.textMuted;
    ctx.font = '400 29px "Jakarta", sans-serif';
    const expStartY = Math.max(afterProgY + 34, 838);
    drawWrappedText(
      ctx,
      "Ve haciendo espacio en la maleta: te espera inglés todos los días, amigos de todo el mundo y una experiencia que vas a recordar siempre.",
      W / 2,
      expStartY,
      1380,
      46
    );

    /* 11. Firma en Mea Culpa */
    const signBaseY = 1054;
    ctx.fillStyle = theme.textMuted;
    ctx.font = '400 26px "Jakarta", sans-serif';
    ctx.fillText("Con todo nuestro cariño,", W / 2, signBaseY);

    let firmSize = 96;
    ctx.font = `400 ${firmSize}px "Mea Culpa", cursive`;
    while (ctx.measureText(firmantes).width > 1280 && firmSize > 52) {
      firmSize -= 2;
      ctx.font = `400 ${firmSize}px "Mea Culpa", cursive`;
    }
    ctx.save();
    ctx.fillStyle = theme.title;
    if (esPlaceholderFirm) ctx.globalAlpha = 0.55;
    ctx.fillText(firmantes, W / 2, signBaseY + 106);
    ctx.restore();

    ctx.strokeStyle = theme.accentLine;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 170, signBaseY + 136);
    ctx.lineTo(W / 2 + 170, signBaseY + 136);
    ctx.stroke();

    ctx.fillStyle = theme.eyebrow;
    ctx.font = '800 22px "Jakarta", sans-serif';
    drawTrackedText(ctx, "NAVIDAD 2026", W / 2, signBaseY + 176, 5);

    /* 12. Pie institucional: Logo SEAL (sin placa blanca) + eslogan */
    const footerY = 1412;
    const slogan = "“Diseñamos el camino de tus sueños, tú vives la experiencia.”";
    ctx.font = '600 23px "Jakarta", sans-serif';
    const sloganW = ctx.measureText(slogan).width;
    const logoSize = 86;
    const gap = 24;
    const totalLockupW = (logoReady ? logoSize + gap : 0) + sloganW;
    const lockupX = W / 2 - totalLockupW / 2;

    if (logoReady && logoImg) {
      ctx.drawImage(logoImg, lockupX, footerY - logoSize / 2, logoSize, logoSize);
    }
    ctx.fillStyle = theme.textMuted;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(slogan, lockupX + (logoReady ? logoSize + gap : 0), footerY);
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";

    /* 13. Letra chica legal */
    ctx.fillStyle = theme.textSoft;
    ctx.font = '400 22px "Jakarta", sans-serif';
    ctx.fillText("Certificado simbólico. No sustituye el proceso de admisión del colegio.", W / 2, 1554);
  }

  function renderView(container) {
    const state = {
      estudiante: "",
      programa: "verano",
      remitente: "papas",
      firmantes: "",
      tema: "marino",
      emojis: true
    };

    const progBtns = PROGRAMAS.map(p => `
      <button type="button" class="cert-opt${p.id === state.programa ? " on" : ""}" data-prog="${p.id}">
        <b>${p.etiqueta}</b>
        <small>${p.sub}</small>
      </button>
    `).join("");

    const remOpts = REMITENTES.map(r => `
      <button type="button" class="cert-pill${r.id === state.remitente ? " on" : ""}" data-rem="${r.id}">${r.etiqueta}</button>
    `).join("");

    container.innerHTML = `
      <article class="card s4 cert-form-card">
        <div>
          <span class="eyebrow">Campaña Navidad 2026 · Reino Unido</span>
          <h2 class="sec-t">Certificado navideño</h2>
          <p class="nota">Llena los datos de la familia para generar el certificado simbólico listo para imprimir o mandar por WhatsApp.</p>
        </div>

        <div class="cert-field">
          <label for="cert-est">Nombre del estudiante</label>
          <input id="cert-est" type="text" maxlength="60" placeholder="Ej. Sofía Hernández" autocomplete="off">
        </div>

        <div class="cert-field">
          <span class="cert-lab">Programa en Inglaterra</span>
          <div class="cert-opts" id="cert-progs">${progBtns}</div>
        </div>

        <div class="cert-field">
          <span class="cert-lab">¿Quién se lo regala?</span>
          <div class="cert-pills" id="cert-rems">${remOpts}</div>
        </div>

        <div class="cert-field">
          <label for="cert-firm">Firma (nombres de mamá, papá o tutor)</label>
          <input id="cert-firm" type="text" maxlength="70" placeholder="Ej. Mamá y Papá · Laura y Carlos" autocomplete="off">
        </div>

        <div class="cert-field">
          <span class="cert-lab">Estilo del certificado</span>
          <div class="cert-themes" id="cert-themes">
            <button type="button" class="cert-theme on" data-tema="marino">
              <i class="sw sw-marino"></i>
              <span><b>Azul marino</b><small>Ideal para WhatsApp</small></span>
            </button>
            <button type="button" class="cert-theme" data-tema="crema">
              <i class="sw sw-crema"></i>
              <span><b>Crema</b><small>Ideal para imprimir</small></span>
            </button>
          </div>
        </div>

        <div class="cert-field">
          <span class="cert-lab">Emojis navideños (estilo iPhone)</span>
          <div class="cert-pills" id="cert-emojis">
            <button type="button" class="cert-pill on" data-emojis="on">Con emojis 🎄</button>
            <button type="button" class="cert-pill" data-emojis="off">Clásico (sin emojis)</button>
          </div>
        </div>

        <div class="cert-actions">
          <button type="button" class="cert-btn primary" id="cert-dl-png">Descargar PNG (WhatsApp)</button>
          <button type="button" class="cert-btn secondary" id="cert-dl-pdf">Guardar PDF / Imprimir (Carta)</button>
        </div>

        <p class="accion"><span>Uso del certificado</span>Es un obsequio simbólico para entregar el 24 de diciembre. Formato tamaño carta horizontal (27.9 × 21.6 cm), sin nombre del colegio.</p>
      </article>

      <article class="card s8 cert-prev-card">
        <div class="cert-prev-hd">
          <div>
            <span class="eyebrow">Vista previa en vivo</span>
            <h2 class="sec-t">Tamaño carta horizontal</h2>
          </div>
          <span class="cert-badge">Alta resolución · 2200 × 1700 px</span>
        </div>
        <div class="cert-stage">
          <canvas id="cert-canvas" width="${W}" height="${H}" aria-label="Vista previa del certificado navideño personalizado de SEAL Internacional"></canvas>
        </div>
        <p class="nota" style="max-width:none">Al pulsar <b>Guardar PDF / Imprimir</b>, selecciona <b>Guardar como PDF</b> en el diálogo de impresión con orientación horizontal y sin márgenes.</p>
      </article>
    `;

    const canvas = container.querySelector("#cert-canvas");
    const estInput = container.querySelector("#cert-est");
    const firmInput = container.querySelector("#cert-firm");

    function update() {
      drawCertificate(canvas, state);
    }

    estInput.addEventListener("input", () => { state.estudiante = estInput.value; update(); });
    firmInput.addEventListener("input", () => { state.firmantes = firmInput.value; update(); });

    container.querySelectorAll("#cert-progs button").forEach(btn => {
      btn.addEventListener("click", () => {
        state.programa = btn.dataset.prog;
        container.querySelectorAll("#cert-progs button").forEach(b => b.classList.toggle("on", b === btn));
        update();
      });
    });

    container.querySelectorAll("#cert-rems button").forEach(btn => {
      btn.addEventListener("click", () => {
        state.remitente = btn.dataset.rem;
        container.querySelectorAll("#cert-rems button").forEach(b => b.classList.toggle("on", b === btn));
        update();
      });
    });

    container.querySelectorAll("#cert-themes button").forEach(btn => {
      btn.addEventListener("click", () => {
        state.tema = btn.dataset.tema;
        container.querySelectorAll("#cert-themes button").forEach(b => b.classList.toggle("on", b === btn));
        update();
      });
    });

    container.querySelectorAll("#cert-emojis button").forEach(btn => {
      btn.addEventListener("click", () => {
        state.emojis = btn.dataset.emojis === "on";
        container.querySelectorAll("#cert-emojis button").forEach(b => b.classList.toggle("on", b === btn));
        update();
      });
    });

    /* Descargar PNG */
    container.querySelector("#cert-dl-png").addEventListener("click", () => {
      update();
      const filename = `certificado-navidad-seal-${slugify(state.estudiante)}.png`;
      if (canvas.toBlob) {
        canvas.toBlob(blob => {
          if (!blob) return;
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1500);
        }, "image/png");
      } else {
        const a = document.createElement("a");
        a.href = canvas.toDataURL("image/png");
        a.download = filename;
        a.click();
      }
    });

    /* Imprimir / Guardar PDF tamaño carta horizontal */
    container.querySelector("#cert-dl-pdf").addEventListener("click", () => {
      update();
      let sheet = document.getElementById("cert-print-sheet");
      if (!sheet) {
        sheet = document.createElement("div");
        sheet.id = "cert-print-sheet";
        document.body.appendChild(sheet);
      }
      const img = new Image();
      img.onload = () => {
        document.body.classList.add("printing-cert");
        window.print();
        setTimeout(() => { document.body.classList.remove("printing-cert"); }, 500);
      };
      img.src = canvas.toDataURL("image/png");
      img.alt = "Certificado navideño SEAL Internacional";
      sheet.innerHTML = "";
      sheet.appendChild(img);
    });

    /* Asegurar que fuentes, logo y emojis estén cargados antes del primer trazado */
    loadLogo(update);
    loadEmojis(update);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (document.fonts.load) {
          Promise.all([
            document.fonts.load('400 64px "The Foriene Serif"'),
            document.fonts.load('400 120px "Mea Culpa"'),
            document.fonts.load('400 32px "Jakarta"'),
            document.fonts.load('600 32px "Jakarta"'),
            document.fonts.load('800 32px "Jakarta"')
          ]).then(update).catch(update);
        } else {
          update();
        }
      });
    } else {
      update();
    }
  }

  window.CERTIFICADO_NAVIDAD = { render: renderView };
})();
