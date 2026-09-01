(function () {

    const VERSION = "4.7";

    const CREST =
        "https://raw.githubusercontent.com/JJScripts-TW/JJScripts/main/IMG_8579.jpeg";

    const FALLBACK_LOGO =
        "https://i.imgur.com/QQQqSll.png";

    const COORDS =
        "https://media.innogamescdn.com/com_DS_BR/Scripts/Aprovados/MapCoordsPicker.js";

    const PROFILE_COORDS =
        "https://gistcdn.githack.com/filipemiguel97/a611e6fa1ea7af8f287c037c63a7f2e7/raw/coordExtractor.js";

    const STORAGE = {
        targets: "JJ_SCRIPTS_TARGETS",
        checklist: "JJ_SCRIPTS_CHECKLIST",
        shame: "JJ_SCRIPTS_SHAME",
        opName: "JJ_SCRIPTS_OP_NAME"
    };

    const old = document.getElementById("jjm");
    if (old) {
        old.remove();
        return;
    }

    const gold = "#d8aa45";
    const goldLight = "#f0c65d";

    function loadJSON(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            return fallback;
        }
    }

    function saveJSON(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {}
    }

    function escapeHTML(value) {
        return String(value == null ? "" : value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/\"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function extractCoords(text) {
        const matches = String(text || "").match(/\b\d{1,3}\|\d{1,3}\b/g) || [];
        return [...new Set(matches)];
    }

    function normalizeNames(text) {
        return [...new Set(
            String(text || "")
                .split(/\r?\n|,|;/)
                .map(x => x.trim())
                .filter(Boolean)
        )];
    }

    function fallbackCopy(text) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
            document.execCommand("copy");
            toast("Copiado");
        } catch (e) {
            alert(text);
        }
        ta.remove();
    }

    function copyText(text) {
        const value = String(text || "");
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(value)
                .then(() => toast("Copiado"))
                .catch(() => fallbackCopy(value));
        } else {
            fallbackCopy(value);
        }
    }

    function toast(text) {
        const oldToast = document.getElementById("jj-toast");
        if (oldToast) oldToast.remove();
        const d = document.createElement("div");
        d.id = "jj-toast";
        d.textContent = text;
        d.style.cssText = `
            position:fixed; right:16px; bottom:16px; z-index:1000001;
            padding:8px 12px; border-radius:8px;
            background:${gold}; color:#111; font-size:10px; font-weight:800;
            box-shadow:0 5px 18px rgba(0,0,0,.45);
        `;
        document.body.appendChild(d);
        setTimeout(() => d.remove(), 1300);
    }

    function inputStyle() {
        return `
            width:100%; box-sizing:border-box; padding:8px;
            color:#eee; background:#0d0f12;
            border:1px solid rgba(216,170,69,.38);
            border-radius:8px; font-size:10px; outline:none;
        `;
    }

    function textareaStyle() {
        return inputStyle() + `min-height:105px; resize:vertical; font-family:monospace;`;
    }

    const panel = document.createElement("div");
    panel.id = "jjm";
    panel.style.cssText = `
        position:fixed; z-index:999999; top:55px; right:8px;
        width:345px; max-width:92vw; max-height:84vh;
        overflow:auto; box-sizing:border-box;
        background:
            radial-gradient(circle at 85% 25%, rgba(216,170,69,.09), transparent 35%),
            linear-gradient(145deg,#17191d 0%,#08090c 52%,#121419 100%);
        border:1px solid #8a6728; border-radius:16px;
        color:#eee; font-family:-apple-system,BlinkMacSystemFont,Verdana,Arial;
        box-shadow:0 14px 42px rgba(0,0,0,.74),0 0 15px rgba(216,170,69,.07);
    `;

    panel.innerHTML = `
        <div style="position:absolute;inset:0;overflow:hidden;pointer-events:none;border-radius:16px;z-index:0;">
            <img id="jj-watermark" src="${CREST}" style="position:absolute;width:210px;height:210px;right:-82px;top:175px;object-fit:cover;border-radius:50%;opacity:.07;filter:brightness(.65);">
        </div>

        <div id="jjh" style="position:relative;z-index:3;display:flex;align-items:center;min-height:82px;padding:8px 11px;box-sizing:border-box;background:radial-gradient(circle at 15% 35%,rgba(216,170,69,.13),transparent 32%),linear-gradient(135deg,#191b1f,#090a0c 70%);border-radius:15px 15px 0 0;border-bottom:1px solid rgba(216,170,69,.45);touch-action:none;">
            <div style="width:59px;height:59px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#050607;border:1px solid rgba(216,170,69,.7);overflow:hidden;">
                <img id="jj-logo" src="${CREST}" style="width:55px;height:55px;object-fit:cover;border-radius:50%;">
            </div>
            <div style="flex:1;text-align:center;padding:0 26px 0 6px;">
                <div style="color:#f1c75d;font-size:20px;font-weight:900;letter-spacing:.8px;">JJ SCRIPTS</div>
                <div style="color:#aaa;font-size:7px;font-weight:700;letter-spacing:1.9px;margin-top:3px;">COMMAND CENTER</div>
                <div style="color:#d8aa45;font-size:9px;font-weight:800;margin-top:4px;">─ v${VERSION} ─</div>
            </div>
            <span id="jjx" style="position:absolute;right:8px;top:8px;display:flex;align-items:center;justify-content:center;width:26px;height:26px;color:#ddd;font-size:14px;border:1px solid rgba(216,170,69,.4);border-radius:7px;background:#111318;cursor:pointer;">✕</span>
        </div>

        <div id="jjc" style="position:relative;z-index:2;padding:9px;"></div>

        <div style="position:relative;z-index:2;padding:1px 9px 9px;text-align:center;color:#9c7939;font-size:7px;font-weight:700;letter-spacing:1px;">─ DISCIPLINA • ESTRATÉGIA • UNIÃO ─</div>
    `;

    document.body.appendChild(panel);

    const content = document.getElementById("jjc");
    const logo = document.getElementById("jj-logo");
    const watermark = document.getElementById("jj-watermark");

    logo.onerror = function () { this.onerror = null; this.src = FALLBACK_LOGO; };
    watermark.onerror = function () { this.onerror = null; this.src = FALLBACK_LOGO; };

    document.getElementById("jjx").onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        panel.remove();
    };

    function run(url) {
        panel.remove();
        $.getScript(url).fail(function () {
            alert("JJ Scripts\n\nNão foi possível carregar esta ferramenta.\n\nO script pode estar offline, desatualizado ou exigir outra tela.");
        });
    }

    function button(name, fn) {
        const b = document.createElement("button");
        b.innerHTML = name;
        b.style.cssText = `
            box-sizing:border-box;width:100%;min-height:40px;padding:7px 8px;margin:2px 0;
            background:linear-gradient(145deg,rgba(31,34,40,.96),rgba(15,17,21,.97));
            border:1px solid rgba(120,94,37,.68);border-radius:9px;color:#eee;
            font-size:10px;font-weight:600;cursor:pointer;
        `;
        b.onclick = function (e) { e.preventDefault(); e.stopPropagation(); fn(); };
        content.appendChild(b);
    }

    function smallButton(name, fn) {
        const b = document.createElement("button");
        b.innerHTML = name;
        b.style.cssText = `
            padding:7px 8px;color:#eee;background:linear-gradient(145deg,#202329,#101216);
            border:1px solid rgba(216,170,69,.5);border-radius:8px;
            font-size:9px;font-weight:700;cursor:pointer;
        `;
        b.onclick = function (e) { e.preventDefault(); e.stopPropagation(); fn(); };
        return b;
    }

    function actionRow(items) {
        const row = document.createElement("div");
        row.style.cssText = `display:grid;grid-template-columns:repeat(2,1fr);gap:5px;margin-top:7px;`;
        items.forEach(item => row.appendChild(smallButton(item.name, item.fn)));
        content.appendChild(row);
    }

    function title(icon, name, subtitle) {
        content.innerHTML = `
            <div style="text-align:left;margin:1px 2px 8px;padding:6px 7px;border-radius:8px;background:linear-gradient(90deg,rgba(216,170,69,.07),transparent);border-left:2px solid ${gold};">
                <div style="color:${goldLight};font-size:14px;font-weight:800;">${icon} ${name}</div>
                <div style="color:#777;font-size:7px;margin-top:2px;letter-spacing:.5px;">${subtitle || "JJ SCRIPTS • COMMAND CENTER"}</div>
            </div>
        `;
    }

    function separator(text) {
        const d = document.createElement("div");
        d.innerHTML = text;
        d.style.cssText = `color:#9f7b37;font-size:8px;font-weight:800;letter-spacing:.8px;margin:10px 4px 4px;text-align:left;`;
        content.appendChild(d);
    }

    function back(fn) {
        const b = document.createElement("button");
        b.innerHTML = "‹ VOLTAR";
        b.style.cssText = `width:100%;box-sizing:border-box;margin-top:8px;padding:8px;background:#101216;border:1px solid rgba(216,170,69,.3);border-radius:9px;color:#aaa;font-size:10px;font-weight:700;cursor:pointer;`;
        b.onclick = function (e) { e.preventDefault(); e.stopPropagation(); setTimeout(fn || home, 0); };
        content.appendChild(b);
    }

    function home() {
        content.innerHTML = `<div id="jjgrid" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;width:100%;box-sizing:border-box;"></div>`;
        const grid = document.getElementById("jjgrid");

        function menuButton(icon, name, fn, full) {
            const b = document.createElement("button");
            b.innerHTML = `<span style="display:block;font-size:20px;line-height:21px;margin-bottom:3px;">${icon}</span><span style="font-size:9px;font-weight:800;">${name}</span>`;
            b.style.cssText = `box-sizing:border-box;grid-column:${full ? "1 / -1" : "auto"};width:100%;height:${full ? "46px" : "60px"};padding:5px 3px;margin:0;background:linear-gradient(145deg,#202329,#0d0f12);border:1px solid rgba(216,170,69,.6);border-radius:9px;color:#eee;text-align:center;cursor:pointer;`;
            b.onclick = function (e) { e.preventDefault(); e.stopPropagation(); setTimeout(fn, 0); };
            grid.appendChild(b);
        }

        menuButton("🎯", "CENTRAL OP", opCenter);
        menuButton("⚔️", "ATAQUE", attack);
        menuButton("🛡️", "DEFESA", defense);
        menuButton("👑", "LIDERANÇA", leadership);
        menuButton("🏘️", "ALDEIAS", villages);
        menuButton("📦", "RECURSOS", resources);
        menuButton("👥", "TROPAS", troops);
        menuButton("🔎", "INTEL", intel);
        menuButton("🧰", "UTILITÁRIOS", utilities);
        menuButton("⚙️", "CONFIG", config);
        menuButton("⭐", "FAVORITOS", favorites, true);
    }

    function favorites() {
        title("⭐", "FAVORITOS", "JJ SCRIPTS • ACESSO RÁPIDO");
        const box = document.createElement("div");
        box.innerHTML = `<div style="padding:15px 10px;text-align:center;color:#999;font-size:10px;line-height:16px;">⭐ Área reservada para seus scripts favoritos.<br><br>Na próxima atualização você me passa a lista e eu adiciono aqui.</div>`;
        content.appendChild(box);
        back();
    }

    function opCenter() {
        title("🎯", "CENTRAL OP", "PLANEJAMENTO • ORGANIZAÇÃO • INTEL");

        separator("⚡ JJ TOOLS • NATIVO");
        button("🎯 Gerenciador de Alvos", targetManager);
        button("✅ Checklist da OP", opChecklist);
        button("🔥 Muro da Vergonha", shameWall);
        button("📝 Gerador de BBCode", bbcodeGenerator);
        button("📍 Organizador de Coordenadas", coordOrganizer);
        button("📤 Exportar Operação", exportOperation);

        separator("📋 PLANEJAMENTO");
        button("🎯 Planejador Individual", function () { run("https://twscripts.dev/scripts/singleVillagePlanner.js"); });
        button("⚔️ Planejador em Massa", function () { run("https://twscripts.dev/scripts/massCommandTimer.js"); });
        button("⚔️ Planejador em Massa 2", function () { run("https://twscripts.dev/scripts/massAttackPlanner.js"); });
        button("📋 Planejador", function () { run("https://twdevtools.github.io/approved/scripts/planner.js"); });
        button("🎭 Gerador de Fakes", function () { run("https://twscripts.dev/scripts/fakeScriptGenerator.js"); });

        separator("🗺️ MAPA / COORDENADAS");
        button("📍 Coletor de Coordenadas", function () { run(COORDS); });
        button("👤 Coordenadas do Perfil", function () { run(PROFILE_COORDS); });
        button("🏰 Aldeias da Front", function () { run("https://twscripts.dev/scripts/findFrontlineVillages.js"); });
        button("🧱 Frontline Stacks", function () { run("https://twscripts.dev/scripts/frontlineStacks.js"); });
        button("🗼 Watchtower Plotter", function () { run("https://shinko-to-kuma.com/scripts/watchTower.js"); });

        separator("⚔️ COMANDOS");
        button("📤 Ataques Enviados do Player", function () { run("https://twscripts.dev/scripts/getIncsForPlayer.js"); });
        button("👀 Visão Geral de Ataques", function () {
            window.NOBLE_GAP = 100;
            window.FORMAT = "%unit% | %player% | %sent%";
            run("https://twscripts.dev/scripts/incomingsOverview.js");
        });

        separator("👑 TRIBO");
        button("👑 Overwatch", function () { run("https://shinko-to-kuma.com/scripts/overwatch.js"); });
        button("👥 Calculadora da Tribo", function () { run("https://shinko-to-kuma.com/scripts/tribeMembersTroopCalculator.js"); });
        button("📈 Tribe Stats", function () { run("https://shinko-to-kuma.com/scripts/tribeStats.js"); });

        back();
    }

    function coordOrganizer() {
        title("📍", "ORGANIZADOR", "EXTRAIR • LIMPAR • REMOVER DUPLICADAS");
        content.insertAdjacentHTML("beforeend", `
            <textarea id="jj-coord-input" placeholder="Cole aqui qualquer texto contendo coordenadas..." style="${textareaStyle()}"></textarea>
            <div id="jj-coord-status" style="margin-top:7px;padding:7px;color:#aaa;background:#0b0d10;border-radius:7px;font-size:9px;text-align:center;">Cole os dados acima.</div>
            <textarea id="jj-coord-output" readonly placeholder="Resultado..." style="${textareaStyle()}margin-top:7px;"></textarea>
        `);

        function organize(mode) {
            const coords = extractCoords(document.getElementById("jj-coord-input").value);
            let out = coords.join(" ");
            if (mode === "lines") out = coords.join("\n");
            if (mode === "number") out = coords.map((c, i) => `${i + 1}. ${c}`).join("\n");
            document.getElementById("jj-coord-output").value = out;
            document.getElementById("jj-coord-status").innerHTML = `📍 <b>${coords.length}</b> coordenadas únicas`;
        }

        actionRow([
            { name: "🧹 ORGANIZAR", fn: () => organize("space") },
            { name: "⬇️ UMA POR LINHA", fn: () => organize("lines") },
            { name: "🔢 NUMERAR", fn: () => organize("number") },
            { name: "📋 COPIAR", fn: () => copyText(document.getElementById("jj-coord-output").value) }
        ]);
        back(opCenter);
    }

    function targetManager() {
        title("🎯", "GERENCIADOR DE ALVOS", "CADASTRAR • ORGANIZAR • EXPORTAR");
        const targets = loadJSON(STORAGE.targets, []);
        const opName = localStorage.getItem(STORAGE.opName) || "";

        content.insertAdjacentHTML("beforeend", `
            <input id="jj-op-name" placeholder="Nome da OP" value="${escapeHTML(opName)}" style="${inputStyle()}">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:6px;">
                <input id="jj-target-coord" placeholder="518|447" style="${inputStyle()}">
                <select id="jj-target-priority" style="${inputStyle()}">
                    <option value="NORMAL">🟢 Normal</option>
                    <option value="MEDIA">🟠 Média</option>
                    <option value="ALTA">🔴 Alta</option>
                </select>
            </div>
            <input id="jj-target-player" placeholder="Jogador / alvo" style="${inputStyle()}margin-top:5px;">
            <input id="jj-target-note" placeholder="Observação" style="${inputStyle()}margin-top:5px;">
        `);

        actionRow([
            {
                name: "➕ ADICIONAR",
                fn: function () {
                    const raw = document.getElementById("jj-target-coord").value.trim();
                    const coord = extractCoords(raw)[0];
                    if (!coord) return alert("Digite uma coordenada válida.");
                    const current = loadJSON(STORAGE.targets, []);
                    current.push({
                        id: Date.now() + Math.random(),
                        coord,
                        player: document.getElementById("jj-target-player").value.trim(),
                        priority: document.getElementById("jj-target-priority").value,
                        note: document.getElementById("jj-target-note").value.trim()
                    });
                    saveJSON(STORAGE.targets, current);
                    localStorage.setItem(STORAGE.opName, document.getElementById("jj-op-name").value.trim());
                    targetManager();
                }
            },
            {
                name: "📍 IMPORTAR COORDS",
                fn: function () {
                    const text = prompt("Cole as coordenadas:");
                    if (!text) return;
                    const coords = extractCoords(text);
                    const current = loadJSON(STORAGE.targets, []);
                    const existing = new Set(current.map(x => x.coord));
                    coords.forEach(coord => {
                        if (!existing.has(coord)) {
                            current.push({ id: Date.now() + Math.random(), coord, player: "", priority: "NORMAL", note: "" });
                            existing.add(coord);
                        }
                    });
                    saveJSON(STORAGE.targets, current);
                    targetManager();
                }
            }
        ]);

        separator(`🎯 ALVOS CADASTRADOS • ${targets.length}`);
        const list = document.createElement("div");
        if (!targets.length) {
            list.innerHTML = `<div style="padding:13px;text-align:center;color:#777;font-size:9px;">Nenhum alvo cadastrado.</div>`;
        } else {
            targets.forEach((target, index) => {
                const icon = target.priority === "ALTA" ? "🔴" : target.priority === "MEDIA" ? "🟠" : "🟢";
                const item = document.createElement("div");
                item.style.cssText = `margin:4px 0;padding:7px;background:rgba(15,17,21,.9);border:1px solid rgba(216,170,69,.28);border-radius:8px;font-size:9px;`;
                item.innerHTML = `
                    <div style="display:flex;align-items:center;gap:6px;">
                        <b style="color:${goldLight};">#${index + 1}</b>
                        <b>${escapeHTML(target.coord)}</b>
                        <span>${icon}</span>
                        <span data-remove-target="${target.id}" style="margin-left:auto;color:#d66;cursor:pointer;">✕</span>
                    </div>
                    ${target.player ? `<div style="color:#aaa;margin-top:3px;">👤 ${escapeHTML(target.player)}</div>` : ""}
                    ${target.note ? `<div style="color:#777;margin-top:2px;">📝 ${escapeHTML(target.note)}</div>` : ""}
                `;
                list.appendChild(item);
            });
        }
        content.appendChild(list);

        list.querySelectorAll("[data-remove-target]").forEach(el => {
            el.onclick = function () {
                const id = String(this.getAttribute("data-remove-target"));
                saveJSON(STORAGE.targets, loadJSON(STORAGE.targets, []).filter(x => String(x.id) !== id));
                targetManager();
            };
        });

        actionRow([
            { name: "📝 COPIAR BBCode", fn: () => copyText(buildTargetsBBCode()) },
            {
                name: "🗑️ LIMPAR ALVOS",
                fn: function () {
                    if (confirm("Apagar todos os alvos cadastrados?")) {
                        saveJSON(STORAGE.targets, []);
                        targetManager();
                    }
                }
            }
        ]);
        back(opCenter);
    }

    function buildTargetsBBCode() {
        const targets = loadJSON(STORAGE.targets, []);
        const opName = localStorage.getItem(STORAGE.opName) || "OPERAÇÃO";
        let text = `[b]🎯 ${opName}[/b]\n\n`;
        targets.forEach((target, index) => {
            const icon = target.priority === "ALTA" ? "🔴" : target.priority === "MEDIA" ? "🟠" : "🟢";
            text += `${index + 1}. [coord]${target.coord}[/coord] ${icon}`;
            if (target.player) text += ` - ${target.player}`;
            if (target.note) text += ` - ${target.note}`;
            text += "\n";
        });
        text += `\n[b]Total:[/b] ${targets.length} alvos`;
        return text;
    }

    function checkButtonHTML(id, field, label, active) {
        return `<button data-check data-id="${id}" data-field="${field}" style="padding:6px 3px;border:1px solid ${active ? gold : "#444"};border-radius:6px;background:${active ? "rgba(216,170,69,.22)" : "#15171b"};color:${active ? goldLight : "#777"};cursor:pointer;">${label}</button>`;
    }

    function opChecklist() {
        title("✅", "CHECKLIST DA OP", "PARTICIPAÇÃO • FULL • FAKE • NOBRE");
        const data = loadJSON(STORAGE.checklist, []);

        content.insertAdjacentHTML("beforeend", `
            <input id="jj-check-player" placeholder="Nome do jogador" style="${inputStyle()}">
            <input id="jj-check-target" placeholder="Alvo / coordenada" style="${inputStyle()}margin-top:5px;">
        `);

        actionRow([
            {
                name: "➕ ADICIONAR",
                fn: function () {
                    const player = document.getElementById("jj-check-player").value.trim();
                    if (!player) return alert("Digite o nome do jogador.");
                    const current = loadJSON(STORAGE.checklist, []);
                    current.push({
                        id: Date.now() + Math.random(),
                        player,
                        target: document.getElementById("jj-check-target").value.trim(),
                        confirmed: false,
                        full: false,
                        fake: false,
                        noble: false
                    });
                    saveJSON(STORAGE.checklist, current);
                    opChecklist();
                }
            },
            {
                name: "📋 COLAR LISTA",
                fn: function () {
                    const text = prompt("Cole os nomes, um por linha:");
                    if (!text) return;
                    const names = normalizeNames(text);
                    const current = loadJSON(STORAGE.checklist, []);
                    const existing = new Set(current.map(x => x.player.toLowerCase()));
                    names.forEach(name => {
                        if (!existing.has(name.toLowerCase())) {
                            current.push({ id: Date.now() + Math.random(), player: name, target: "", confirmed: false, full: false, fake: false, noble: false });
                            existing.add(name.toLowerCase());
                        }
                    });
                    saveJSON(STORAGE.checklist, current);
                    opChecklist();
                }
            }
        ]);

        separator(`👥 JOGADORES • ${data.length}`);
        const list = document.createElement("div");
        if (!data.length) {
            list.innerHTML = `<div style="padding:13px;text-align:center;color:#777;font-size:9px;">Nenhum jogador adicionado.</div>`;
        } else {
            data.forEach(item => {
                const row = document.createElement("div");
                row.style.cssText = `margin:4px 0;padding:7px;background:#0d0f12;border:1px solid rgba(216,170,69,.28);border-radius:8px;font-size:9px;`;
                row.innerHTML = `
                    <div style="display:flex;align-items:center;">
                        <b style="color:${goldLight};">${escapeHTML(item.player)}</b>
                        <span data-delete-check="${item.id}" style="margin-left:auto;color:#d66;cursor:pointer;">✕</span>
                    </div>
                    ${item.target ? `<div style="color:#888;margin-top:2px;">🎯 ${escapeHTML(item.target)}</div>` : ""}
                    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:6px;">
                        ${checkButtonHTML(item.id, "confirmed", "✓", item.confirmed)}
                        ${checkButtonHTML(item.id, "full", "⚔️", item.full)}
                        ${checkButtonHTML(item.id, "fake", "🎭", item.fake)}
                        ${checkButtonHTML(item.id, "noble", "👑", item.noble)}
                    </div>
                `;
                list.appendChild(row);
            });
        }
        content.appendChild(list);

        list.querySelectorAll("[data-check]").forEach(el => {
            el.onclick = function () {
                const id = String(this.getAttribute("data-id"));
                const field = this.getAttribute("data-field");
                const current = loadJSON(STORAGE.checklist, []);
                current.forEach(x => {
                    if (String(x.id) === id) x[field] = !x[field];
                });
                saveJSON(STORAGE.checklist, current);
                opChecklist();
            };
        });

        list.querySelectorAll("[data-delete-check]").forEach(el => {
            el.onclick = function () {
                const id = String(this.getAttribute("data-delete-check"));
                saveJSON(STORAGE.checklist, loadJSON(STORAGE.checklist, []).filter(x => String(x.id) !== id));
                opChecklist();
            };
        });

        actionRow([
            { name: "📋 COPIAR RESUMO", fn: () => copyText(buildChecklistText()) },
            {
                name: "🗑️ LIMPAR",
                fn: function () {
                    if (confirm("Limpar todo o checklist?")) {
                        saveJSON(STORAGE.checklist, []);
                        opChecklist();
                    }
                }
            }
        ]);
        back(opCenter);
    }

    function buildChecklistText() {
        const data = loadJSON(STORAGE.checklist, []);
        let text = "✅ CHECKLIST DA OP\n\n";
        data.forEach((x, index) => {
            text += `${index + 1}. ${x.player} | ${x.confirmed ? "✅" : "❌"} CONF | ${x.full ? "✅" : "❌"} FULL | ${x.fake ? "✅" : "❌"} FAKE | ${x.noble ? "✅" : "❌"} NOBRE\n`;
        });
        return text;
    }

    function shameWall() {
        title("🔥", "MURO DA VERGONHA", "COMPARAR MEMBROS • PARTICIPAÇÃO");
        const saved = loadJSON(STORAGE.shame, { members: "", participants: "" });

        content.insertAdjacentHTML("beforeend", `
            <div style="color:#aaa;font-size:9px;margin-bottom:4px;">MEMBROS DA TRIBO</div>
            <textarea id="jj-shame-members" placeholder="Um nome por linha" style="${textareaStyle()}">${escapeHTML(saved.members)}</textarea>
            <div style="color:#aaa;font-size:9px;margin:8px 0 4px;">PARTICIPARAM</div>
            <textarea id="jj-shame-participants" placeholder="Um nome por linha" style="${textareaStyle()}">${escapeHTML(saved.participants)}</textarea>
            <div id="jj-shame-result" style="margin-top:8px;"></div>
        `);

        function calculate() {
            const membersText = document.getElementById("jj-shame-members").value;
            const participantsText = document.getElementById("jj-shame-participants").value;
            saveJSON(STORAGE.shame, { members: membersText, participants: participantsText });
            const members = normalizeNames(membersText);
            const participants = normalizeNames(participantsText);
            const set = new Set(participants.map(x => x.toLowerCase()));
            const missing = members.filter(x => !set.has(x.toLowerCase()));
            const participated = members.length - missing.length;
            const percent = members.length ? ((participated / members.length) * 100).toFixed(1) : "0.0";

            document.getElementById("jj-shame-result").innerHTML = `
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-bottom:7px;">
                    <div style="${statStyle()}"><b>${members.length}</b><span>Membros</span></div>
                    <div style="${statStyle()}"><b>${participated}</b><span>Participaram</span></div>
                    <div style="${statStyle()}"><b>${percent}%</b><span>Participação</span></div>
                </div>
                <textarea id="jj-shame-output" readonly style="${textareaStyle()}">${escapeHTML(missing.join("\n"))}</textarea>
                <div style="color:#a77;font-size:9px;margin-top:5px;text-align:center;">❌ ${missing.length} sem participação</div>
            `;
            return { missing, percent };
        }

        actionRow([
            { name: "🔥 GERAR MURO", fn: calculate },
            { name: "📋 COPIAR NOMES", fn: () => copyText(calculate().missing.join("\n")) },
            {
                name: "📝 COPIAR BBCode",
                fn: function () {
                    const data = calculate();
                    let text = "[b]🔥 MURO DA VERGONHA[/b]\n\n";
                    data.missing.forEach(name => { text += `❌ ${name}\n`; });
                    text += `\n[b]Participação:[/b] ${data.percent}%`;
                    copyText(text);
                }
            },
            {
                name: "🗑️ LIMPAR",
                fn: function () {
                    if (confirm("Limpar os dados do Muro da Vergonha?")) {
                        saveJSON(STORAGE.shame, { members: "", participants: "" });
                        shameWall();
                    }
                }
            }
        ]);
        back(opCenter);
    }

    function statStyle() {
        return `display:flex;flex-direction:column;padding:7px 3px;text-align:center;color:#eee;background:#101216;border:1px solid rgba(216,170,69,.28);border-radius:7px;font-size:8px;`;
    }

    function bbcodeGenerator() {
        title("📝", "GERADOR BBCode", "COORDENADAS • LISTA • SPOILER");
        content.insertAdjacentHTML("beforeend", `
            <textarea id="jj-bb-input" placeholder="Cole coordenadas ou texto..." style="${textareaStyle()}"></textarea>
            <textarea id="jj-bb-output" readonly placeholder="BBCode..." style="${textareaStyle()}margin-top:7px;"></textarea>
        `);

        actionRow([
            {
                name: "📍 COORDS",
                fn: function () {
                    const coords = extractCoords(document.getElementById("jj-bb-input").value);
                    document.getElementById("jj-bb-output").value = coords.map(c => `[coord]${c}[/coord]`).join("\n");
                }
            },
            {
                name: "🔢 NUMERADO",
                fn: function () {
                    const coords = extractCoords(document.getElementById("jj-bb-input").value);
                    document.getElementById("jj-bb-output").value = coords.map((c, i) => `${i + 1}. [coord]${c}[/coord]`).join("\n");
                }
            },
            {
                name: "📦 SPOILER",
                fn: function () {
                    const output = document.getElementById("jj-bb-output");
                    const current = output.value || document.getElementById("jj-bb-input").value;
                    output.value = `[spoiler=ALVOS]\n${current}\n[/spoiler]`;
                }
            },
            { name: "📋 COPIAR", fn: () => copyText(document.getElementById("jj-bb-output").value) }
        ]);
        back(opCenter);
    }

    function exportOperation() {
        title("📤", "EXPORTAR OPERAÇÃO", "RESUMO COMPLETO");
        const targets = loadJSON(STORAGE.targets, []);
        const checklist = loadJSON(STORAGE.checklist, []);
        const opName = localStorage.getItem(STORAGE.opName) || "OPERAÇÃO";
        const active = checklist.filter(x => x.confirmed || x.full || x.fake || x.noble).length;

        let output = `🎯 ${opName}\n\nALVOS: ${targets.length}\nJOGADORES CHECKLIST: ${checklist.length}\nCOM PARTICIPAÇÃO: ${active}\n\n=== ALVOS ===\n`;
        targets.forEach((x, i) => {
            output += `${i + 1}. ${x.coord}`;
            if (x.player) output += ` - ${x.player}`;
            if (x.note) output += ` - ${x.note}`;
            output += "\n";
        });
        output += "\n=== CHECKLIST ===\n";
        checklist.forEach(x => {
            output += `${x.player} | ${x.confirmed ? "CONF✅" : "CONF❌"} | ${x.full ? "FULL✅" : "FULL❌"} | ${x.fake ? "FAKE✅" : "FAKE❌"} | ${x.noble ? "NOBRE✅" : "NOBRE❌"}\n`;
        });

        content.insertAdjacentHTML("beforeend", `<textarea id="jj-export-output" readonly style="${textareaStyle()}min-height:240px;">${escapeHTML(output)}</textarea>`);
        actionRow([
            { name: "📋 COPIAR TEXTO", fn: () => copyText(document.getElementById("jj-export-output").value) },
            { name: "📝 COPIAR BBCode", fn: () => copyText(buildTargetsBBCode()) }
        ]);
        back(opCenter);
    }

    // =====================================================
    // ATAQUE
    // =====================================================

    function attack() {
        title("⚔️", "ATAQUE");
        button("🎯 Planejador Individual", function () { run("https://twscripts.dev/scripts/singleVillagePlanner.js"); });
        button("⚔️ Planejador em Massa", function () { run("https://twscripts.dev/scripts/massCommandTimer.js"); });
        button("⚔️ Planejador em Massa 2", function () { run("https://twscripts.dev/scripts/massAttackPlanner.js"); });
        button("🎭 FakeScript Generator", function () { run("https://twscripts.dev/scripts/fakeScriptGenerator.js"); });
        button("📤 Ataques Enviados", function () { run("https://twscripts.dev/scripts/getIncsForPlayer.js"); });
        back();
    }

    // =====================================================
    // DEFESA
    // =====================================================

    function defense() {
        title("🛡️", "DEFESA");
        button("🛡️ Filtrar Suporte", function () { run("https://shinko-to-kuma.com/scripts/filter_support.js"); });
        button("🎯 SingleSnipe", function () { run("https://twscripts.dev/scripts/singleVillageSnipe.js"); });
        button("📦 Apoio em Massa", function () {
            window.heavyCav = 4;
            run("https://dl.dropboxusercontent.com/s/idwa7mmpn6nxl3l/supportSender.js?dl=0");
        });
        button("📊 Contar / Remover Apoios", function () { run("https://twscripts.dev/scripts/supportCounterEvolved.js"); });
        button("❤️ Calculadora de Defesa", function () { run("https://twscripts.dev/scripts/defenseHealthCheck.js"); });
        button("👀 Ver Todos os Ataques", function () { run("https://dl.dropbox.com/s/flt8iokmg7pomow/IncomingOpSpotter.js"); });
        back();
    }

    // =====================================================
    // LIDERANÇA
    // =====================================================

    function leadership() {
        title("👑", "LIDERANÇA");
        button("👑 Overwatch", function () { run("https://shinko-to-kuma.com/scripts/overwatch.js"); });
        button("👥 Calculadora da Tribo", function () { run("https://shinko-to-kuma.com/scripts/tribeMembersTroopCalculator.js"); });
        button("📈 Tribe Stats", function () { run("https://shinko-to-kuma.com/scripts/tribeStats.js"); });
        button("🔎 Análise de Tribos", function () { run("https://twscripts.dev/scripts/tribeStatsTool.js"); });
        back();
    }

    // =====================================================
    // ALDEIAS
    // =====================================================

    function villages() {
        title("🏘️", "ALDEIAS");
        button("✏️ Renomear Aldeias", function () { run("https://dl.dropboxusercontent.com/s/9rpgd3weuj0vp7z/renameVillages.js"); });
        button("✏️ Renomeador BR", function () { run("https://media.innogamescdn.com/com_DS_BR/Scripts/Aprovados/TsalkaponeVillageRenamer.js"); });
        button("📍 Coletor de Coordenadas", function () { run(COORDS); });
        button("👤 Coletor de Coordenadas | PERFIL", function () { run(PROFILE_COORDS); });
        button("🏰 Aldeias da Front", function () { run("https://twscripts.dev/scripts/findFrontlineVillages.js"); });
        button("🏚️ Buscar Aldeias Bárbaras", function () { run("https://shinko-to-kuma.com/scripts/map_filterTWSophie.js"); });
        button("✨ Buscar Aldeias Bônus", function () { run("https://shinko-to-kuma.com/scripts/findBonus.js"); });
        button("📂 Contador de Grupos", function () { run("https://dl.dropboxusercontent.com/s/ry6d9uu2m0mcxsb/group%20counts.js"); });
        back();
    }

    // =====================================================
    // RECURSOS
    // =====================================================

    function resources() {
        title("📦", "RECURSOS");
        separator("🚚 RECURSOS");
        button("🚚 Enviar Recursos", function () { run("https://shinko-to-kuma.com/scripts/res-senderV2.js"); });
        button("🏗️ Recursos Construção", function () { run("https://shinko-to-kuma.com/scripts/requestScript.js"); });
        button("⚖️ Meu Balanceador", function () { run("https://dl.dropboxusercontent.com/s/bytvle86lj6230c/resBalancer.js?dl=0"); });
        button("⚖️ Balanceador BR", function () {
            window.settings = { highFarm:23000, lowPoints:2000, builtOutPercentage:0.25, needsMorePercentage:0.85 };
            run("https://media.innogamescdn.com/com_DS_BR/Scripts/Aprovados/WarehouseBalancer.js");
        });

        separator("🌾 COLETA");
        button("🌾 Coleta em Massa", function () {
            window.premiumBtnEnabled = false;
            run("https://shinko-to-kuma.com/scripts/massScavenge.js");
        });
        button("🗺️ Coleta Overview", function () { run("https://shinko-to-kuma.com/scripts/scavengingOverview.js"); });
        button("🏘️ Coleta Single Aldeia", function () {
            window.premiumBtnEnabled = false;
            run("https://shinko-to-kuma.com/scripts/scavengingFinal.js");
        });

        separator("🪙 OUTROS");
        button("👑 Recursos para Nobre", function () { run("https://twscripts.dev/scripts/nobleCalculator.js"); });
        button("🪙 Mint Helper", function () { run("https://twscripts.dev/scripts/mintHelper.js"); });
        button("🌾 Eficiência do Farm", function () { run("https://twscripts.dev/scripts/farmingEfficiencyCalculator.js"); });
        back();
    }

    // =====================================================
    // TROPAS
    // =====================================================

    function troops() {
        title("👥", "TROPAS");
        button("📊 Contador de Tropas", function () { run("https://dl.dropboxusercontent.com/s/75jut7q397e03e5/troop_counter.js"); });
        button("📊 Tropas em Casa", function () { run("https://twscripts.dev/scripts/countHomeTroops.js"); });
        button("📊 Contador Alternativo", function () { run("https://twscripts.dev/scripts/troopsCounterFixed.js"); });
        button("📝 Templates de Tropas", function () { run("https://twscripts.dev/scripts/troopTemplatesManager.js"); });
        back();
    }

    // =====================================================
    // INTEL
    // =====================================================

    function intel() {
        title("🔎", "INTEL");
        button("🔎 ID Duplicador / Incomings", function () {
            window.NOBLE_GAP = 100;
            window.FORMAT = "%unit% %player% %sent%";
            run("https://twscripts.dev/scripts/incomingsOverview.js");
        });
        button("📑 Filtrar Relatórios", function () { run("https://twscripts.dev/scripts/advancedReportFilters.js"); });
        button("📍 Coletor de Coordenadas", function () { run(COORDS); });
        button("👤 Coletor de Coordenadas | PERFIL", function () { run(PROFILE_COORDS); });
        button("🗼 Watchtower Plotter", function () { run("https://shinko-to-kuma.com/scripts/watchTower.js"); });
        button("🏚️ Buscar Aldeias Bárbaras", function () { run("https://shinko-to-kuma.com/scripts/map_filterTWSophie.js"); });
        button("✨ Buscar Aldeias Bônus", function () { run("https://shinko-to-kuma.com/scripts/findBonus.js"); });
        button("🏰 Frontline Villages", function () { run("https://twscripts.dev/scripts/findFrontlineVillages.js"); });
        back();
    }

    // =====================================================
    // UTILITÁRIOS
    // =====================================================

    function utilities() {
        title("🧰", "UTILITÁRIOS");
        button("📝 Notas", function () { run("https://media.innogamescdn.com/com_DS_BR/Scripts/Aprovados/AutoNotesFromReports.js"); });
        button("📜 PP Logs", function () { run("https://shinko-to-kuma.com/scripts/log.js"); });
        button("📍 Coletor de Coordenadas", function () { run(COORDS); });
        button("👤 Coletor de Coordenadas | PERFIL", function () { run(PROFILE_COORDS); });
        back();
    }

    // =====================================================
    // CONFIG
    // =====================================================

    function config() {
        title("⚙️", "CONFIG", "JJ SCRIPTS • CONFIGURAÇÕES");
        button("ℹ️ Informações", function () {
            alert("JJ Scripts v" + VERSION + "\n\nCommand Center");
        });
        back();
    }

    // =====================================================
    // INICIAR
    // =====================================================

    home();

    // =====================================================
    // ARRASTAR PAINEL
    // =====================================================

    const header = document.getElementById("jjh");
    let sx = 0;
    let sy = 0;
    let initialLeft = 0;
    let initialTop = 0;
    let dragCandidate = false;
    let moving = false;
    const DRAG_THRESHOLD = 6;

    function getPoint(e) {
        if (e.touches && e.touches.length) return e.touches[0];
        if (e.changedTouches && e.changedTouches.length) return e.changedTouches[0];
        return e;
    }

    function start(e) {
        if (e.target && e.target.closest && e.target.closest("#jjx")) return;
        const p = getPoint(e);
        const r = panel.getBoundingClientRect();
        sx = p.clientX;
        sy = p.clientY;
        initialLeft = r.left;
        initialTop = r.top;
        dragCandidate = true;
        moving = false;
    }

    function move(e) {
        if (!dragCandidate) return;
        const p = getPoint(e);
        const dx = p.clientX - sx;
        const dy = p.clientY - sy;

        if (!moving) {
            if (Math.abs(dx) < DRAG_THRESHOLD && Math.abs(dy) < DRAG_THRESHOLD) return;
            panel.style.left = initialLeft + "px";
            panel.style.top = initialTop + "px";
            panel.style.right = "auto";
            moving = true;
        }

        if (e.cancelable) e.preventDefault();

        let newLeft = initialLeft + dx;
        let newTop = initialTop + dy;
        const maxLeft = Math.max(0, window.innerWidth - panel.offsetWidth);
        const maxTop = Math.max(0, window.innerHeight - 55);
        newLeft = Math.max(0, Math.min(newLeft, maxLeft));
        newTop = Math.max(0, Math.min(newTop, maxTop));
        panel.style.left = newLeft + "px";
        panel.style.top = newTop + "px";
    }

    function end() {
        dragCandidate = false;
        moving = false;
    }

    header.addEventListener("touchstart", start, { passive:true });
    header.addEventListener("touchmove", move, { passive:false });
    header.addEventListener("touchend", end, { passive:true });
    header.addEventListener("touchcancel", end, { passive:true });
    header.addEventListener("mousedown", start);
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseup", end);

})();