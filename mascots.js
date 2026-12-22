/* Mascot picker: ten characters for the home screen (they open the AI chat), chosen in #mascot.
   Every SVG keeps the .robot / .eyes / .blink / .ant classes, so the existing animations and eye-follow work. */
(function () {
  const A = window.APP; if (!A) return;
  const { $, esc, EXTRA, go, toast } = A, L = A.L || {};

  const lg = (id, c, dir = "0 0 1 1") => { const [x1, y1, x2, y2] = dir.split(" "); return `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${c.map((s, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${s}"/>`).join("")}</linearGradient>`; };
  const gloss = id => `<radialGradient id="${id}" cx=".35" cy=".28" r=".65"><stop offset="0" stop-color="#fff" stop-opacity=".65"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`;
  const shadow = `<ellipse cx="110" cy="248" rx="60" ry="8" fill="#000" opacity=".28"/>`;
  // a big friendly eye: white, coloured iris, pupil, two highlights
  const eye = (x, y, r, iris) => `<g class="blink"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.08}" fill="#fff"/><circle cx="${x}" cy="${y + r * .12}" r="${r * .68}" fill="${iris}"/><circle cx="${x}" cy="${y + r * .15}" r="${r * .38}" fill="#1b1530"/><circle cx="${x - r * .25}" cy="${y - r * .18}" r="${r * .2}" fill="#fff"/><circle cx="${x + r * .22}" cy="${y + r * .32}" r="${r * .09}" fill="#fff"/></g>`;
  const cheeks = (y, dx = 46, c = "#fb7185") => `<ellipse cx="${110 - dx}" cy="${y}" rx="10" ry="6" fill="${c}" opacity=".45"/><ellipse cx="${110 + dx}" cy="${y}" rx="10" ry="6" fill="${c}" opacity=".45"/>`;
  const smile = (y, w = 12, c = "#1b1530") => `<path d="M${110 - w} ${y} q${w} ${w * .8} ${w * 2} 0" stroke="${c}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;

  const M = [
    { id: "bip", name: "Біп", note: "Новий робот: глянцевий, з навушниками", svg: p => `<defs>${lg(p + "h", ["#ffffff", "#e9e4ff", "#b9b0e8"])}${lg(p + "b", ["#ffffff", "#dcd6f7", "#a89fd8"])}${lg(p + "p", ["#5eead4", "#0d9488"])}<radialGradient id="${p}v" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#2e2a5a"/><stop offset="1" stop-color="#0b0a1a"/></radialGradient>${gloss(p + "g")}</defs>${shadow}
      <rect x="64" y="150" width="92" height="84" rx="40" fill="url(#${p}b)"/><circle cx="110" cy="190" r="14" fill="#f472b6" opacity=".9"/><circle cx="110" cy="190" r="6" fill="#fff" class="ant"/>
      <ellipse cx="52" cy="186" rx="13" ry="24" fill="url(#${p}b)" transform="rotate(20 52 186)"/><ellipse cx="168" cy="186" rx="13" ry="24" fill="url(#${p}b)" transform="rotate(-20 168 186)"/>
      <path d="M38 96 Q38 22 110 22 Q182 22 182 96" stroke="url(#${p}p)" stroke-width="10" fill="none" stroke-linecap="round"/>
      <ellipse cx="110" cy="96" rx="74" ry="64" fill="url(#${p}h)"/><ellipse cx="110" cy="96" rx="74" ry="64" fill="url(#${p}g)"/>
      <rect x="22" y="74" width="26" height="46" rx="13" fill="url(#${p}p)"/><rect x="172" y="74" width="26" height="46" rx="13" fill="url(#${p}p)"/>
      <rect x="54" y="66" width="112" height="62" rx="31" fill="url(#${p}v)"/>
      <g class="eyes"><g class="blink"><rect x="76" y="82" width="20" height="24" rx="10" fill="#5eead4"/></g><g class="blink"><rect x="124" y="82" width="20" height="24" rx="10" fill="#5eead4"/></g></g>
      <ellipse cx="70" cy="112" rx="7" ry="4" fill="#f472b6" opacity=".8"/><ellipse cx="150" cy="112" rx="7" ry="4" fill="#f472b6" opacity=".8"/><path d="M102 114 q8 6 16 0" stroke="#5eead4" stroke-width="3" fill="none" stroke-linecap="round"/>` },

    { id: "cat", name: "Мурка", note: "Ліловий котик у навушниках", svg: p => `<defs>${lg(p + "f", ["#e9d5ff", "#c084fc", "#7e22ce"])}${lg(p + "e", ["#fbcfe8", "#f472b6"])}${gloss(p + "g")}</defs>${shadow}
      <path class="ant" d="M160 222 q48 -10 36 -60 q-4 -14 -14 -8 q8 34 -26 50z" fill="url(#${p}f)"/>
      <ellipse cx="110" cy="196" rx="54" ry="48" fill="url(#${p}f)"/><ellipse cx="110" cy="206" rx="30" ry="30" fill="#f5edff" opacity=".9"/>
      <ellipse cx="84" cy="240" rx="16" ry="9" fill="#e9d5ff"/><ellipse cx="136" cy="240" rx="16" ry="9" fill="#e9d5ff"/>
      <path d="M44 70 L52 10 L96 48z" fill="url(#${p}f)"/><path d="M176 70 L168 10 L124 48z" fill="url(#${p}f)"/><path d="M56 58 L60 26 L84 48z" fill="url(#${p}e)"/><path d="M164 58 L160 26 L136 48z" fill="url(#${p}e)"/>
      <ellipse cx="110" cy="96" rx="76" ry="62" fill="url(#${p}f)"/><ellipse cx="110" cy="96" rx="76" ry="62" fill="url(#${p}g)"/>
      <path d="M40 86 Q40 30 110 30 Q180 30 180 86" stroke="#1b1530" stroke-width="8" fill="none"/><rect x="26" y="74" width="24" height="44" rx="12" fill="#f472b6"/><rect x="170" y="74" width="24" height="44" rx="12" fill="#f472b6"/>
      <g class="eyes">${eye(84, 92, 17, "#34d399")}${eye(136, 92, 17, "#34d399")}</g>
      ${cheeks(118, 50)}<path d="M104 114 l6 6 l6 -6z" fill="#f472b6"/><path d="M98 126 q6 6 12 0 q6 6 12 0" stroke="#1b1530" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M58 118 l-28 -4 M58 126 l-26 6 M162 118 l28 -4 M162 126 l26 6" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>` },

    { id: "fox", name: "Фокс", note: "Руда лисичка в шарфі", svg: p => `<defs>${lg(p + "f", ["#fdba74", "#f97316", "#c2410c"])}${lg(p + "s", ["#f472b6", "#be185d"])}${gloss(p + "g")}</defs>${shadow}
      <path class="ant" d="M150 220 q70 -6 60 -70 q-20 20 -40 26 q-6 30 -20 44z" fill="url(#${p}f)"/><path d="M196 166 q14 -6 14 -16 q-12 10 -24 12z" fill="#fff"/>
      <ellipse cx="110" cy="196" rx="52" ry="48" fill="url(#${p}f)"/><ellipse cx="110" cy="208" rx="28" ry="30" fill="#fff7ed"/>
      <ellipse cx="86" cy="240" rx="15" ry="9" fill="#7c2d12"/><ellipse cx="134" cy="240" rx="15" ry="9" fill="#7c2d12"/>
      <rect x="62" y="146" width="96" height="22" rx="11" fill="url(#${p}s)"/><rect x="120" y="156" width="18" height="44" rx="8" fill="url(#${p}s)"/>
      <path d="M40 78 L46 8 L98 52z" fill="url(#${p}f)"/><path d="M180 78 L174 8 L122 52z" fill="url(#${p}f)"/><path d="M54 62 L56 28 L82 50z" fill="#431407"/><path d="M166 62 L164 28 L138 50z" fill="#431407"/>
      <path d="M30 96 Q34 34 110 32 Q186 34 190 96 Q170 150 110 150 Q50 150 30 96z" fill="url(#${p}f)"/><path d="M30 96 Q34 34 110 32 Q186 34 190 96 Q170 150 110 150 Q50 150 30 96z" fill="url(#${p}g)"/>
      <path d="M58 108 Q84 98 110 120 Q136 98 162 108 Q150 148 110 150 Q70 148 58 108z" fill="#fff7ed"/>
      <g class="eyes">${eye(82, 90, 15, "#92400e")}${eye(138, 90, 15, "#92400e")}</g>
      <ellipse cx="110" cy="120" rx="9" ry="6" fill="#1b1530"/>${smile(132, 8)}${cheeks(124, 52)}` },

    { id: "panda", name: "Панда", note: "Панда з олівцем, для малювання", svg: p => `<defs>${lg(p + "w", ["#ffffff", "#eef0f6", "#c9cede"])}${lg(p + "k", ["#4b4b63", "#1f1f2e"])}${lg(p + "pc", ["#fde047", "#f59e0b"], "0 0 1 0")}${gloss(p + "g")}</defs>${shadow}
      <ellipse cx="110" cy="198" rx="56" ry="48" fill="url(#${p}w)"/><path d="M58 176 q52 26 104 0 l0 18 q-52 24 -104 0z" fill="url(#${p}k)"/>
      <ellipse cx="84" cy="240" rx="18" ry="10" fill="url(#${p}k)"/><ellipse cx="136" cy="240" rx="18" ry="10" fill="url(#${p}k)"/>
      <ellipse cx="58" cy="196" rx="15" ry="26" fill="url(#${p}k)" transform="rotate(24 58 196)"/>
      <g transform="rotate(-38 172 176)"><rect x="160" y="140" width="14" height="70" rx="3" fill="url(#${p}pc)"/><path d="M160 210 l7 16 l7 -16z" fill="#fcd9b6"/><path d="M165 220 l2 6 l2 -6z" fill="#1b1530"/><rect x="160" y="136" width="14" height="8" fill="#f472b6"/></g>
      <ellipse cx="164" cy="190" rx="15" ry="24" fill="url(#${p}k)" transform="rotate(-24 164 190)"/>
      <circle cx="50" cy="44" r="24" fill="url(#${p}k)"/><circle cx="170" cy="44" r="24" fill="url(#${p}k)"/>
      <ellipse cx="110" cy="96" rx="78" ry="64" fill="url(#${p}w)"/><ellipse cx="110" cy="96" rx="78" ry="64" fill="url(#${p}g)"/>
      <ellipse cx="80" cy="94" rx="22" ry="27" fill="url(#${p}k)" transform="rotate(-20 80 94)"/><ellipse cx="140" cy="94" rx="22" ry="27" fill="url(#${p}k)" transform="rotate(20 140 94)"/>
      <g class="eyes">${eye(82, 92, 12, "#5b3a29")}${eye(138, 92, 12, "#5b3a29")}</g>
      <ellipse cx="110" cy="118" rx="9" ry="6" fill="#1b1530"/>${smile(128, 8)}${cheeks(124, 54)}` },

    { id: "owl", name: "Професор Ух", note: "Совеня в окулярах і шапочці випускника", svg: p => `<defs>${lg(p + "f", ["#c4b5fd", "#8b5cf6", "#5b21b6"])}${lg(p + "b", ["#fef3c7", "#fde68a"])}${gloss(p + "g")}</defs>${shadow}
      <path d="M40 140 Q34 60 110 50 Q186 60 180 140 Q180 236 110 238 Q40 236 40 140z" fill="url(#${p}f)"/><path d="M40 140 Q34 60 110 50 Q186 60 180 140 Q180 236 110 238 Q40 236 40 140z" fill="url(#${p}g)"/>
      <path d="M70 160 Q110 140 150 160 Q156 226 110 228 Q64 226 70 160z" fill="url(#${p}b)"/>
      ${[0, 1, 2].map(r => [0, 1, 2].map(c => `<path d="M${84 + c * 18 + (r % 2) * 9} ${170 + r * 16} q6 6 12 0" stroke="#d97706" stroke-width="2" fill="none" opacity=".6"/>`).join("")).join("")}
      <path class="arm l" d="M40 150 q-24 20 -8 56 q14 -10 18 -40z" fill="#6d28d9"/><path class="arm r" d="M180 150 q24 20 8 56 q-14 -10 -18 -40z" fill="#6d28d9"/>
      <path d="M86 236 l-6 10 M94 236 l0 12 M102 236 l6 10 M118 236 l-6 10 M126 236 l0 12 M134 236 l6 10" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
      <path d="M50 70 L46 40 L76 58z M170 70 L174 40 L144 58z" fill="#6d28d9"/>
      <g transform="translate(110 40)"><path d="M-56 0 L0 -22 L56 0 L0 22z" fill="#1b1530"/><rect x="-30" y="2" width="60" height="16" rx="4" fill="#1b1530"/><path class="ant" d="M40 2 q6 18 2 30" stroke="#fbbf24" stroke-width="3" fill="none"/><circle cx="42" cy="34" r="5" fill="#fbbf24"/></g>
      <g class="eyes">${eye(82, 104, 20, "#f59e0b")}${eye(138, 104, 20, "#f59e0b")}</g>
      <circle cx="82" cy="104" r="26" stroke="#1b1530" stroke-width="4" fill="none"/><circle cx="138" cy="104" r="26" stroke="#1b1530" stroke-width="4" fill="none"/><path d="M108 104 h4" stroke="#1b1530" stroke-width="4"/>
      <path d="M102 128 l8 12 l8 -12z" fill="#f59e0b"/>` },

    { id: "penguin", name: "Пінгві", note: "Пінгвін у новорічній шапці й шарфі", svg: p => `<defs>${lg(p + "k", ["#475569", "#1e293b", "#0f172a"])}${lg(p + "r", ["#ef4444", "#991b1b"])}${lg(p + "y", ["#fde68a", "#f59e0b"])}${gloss(p + "g")}</defs>${shadow}
      <path d="M44 150 Q40 56 110 54 Q180 56 176 150 Q176 240 110 240 Q44 240 44 150z" fill="url(#${p}k)"/><path d="M44 150 Q40 56 110 54 Q180 56 176 150 Q176 240 110 240 Q44 240 44 150z" fill="url(#${p}g)"/>
      <path d="M70 120 Q72 84 110 84 Q148 84 150 120 Q160 230 110 232 Q60 230 70 120z" fill="#f8fafc"/>
      <path d="M46 150 q-26 24 -14 60 q16 -12 22 -44z" fill="url(#${p}k)"/><path class="ant" d="M174 150 q30 10 30 50 q-18 -4 -26 -26z" fill="url(#${p}k)"/>
      <ellipse cx="88" cy="242" rx="18" ry="8" fill="#f59e0b"/><ellipse cx="132" cy="242" rx="18" ry="8" fill="#f59e0b"/>
      <rect x="60" y="138" width="100" height="18" rx="9" fill="url(#${p}r)"/><rect x="72" y="138" width="10" height="18" fill="#fbbf24" opacity=".9"/><rect x="94" y="138" width="10" height="18" fill="#fbbf24" opacity=".9"/><rect x="116" y="138" width="10" height="18" fill="#fbbf24" opacity=".9"/><rect x="138" y="138" width="10" height="18" fill="#fbbf24" opacity=".9"/>
      <rect x="128" y="150" width="16" height="40" rx="6" fill="url(#${p}r)"/>
      <path d="M52 70 Q70 8 150 24 Q176 30 186 54 L168 68 Q150 40 110 44 Q70 46 60 78z" fill="url(#${p}r)"/><rect x="48" y="60" width="124" height="20" rx="10" fill="#fff"/><circle cx="188" cy="54" r="12" fill="#fff"/>
      <g class="eyes">${eye(90, 104, 13, "#1e3a8a")}${eye(130, 104, 13, "#1e3a8a")}</g>
      <path d="M98 120 Q110 112 122 120 L110 134z" fill="url(#${p}y)"/>${cheeks(126, 36)}` },

    { id: "artist", name: "Софі", note: "Дівчинка-художниця з беретом і палітрою", svg: p => `<defs>${lg(p + "s", ["#fde3cf", "#f6c7a5"])}${lg(p + "h", ["#7c4a2d", "#4a2a18"])}${lg(p + "c", ["#a5b4fc", "#6366f1"])}${lg(p + "b", ["#f472b6", "#be185d"])}${gloss(p + "g")}</defs>${shadow}
      <path d="M64 236 L72 168 Q110 150 148 168 L156 236z" fill="url(#${p}c)"/><path d="M98 166 l12 20 l12 -20z" fill="#fff"/>
      <rect x="84" y="226" width="20" height="16" rx="6" fill="#1b1530"/><rect x="116" y="226" width="20" height="16" rx="6" fill="#1b1530"/>
      <g class="arm r"><g transform="rotate(-14 170 196)"><ellipse cx="170" cy="196" rx="34" ry="24" fill="#fde7c7"/><circle cx="160" cy="186" r="6" fill="#ef4444"/><circle cx="176" cy="182" r="6" fill="#3b82f6"/><circle cx="186" cy="196" r="6" fill="#facc15"/><circle cx="168" cy="206" r="6" fill="#22c55e"/><ellipse cx="150" cy="202" rx="7" ry="5" fill="#fff"/></g></g>
      <g class="arm l"><rect x="40" y="140" width="8" height="72" rx="4" fill="#a16207" transform="rotate(-20 44 176)"/><path class="ant" d="M54 140 q-6 -14 -2 -22 q8 8 6 22z" fill="#f472b6" transform="rotate(-20 44 176)"/></g>
      <path d="M42 100 Q36 170 70 176 L66 110z M178 100 Q184 170 150 176 L154 110z" fill="url(#${p}h)"/>
      <ellipse cx="110" cy="104" rx="64" ry="60" fill="url(#${p}s)"/>
      <path d="M46 104 Q44 44 110 42 Q176 44 174 104 Q160 74 128 70 Q110 86 80 78 Q60 84 46 104z" fill="url(#${p}h)"/>
      <ellipse cx="104" cy="44" rx="66" ry="20" fill="url(#${p}b)" transform="rotate(-8 104 44)"/><circle cx="104" cy="26" r="7" fill="url(#${p}b)"/>
      <g class="eyes">${eye(86, 108, 13, "#7c3aed")}${eye(134, 108, 13, "#7c3aed")}</g>
      ${cheeks(128, 40)}${smile(134, 10, "#9f1239")}` },

    { id: "music", name: "Макс", note: "Хлопець-музикант у худі й навушниках", svg: p => `<defs>${lg(p + "s", ["#f3cfb3", "#d9a37e"])}${lg(p + "h", ["#2b2b3a", "#101018"])}${lg(p + "c", ["#5eead4", "#0f766e"])}${lg(p + "p", ["#f472b6", "#a21caf"])}${gloss(p + "g")}</defs>${shadow}
      <path d="M58 238 L66 166 Q110 146 154 166 L162 238z" fill="url(#${p}c)"/><path d="M84 166 Q110 196 136 166" stroke="#134e4a" stroke-width="4" fill="none"/><path d="M96 180 v20 M124 180 v20" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <rect x="86" y="208" width="48" height="18" rx="8" fill="#134e4a" opacity=".6"/>
      <ellipse cx="110" cy="104" rx="62" ry="60" fill="url(#${p}s)"/>
      <path d="M48 96 Q46 36 112 34 Q178 38 172 96 Q160 66 140 72 Q128 54 108 66 Q90 54 76 72 Q60 66 48 96z" fill="url(#${p}h)"/><path d="M96 40 q20 -16 40 -4 q-20 0 -30 12z" fill="url(#${p}h)"/>
      <path d="M40 100 Q40 26 110 26 Q180 26 180 100" stroke="url(#${p}p)" stroke-width="9" fill="none" stroke-linecap="round"/>
      <rect x="28" y="88" width="26" height="44" rx="12" fill="url(#${p}p)"/><rect x="166" y="88" width="26" height="44" rx="12" fill="url(#${p}p)"/>
      <g class="eyes">${eye(88, 108, 12, "#0e7490")}${eye(132, 108, 12, "#0e7490")}</g>
      <path d="M100 130 q10 8 20 0" stroke="#7c2d12" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <g class="ant"><path d="M180 52 v-22 l12 -4 v20" stroke="#f472b6" stroke-width="3" fill="none"/><circle cx="176" cy="52" r="5" fill="#f472b6"/><circle cx="188" cy="46" r="5" fill="#f472b6"/></g>` },

    { id: "cloud", name: "Хмаринка", note: "Хмаринка з веселкою, найспокійніша", svg: p => `<defs>${lg(p + "c", ["#ffffff", "#e0f2fe", "#93c5fd"])}${gloss(p + "g")}</defs>${shadow}
      ${["#f87171", "#fb923c", "#facc15", "#4ade80", "#60a5fa", "#a78bfa"].map((c, i) => `<path d="M${54 + i * 6} 236 Q${54 + i * 6} ${178 + i * 4} 110 ${178 + i * 4} Q${166 - i * 6} ${178 + i * 4} ${166 - i * 6} 236" stroke="${c}" stroke-width="6" fill="none"/>`).join("")}
      <path class="ant" d="M80 200 q-4 10 0 16 q6 -6 0 -16z M140 206 q-4 10 0 16 q6 -6 0 -16z" fill="#60a5fa"/>
      <g><circle cx="62" cy="120" r="40" fill="url(#${p}c)"/><circle cx="158" cy="120" r="40" fill="url(#${p}c)"/><circle cx="96" cy="82" r="48" fill="url(#${p}c)"/><circle cx="140" cy="88" r="40" fill="url(#${p}c)"/><rect x="40" y="110" width="140" height="56" rx="28" fill="url(#${p}c)"/></g>
      <path d="M40 110 Q60 60 110 50 Q170 50 182 120 Q180 170 110 166 Q40 166 40 110z" fill="url(#${p}g)"/>
      <g class="eyes">${eye(92, 116, 13, "#2563eb")}${eye(132, 116, 13, "#2563eb")}</g>
      ${cheeks(136, 36)}${smile(140, 9, "#1e3a8a")}` },

    { id: "dino", name: "Дінкі", note: "М'ятний дракончик-динозаврик", svg: p => `<defs>${lg(p + "f", ["#a7f3d0", "#34d399", "#047857"])}${lg(p + "b", ["#fef9c3", "#fde68a"])}${lg(p + "sp", ["#f9a8d4", "#db2777"])}${gloss(p + "g")}</defs>${shadow}
      <path class="ant" d="M150 214 q60 4 64 -40 q-20 16 -46 14z" fill="url(#${p}f)"/>
      <ellipse cx="110" cy="190" rx="56" ry="54" fill="url(#${p}f)"/><ellipse cx="110" cy="200" rx="32" ry="38" fill="url(#${p}b)"/>
      ${[0, 1, 2, 3].map(i => `<path d="M${76 + i * 0} ${174 + i * 0}" />`).join("")}
      <ellipse cx="84" cy="240" rx="17" ry="9" fill="#047857"/><ellipse cx="136" cy="240" rx="17" ry="9" fill="#047857"/>
      <g class="arm l"><ellipse cx="60" cy="186" rx="12" ry="20" fill="url(#${p}f)" transform="rotate(30 60 186)"/></g><g class="arm r"><ellipse cx="160" cy="186" rx="12" ry="20" fill="url(#${p}f)" transform="rotate(-30 160 186)"/></g>
      <path d="M70 46 l10 -24 l12 22z M100 36 l10 -26 l10 26z M128 44 l12 -22 l10 24z" fill="url(#${p}sp)"/>
      <ellipse cx="110" cy="96" rx="78" ry="60" fill="url(#${p}f)"/><ellipse cx="110" cy="96" rx="78" ry="60" fill="url(#${p}g)"/>
      <path d="M58 46 q-6 -18 6 -26 q4 14 6 22z M162 46 q6 -18 -6 -26 q-4 14 -6 22z" fill="#fde68a"/>
      <g class="eyes">${eye(80, 90, 16, "#7c3aed")}${eye(140, 90, 16, "#7c3aed")}</g>
      <ellipse cx="98" cy="118" rx="3" ry="2" fill="#065f46"/><ellipse cx="122" cy="118" rx="3" ry="2" fill="#065f46"/>
      <path d="M86 126 Q110 146 134 126" stroke="#065f46" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M100 132 l4 6 l4 -5z" fill="#fff"/>${cheeks(120, 56)}` },

    { id: "classic", name: "Старий робот", note: "Перший фіолетово-бірюзовий робот з табличкою EN", svg: () => ((A.L && A.L.ROBOT) || "").replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "") }
  ];

  // roadmap 01: ten live 3D heroes (hero3d.js draws them over this flat placeholder)
  const H3 = (A.HERO3D && A.HERO3D.list) || [];
  H3.forEach(h => M.push({ id: "3d-" + h.id, hero: true, name: h.name, note: h.note, svg: () => A.HERO3D.flat(h) }));
  const svgOf = (m, cls = "robot", label = "Співрозмовник: відкрити чат") => m.svg ? `<svg class="${cls}" viewBox="0 0 220 260" role="button" aria-label="${esc(label)}" tabindex="0">${m.svg("m" + m.id + Math.random().toString(36).slice(2, 6))}</svg>` : null;
  /* Lana 12-17: the chosen character must follow her to every device. The choice is kept as a time-stamped log
     (S.mascotLog {ts: id}); sync merges objects by union, so the newest pick wins on every device, never an old local one. */
  const lastPick = () => { const L = A.S && A.S.mascotLog; if (!L || typeof L !== "object") return null; const ks = Object.keys(L).map(Number).filter(n => n > 0); return ks.length ? L[Math.max(...ks)] : null; };
  const getId = () => { try { return lastPick() || (A.S && A.S.mascot) || localStorage.getItem("lana-mascot") || "bip"; } catch (e) { return "bip"; } };
  const setId = id => { try { localStorage.setItem("lana-mascot", id); } catch (e) {} if (A.S) { A.S.mascot = id; const L = A.S.mascotLog = (A.S.mascotLog && typeof A.S.mascotLog === "object") ? A.S.mascotLog : {};
      L[Date.now()] = id; const ks = Object.keys(L).map(Number).sort((x, y) => y - x); ks.slice(8).forEach(k => delete L[k]); A.persist && A.persist(); } };

  // swap the home mascot after live.js has drawn the classic robot
  const origHome = A.onHome;
  // every character has its own voice (Claude voice + speed) and a greeting
  const VOICE = { bip: ["glassy", 1.1, "Beep boop! Hi Lana, I'm Bip. Shall we practise some English?"], cat: ["airy", 1.05, "Meow! Hi Lana, I'm Murka. Let's chat about music!"], fox: ["rounded", 1, "Hey Lana! I'm Fox. Ready for a clever little English chat?"],
    panda: ["buttery", .9, "Hello Lana. I'm Panda. Let's take it slow and draw with words."], owl: ["buttery", .85, "Good day, Lana. Professor Hoo here. Shall we review some grammar?"], penguin: ["airy", 1.15, "Brr, hi Lana! I'm Pingy. Let's warm up with some English!"],
    artist: ["airy", 1, "Hi Lana! I'm Sophie. Tell me about your latest sketch!"], music: ["buttery", 1.05, "Yo Lana! I'm Max. What are you listening to today?"], cloud: ["airy", .9, "Hello, Lana. I'm Cloudy. Let's float through some easy English."], dino: ["glassy", .95, "Rawr! Hi Lana, I'm Dinky. Let's stomp through new words!"], classic: ["buttery", 1, "Hey Lana! Wanna chat?"] };
  H3.forEach(h => { VOICE["3d-" + h.id] = [h.voice[0], h.voice[1], h.hello]; });
  const voiceOf = id => VOICE[id] || VOICE.classic;
  A.mascotVoice = () => voiceOf(getId());
  A.MASCOT = { id: () => getId(), list: () => M.map(m => ({ id: m.id, name: m.name })), name: () => (M.find(m => m.id === getId()) || {}).name || "Біп",
    svg: (cls = "robot") => { const m = M.find(x => x.id === getId()) || M[0]; return svgOf(m.svg ? m : M[0], cls, m.name); }, voice: () => voiceOf(getId()), tier: id => TIER[id] || 0 };
  const say = id => { const [v, r, t] = voiceOf(id); if (L.sayOne) L.sayOne(t, v, r, true, id); else A.speak && A.speak(t); return t; };

  // home: swap in the chosen character, give it a voice, let Lana drag it anywhere
  let POS = null; try { localStorage.removeItem("lana-mascot-pos"); } catch (e) {} // Lana: on every page load the character starts in its corner
  A.onHome = () => {
    origHome && origHome();
    const h = $("#robotHost"); if (!h) return; const id = getId(), m = M.find(x => x.id === id);
    const old = h.querySelector(".robot"); if (!old) return;
    if (m && m.svg) old.outerHTML = svgOf(m); else old.replaceWith(old.cloneNode(true)); // the clone drops the old "open chat" listener
    const svg = h.querySelector(".robot"), eyes = svg.querySelector(".eyes"), bubble = h.querySelector(".robot-bubble");
    if (bubble) bubble.textContent = voiceOf(id)[2].split(/(?<=[!.?])\s/)[0] + " 👋";
    const mv = e => { if (!document.body.contains(svg)) { removeEventListener("pointermove", mv); return; } const r = svg.getBoundingClientRect(); const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 400)), dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * .3)) / 400)); eyes && eyes.setAttribute("transform", `translate(${dx * (m && m.svg ? 5 : 9)} ${dy * (m && m.svg ? 4 : 6)})`); };
    addEventListener("pointermove", mv, { passive: true });
    // position
    const big = () => true, apply = () => { if (POS) { const x = Math.max(0, Math.min(100 - h.offsetWidth / innerWidth * 100, POS.x)), y = Math.max(0, Math.min(100 - h.offsetHeight / innerHeight * 100, POS.y)); h.style.left = x + "vw"; h.style.top = y + "vh"; h.style.right = h.style.bottom = "auto"; h.style.transform = "none"; } };
    // Lana 12-16: on load it sits in the bottom-left corner of the main frame (not over the menu, never off screen)
    const corner = () => { if (POS || innerWidth <= 980) return; const st = document.getElementById("stage"); if (!st) return; const r = st.getBoundingClientRect(); if (!r.width) return;
      h.style.left = Math.round(r.left + 16) + "px"; h.style.top = "auto"; h.style.right = "auto"; h.style.bottom = Math.max(54, Math.round(innerHeight - r.bottom + 54)) + "px"; };
    if (!h._corner) { h._corner = 1; addEventListener("resize", () => { const hh = document.getElementById("robotHost"); if (hh && hh._cornerFn) hh._cornerFn(); }); }
    h._cornerFn = corner; corner(); requestAnimationFrame(corner);
    apply(); h.classList.add("m-drag"); h.classList.toggle("moved", !!POS);
    // click = say hello in its voice; second click (or the button) = chat; drag = move
    let down = null, moved = false, greeted = 0;
    svg.addEventListener("pointerdown", e => { if (!big()) return; const br = h.getBoundingClientRect(); down = { x: e.clientX, y: e.clientY, l: br.left, t: br.top }; moved = false; svg.setPointerCapture(e.pointerId); });
    svg.addEventListener("pointermove", e => { if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y; if (!moved && Math.hypot(dx, dy) < 6) return; moved = true; h.classList.add("dragging");
      const st = innerWidth > 980 && document.getElementById("stage"), R = st ? st.getBoundingClientRect() : { left: 0, top: 0, right: innerWidth, bottom: innerHeight }; /* Lana 12-16: stays inside the city square */ const nl = Math.max(R.left + 8, Math.min(R.right - h.offsetWidth - 8, down.l + dx)), nt = Math.max(R.top + 8, Math.min(R.bottom - h.offsetHeight - 48, down.t + dy));
      POS = { x: nl / innerWidth * 100, y: nt / innerHeight * 100 }; apply(); });
    svg.addEventListener("pointerup", () => { if (!down) return; down = null; h.classList.remove("dragging"); if (moved) h.classList.add("moved"); });
    const tap = () => { if (moved) { moved = false; return; } const now = Date.now(); if (now - greeted < 8000) { go("chat"); return; } greeted = now; say(id); if (bubble) { bubble.textContent = "Натисни ще раз, щоб поговорити 💬"; } };
    svg.addEventListener("click", tap); svg.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go("chat"); } });
    if (!h.querySelector(".m-tools")) h.insertAdjacentHTML("beforeend", `<div class="m-tools"><button class="m-swap" data-mgo="mascot" aria-label="Змінити персонажа" data-tip="Змінити персонажа"><i>🎭</i></button><button class="m-swap" data-mgo="chat" aria-label="Чат англійською" data-tip="Чат англійською"><i>💬</i></button><button class="m-swap" id="mReset" aria-label="Повернути в куточок" data-tip="Повернути в куточок"><i>↺</i></button></div>`);
    // the helper lives on <body> (outside the page), so its buttons navigate by themselves
    h.querySelectorAll("[data-mgo]").forEach(b => b.onclick = e => { e.stopPropagation(); go(b.dataset.mgo); });
    const rs = h.querySelector("#mReset"); if (rs) rs.onclick = e => { e.stopPropagation(); POS = null; h.removeAttribute("style"); h.classList.remove("moved"); corner(); };
  };

  // tiers: free for everyone, bought with coins, unlocked by stars (the most wanted ones)
  // Lana 12-13: live heroes are opened with stars; all 2D characters are bought with coins (former star ones cost the most)
  const TIER = { bip: 0, cloud: 0, cat: 0, classic: 0, fox: 150, panda: 250, penguin: 350, music: 500, owl: 650, artist: 800, dino: 1000 };
  const HSTAR = { nova: 20, kai: 30, leo: 40, bea: 55, mira: 70, tom: 90, zara: 110, lumi: 135, pip: 165, sol: 200 };
  H3.forEach((h, i) => { TIER["3d-" + h.id] = { s: HSTAR[h.id] || 20 + i * 20 }; });
  const rankNeed = id => { const t = TIER[id]; return typeof t === "number" && A.ECON ? A.ECON.locked(t) : null; };
  const gst = () => { const S = A.S; S.game = S.game || { coins: 0, stars: {}, seen: {}, pos: null, gifts: {} }; S.game.owned = S.game.owned || {}; S.game.stars = S.game.stars || {}; return S.game; };
  const starsN = () => Object.values(gst().stars).reduce((a, b) => a + (+b || 0), 0);
  /* Lana 12-22: live heroes are BOUGHT for stars (not opened just by having enough): buying spends stars from the balance
     (S.game.starSpent); the rank still counts every star ever earned. A hero already chosen before this stays hers. */
  const starBal = () => Math.max(0, starsN() - (+gst().starSpent || 0));
  const isOpen = id => { const t = TIER[id] || 0; return !t || !!gst().owned["m:" + id]; };
  EXTRA.mascot = host => {
    const cur = getId(), g = gst(); if (TIER[cur] && typeof TIER[cur] === "object" && !g.owned["m:" + cur]) { g.owned["m:" + cur] = 1; A.persist && A.persist(); }
    const sN = starBal();
    const groups = [["🆓 Безкоштовні", "Можна взяти одразу.", M.filter(m => !TIER[m.id] && !m.hero)], ["🪙 За монети", "Купуєш один раз, і персонаж твій назавжди. Найкрутіші коштують найбільше.", M.filter(m => !m.hero && typeof TIER[m.id] === "number" && TIER[m.id]).sort((a, b) => TIER[a.id] - TIER[b.id])], ["🎬 Живі герої · за зірки", "Живі мультяшні герої: моргають, говорять, стежать за курсором. Купуєш один раз за зірки ★, і герой твій назавжди. Зірки з рахунку списуються, а ранг рахує всі зароблені зірки.", M.filter(m => m.hero).sort((a, b) => TIER[a.id].s - TIER[b.id].s)]].filter(g => g[2].length);
    groups.unshift(groups.pop()); /* Lana 12-19: «Живі герої» first, in place of «Безкоштовні» */
    const card = (m, i) => { const t = TIER[m.id] || 0, open = isOpen(m.id), on = m.id === cur;
      const tag = !t ? `<span class="m-tier free">безкоштовно</span>` : open ? `<span class="m-tier own">твій ✓</span>` : typeof t === "number" ? (rankNeed(m.id) ? `<span class="m-tier star">🔒 ${rankNeed(m.id)[1]}</span>` : "") : `<span class="m-tier star">🔒 ${t.s} ★</span>`; /* Lana 12-19: price only on the button, tag = what is missing */
      return `<button class="m-card ${on ? "on" : ""} ${open ? "" : "locked"}" data-m="${m.id}"><span class="m-n">${i + 1}</span><div class="m-pic">${m.svg ? svgOf(m, "robot m-svg", m.name) : `<div class="m-old"></div>`}</div><b>${esc(m.name)}</b><span class="muted">${esc(m.note)}</span>${tag}<span class="m-pick">${on ? "Обрано ✓" : open ? "Обрати" : typeof t === "number" ? `Купити за ${t} 🪙` : `Купити за ${t.s} ★`}</span><span class="m-say" data-say="${m.id}" role="button" tabindex="0">🔊 Голос</span></button>`; };
    let n = 0;
    host.innerHTML = `<div class="unit-head"><div><span class="badge">${M.length} персонажів · 3 групи</span><h1 class="page-h" style="margin-top:12px">Обери персонажа</h1><p class="muted" style="margin:6px 0 0;max-width:62ch">Він живе на головній, кліпає, стежить очима за курсором і відкриває чат англійською. У тебе зараз <b>${g.coins || 0} 🪙</b> і <b>${sN} ★</b>.</p></div></div>
      ${groups.map(([t, sub, list]) => `<h2 class="m-gh">${t}</h2><p class="muted m-gs">${sub}</p><div class="m-grid">${list.map(m => card(m, n++)).join("")}</div>`).join("")}`;
    const old = host.querySelector(".m-old"); if (old) { const tmp = document.createElement("div"); tmp.id = "robotHost"; document.body.appendChild(tmp); try { origHome && origHome(); } catch (e) {} const svg = tmp.querySelector(".robot"); if (svg) old.appendChild(svg.cloneNode(true)); tmp.remove(); }
    host.querySelectorAll(".m-card").forEach(b => b.onclick = e => { if (e.target.closest(".m-say")) { say(e.target.closest(".m-say").dataset.say); return; }
      const id = b.dataset.m, t = TIER[id] || 0, gg = gst();
      if (!isOpen(id)) {
        if (typeof t === "number" && rankNeed(id)) { const rk = rankNeed(id); A.WARDROBE ? A.WARDROBE.need(Math.max(0, t - (gg.coins || 0)), Math.max(1, rk[0] - starsN()), M.find(m => m.id === id).name + " (ранг " + rk[1] + ")") : A.toast(`Потрібен ранг ${rk[1]}`); return; }
        if (typeof t === "number") { if ((gg.coins || 0) >= t) { gg.coins -= t; gg.owned["m:" + id] = 1; A.persist(); A.toast && A.toast(`Персонаж твій! −${t} 🪙`); } else { A.WARDROBE ? A.WARDROBE.need(t - (gg.coins || 0), 0, M.find(m => m.id === id).name) : A.toast(`Бракує ${t - (gg.coins || 0)} 🪙`); return; } }
        else { const nm = M.find(m => m.id === id).name;
          if (starBal() >= t.s) { gg.starSpent = (+gg.starSpent || 0) + t.s; gg.owned["m:" + id] = 1; A.persist(); A.toast && A.toast(`${nm} тепер твій! −${t.s} ★`); }
          else { A.WARDROBE ? A.WARDROBE.need(0, t.s - starBal(), nm) : A.toast(`Бракує ${t.s - starBal()} ★`); return; } }
      }
      say(id); setId(id); A.refreshChrome && A.refreshChrome(); EXTRA.mascot(host); A.toast && A.toast("Персонажа змінено. Він уже чекає на головній."); });
  };

  const css = document.createElement("style"); css.textContent = `
  /* perf (Lana 12-16, weak laptops): in the picker only the card under the pointer and the chosen one move */
  .m-grid .m-card:not(:hover):not(.on), .m-grid .m-card:not(:hover):not(.on) *, .m-grid .m-card:not(:hover):not(.on) *::before, .m-grid .m-card:not(:hover):not(.on) *::after, .m-grid .m-card:not(:hover):not(.on)::after, .m-grid .m-card:not(:hover):not(.on)::before { animation-play-state: paused !important; }
  .m-card { content-visibility: auto; contain-intrinsic-size: auto 340px; }
  .m-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 14px; margin-top: 18px; }
  .m-card { position: relative; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 14px 12px 16px; border-radius: 22px; border: 1px solid var(--line-soft, rgba(255,255,255,.14)); background: var(--glass-in, rgba(255,255,255,.06)); color: inherit; cursor: pointer; text-align: center; transition: border-color .2s, transform .2s; }
  .m-card:hover { transform: translateY(-3px); border-color: var(--acc, #a78bfa); } .m-card.on { border-color: #f472b6; box-shadow: 0 0 0 2px rgba(244,114,182,.45); }
  .m-gh { margin: 22px 0 2px; font-size: 18px; } .m-gs { margin: 0 0 10px; font-size: 13px; }
  .m-tier { font-size: 12px; font-weight: 700; padding: 2px 9px; border-radius: 999px; background: rgba(255,255,255,.1); } .m-tier.free, .m-tier.own { color: #86efac; } .m-tier.coin { color: #fde68a; } .m-tier.star { color: #f9a8d4; }
  .m-card.locked .m-pic { filter: grayscale(.55) brightness(.8); }
  .m-card b { font-size: 15px; margin-top: 4px; } .m-card .muted { font-size: 12px; line-height: 1.3; min-height: 32px; }
  .m-pic { width: 140px; height: 165px; display: grid; place-items: center; } .m-pic svg, .m-old svg { width: 140px; height: auto; }
  .m-n { position: absolute; left: 12px; top: 10px; width: 28px; height: 28px; border-radius: 10px; display: grid; place-items: center; font: 700 13px Unbounded, sans-serif; background: linear-gradient(135deg,#f472b6,#c084fc); color: #fff; }
  .m-pick { margin-top: 6px; padding: 6px 14px; border-radius: 999px; font-size: 12.5px; background: rgba(255,255,255,.1); } .m-card.on .m-pick { background: linear-gradient(135deg,#f472b6,#c084fc); color: #fff; }
  .m-say { margin-top: 4px; font-size: 12px; opacity: .75; padding: 4px 10px; border-radius: 999px; border: 1px solid rgba(255,255,255,.18); } .m-say:hover { opacity: 1; }
  .m-drag .robot { cursor: grab; touch-action: none; outline: none; } .m-drag .robot:focus-visible { outline: 2px solid #f472b6; outline-offset: 4px; border-radius: 20px; } .m-drag.dragging .robot { cursor: grabbing; animation: none; } .m-tools { position: absolute; left: 50%; top: 100%; margin-top: 6px; transform: translateX(-50%); display: flex; gap: 6px; } .m-tools .m-swap { position: relative; right: auto; bottom: auto; width: 36px; height: 36px; padding: 0; display: grid; place-items: center; border-radius: 50%; } .m-tools .m-swap i { font-style: normal; font-size: 17px; line-height: 1; } .m-tools .m-swap:hover, .m-tools .m-swap:focus-visible { background: rgba(167,139,250,.6); }
  .m-tools .m-swap::after { content: attr(data-tip); position: absolute; left: 50%; top: auto; right: auto; bottom: calc(100% + 8px); font: 600 12px Inter, sans-serif; transform: translate(-50%, 4px); white-space: nowrap; padding: 6px 10px; border-radius: 10px; font-size: 12.5px; background: rgba(16,16,30,.92); border: 1px solid rgba(255,255,255,.18); color: #fff; opacity: 0; pointer-events: none; transition: opacity .15s, transform .15s; }
  .m-tools .m-swap:hover::after, .m-tools .m-swap:focus-visible::after { opacity: 1; transform: translate(-50%, 0); }
  #robotHost:not(.moved) #mReset { display: none; }
  .m-swap { position: absolute; right: -6px; bottom: -6px; padding: 5px 10px; border-radius: 999px; font-size: 11px; border: 1px solid rgba(255,255,255,.25); background: rgba(16,16,30,.55); color: #fff; cursor: pointer; backdrop-filter: blur(8px); }
  `; document.head.appendChild(css);
  if (location.hash === "#mascot" || location.hash === "" || location.hash === "#home") setTimeout(() => dispatchEvent(new HashChangeEvent("hashchange")), 0);
})();
