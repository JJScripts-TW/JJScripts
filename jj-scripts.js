(function () {
    const LOGO = "https://i.imgur.com/QQQqSll.png";

    const old = document.getElementById("jjm");
    if (old) {
        old.remove();
        return;
    }

    const gold = "#d8aa45";
    const bg = "#101114";
    const card = "#1b1d22";
    const line = "#3a3020";

    const panel = document.createElement("div");
    panel.id = "jjm";

    panel.style.cssText = `
        position:fixed;
        z-index:999999;
        top:65px;
        right:8px;
        width:340px;
        max-width:92%;
        max-height:84vh;
        overflow:auto;
        background:${bg};
        border:1px solid #765b28;
        border-radius:18px;
        color:#eee;
        font-family:-apple-system,BlinkMacSystemFont,Verdana,Arial;
        box-shadow:0 12px 45px rgba(0,0,0,.65);
    `;

    panel.innerHTML = `
        <div id="jjh" style="
            display:flex;
            align-items:center;
            padding:11px 12px;
            background:linear-gradient(135deg,#29200f,#111216 65%);
            border-radius:17px 17px 0 0;
            border-bottom:1px solid #6c5225;
            touch-action:none;
        ">
            <img src="${LOGO}" style="
                width:48px;
                height:48px;
                object-fit:contain;
                border-radius:50%;
                margin-right:10px;
            ">

            <div style="text-align:left;flex:1">
                <div style="
                    font-size:19px;
                    font-weight:800;
                    color:#e5b84f;
                    letter-spacing:.7px;
                ">
                    JJ SCRIPTS
                </div>

                <div style="
                    font-size:9px;
                    color:#999;
                    letter-spacing:1.3px;
                ">
                    COMMAND CENTER • v3.0
                </div>
            </div>

            <span id="jjx" style="
                font-size:22px;
                color:#aaa;
                padding:8px;
                cursor:pointer;
            ">✕</span>
        </div>

        <div id="jjc" style="padding:12px"></div>
    `;

    document.body.appendChild(panel);

    let content = document.getElementById("jjc");

    document.getElementById("jjx").onclick = function () {
        panel.remove();
    };

    function button(name, fn, half = false) {
        const b = document.createElement("button");

        b.innerHTML = name;

        b.style.cssText = `
            box-sizing:border-box;
            width:${half ? "calc(50% - 4px)" : "100%"};
            min-height:48px;
            padding:9px;
            margin:2px;
            background:${card};
            border:1px solid ${line};
            border-radius:11px;
            color:#eee;
            font-size:12px;
            font-weight:600;
            box-shadow:0 2px 5px rgba(0,0,0,.3);
        `;

        b.onclick = fn;
        content.appendChild(b);
    }

    function run(url) {
        panel.remove();

        $.getScript(url).fail(function () {
            alert(
                "JJ Scripts\n\nNão foi possível carregar esta ferramenta."
            );
        });
    }

    function title(icon, name) {
        content.innerHTML = `
            <div style="text-align:left;margin:2px 3px 10px">
                <div style="
                    font-size:16px;
                    font-weight:800;
                    color:${gold};
                ">
                    ${icon} ${name}
                </div>

                <div style="
                    font-size:9px;
                    color:#777;
                    margin-top:2px;
                ">
                    JJ SCRIPTS • COMMAND CENTER
                </div>
            </div>
        `;
    }

    function back() {
        const b = document.createElement("button");

        b.innerHTML = "‹  MENU PRINCIPAL";

        b.style.cssText = `
            width:100%;
            padding:10px;
            margin-top:9px;
            background:#151619;
            border:1px solid #3b3b3b;
            border-radius:10px;
            color:#aaa;
            font-weight:bold;
        `;

        b.onclick = home;
        content.appendChild(b);
    }

    function home() {
        content.innerHTML = `
            <div style="text-align:left;margin:0 3px 10px">
                <b style="color:${gold};font-size:14px">
                    CENTRAL DE FERRAMENTAS
                </b>
                <br>
                <span style="font-size:9px;color:#777">
                    Selecione uma categoria
                </span>
            </div>

            <div id="jjgrid" style="
                display:flex;
                flex-wrap:wrap;
                gap:4px;
            "></div>
        `;

        const grid = document.getElementById("jjgrid");
        const original = content;

        content = grid;

        button("⚔️<br>ATAQUE", attack, true);
        button("🛡️<br>DEFESA", defense, true);
        button("👑<br>LIDERANÇA", leadership, true);
        button("🏘️<br>ALDEIAS", villages, true);
        button("📦<br>RECURSOS", resources, true);
        button("👥<br>TROPAS", troops, true);
        button("🔎<br>INTEL", intel, true);
        button("🧰<br>UTILITÁRIOS", utilities, true);

        content = original;
    }

    // =========================
    // ATAQUE
    // =========================

    function attack() {
        title("⚔️", "ATAQUE");

        button("🎯 Planejador Individual", function () {
            run("https://twscripts.dev/scripts/singleVillagePlanner.js");
        });

        button("📋 Ataques Enviados do Player", function () {
            run("https://twscripts.dev/scripts/getIncsForPlayer.js");
        });

        button("⏱️ Temporizador", function () {
            run("https://twscripts.dev/scripts/obfsucated/commandTimer.min.js");
        });

        button("🏚️ Barbs Finder", function () {
            run("https://twscripts.dev/scripts/barbsFinder.js");
        });

        button("✨ Bônus Finder", function () {
            run("https://twscripts.dev/scripts/bonusFinderEvolved.js");
        });

        back();
    }

    // =========================
    // DEFESA
    // =========================

    function defense() {
        title("🛡️", "DEFESA");

        button("🛡️ Filtrar Apoios", function () {
            panel.remove();

            $.getScript(
                "https://shinko-to-kuma.com/scripts/filter_support.js"
            );
        });

        button("📊 Contar / Remover Apoios", function () {
            run(
                "https://twscripts.dev/scripts/supportCounterEvolved.js"
            );
        });

        button("❤️ Simulador de Defesa", function () {
            run(
                "https://twscripts.dev/scripts/defenseHealthCheck.js"
            );
        });

        button("👀 Ver Todos os Ataques", function () {
            run(
                "https://dl.dropbox.com/s/flt8iokmg7pomow/IncomingOpSpotter.js"
            );
        });

        back();
    }

    // =========================
    // LIDERANÇA
    // =========================

    function leadership() {
        title("👑", "LIDERANÇA");

        button("👑 Aristocracia", function () {
            run(
                "https://shinko-to-kuma.com/scripts/overwatch.js"
            );
        });

        button("⚔️ Ver Ataques da Tribo", function () {
            run(
                "https://dl.dropboxusercontent.com/s/ikunxd5d59059b4/scriptMostrarAtaquesACaminho.js"
            );
        });

        button("📊 Ataques por Membro", function () {
            run(
                "https://dl.dropboxusercontent.com/s/oy16zihcrmtul4k/tribeinc.js"
            );
        });

        button("📈 Evolução dos Membros", function () {
            run(
                "https://shinko-to-kuma.com/scripts/tribeStats.js"
            );
        });

        button("👥 Calcular Tropas da Tribo", function () {
            run(
                "https://shinko-to-kuma.com/scripts/tribeMembersTroopCalculator.js"
            );
        });

        button("🔎 Análise de Tribos", function () {
            run(
                "https://twscripts.dev/scripts/tribeStatsTool.js"
            );
        });

        button("📋 Lista de Membros", function () {
            run(
                "https://media.innogamescdn.com/com_DS_PL/skrypty/lista_mail.js"
            );
        });

        back();
    }

    // =========================
    // ALDEIAS
    // =========================

    function villages() {
        title("🏘️", "ALDEIAS");

        button("✏️ Renomear Aldeias", function () {
            run(
                "https://dl.dropboxusercontent.com/s/9rpgd3weuj0vp7z/renameVillages.js"
            );
        });

        button("✏️ Renomeador BR", function () {
            run(
                "https://media.innogamescdn.com/com_DS_BR/Scripts/Aprovados/TsalkaponeVillageRenamer.js"
            );
        });

        button("📍 Coletar Coordenadas", function () {
            run(
                "https://shinko-to-kuma.com/scripts/findNonAttackedVillages.js"
            );
        });

        button("🗺️ Coletor pelo Mapa", function () {
            run(
                "https://media.innogames.com/com_DS_NL/scripts/Multicollor-Coordgrab_207233_f7gcp9yt.js"
            );
        });

        button("🏰 Aldeias da Front", function () {
            run(
                "https://twscripts.dev/scripts/findFrontlineVillages.js"
            );
        });

        button("📂 Contador de Grupos", function () {
            run(
                "https://dl.dropboxusercontent.com/s/ry6d9uu2m0mcxsb/group%20counts.js"
            );
        });

        back();
    }

    // =========================
    // RECURSOS
    // =========================

    function resources() {
        title("📦", "RECURSOS");

        button("🚚 Enviar Recursos", function () {
            run(
                "https://shinko-to-kuma.com/scripts/res-senderV2.js"
            );
        });

        button("⚖️ Meu Balanceador", function () {
            run(
                "https://dl.dropboxusercontent.com/s/bytvle86lj6230c/resBalancer.js?dl=0"
            );
        });

        button("⚖️ Balanceador BR", function () {
            window.settings = {
                highFarm: 23000,
                lowPoints: 2000,
                builtOutPercentage: 0.25,
                needsMorePercentage: 0.85
            };

            run(
                "https://media.innogamescdn.com/com_DS_BR/Scripts/Aprovados/WarehouseBalancer.js"
            );
        });

        button("👑 Recursos para Nobre", function () {
            run(
                "https://twscripts.dev/scripts/nobleCalculator.js"
            );
        });

        button("🪙 Mint Helper", function () {
            run(
                "https://twscripts.dev/scripts/mintHelper.js"
            );
        });

        button("🌾 Eficiência do Farm", function () {
            run(
                "https://twscripts.dev/scripts/farmingEfficiencyCalculator.js"
            );
        });

        back();
    }

    // =========================
    // TROPAS
    // =========================

    function troops() {
        title("👥", "TROPAS");

        button("📊 Meu Contador de Tropas", function () {
            run(
                "https://dl.dropboxusercontent.com/s/75jut7q397e03e5/troop_counter.js"
            );
        });

        button("📊 Contador — Tropas em Casa", function () {
            run(
                "https://twscripts.dev/scripts/countHomeTroops.js"
            );
        });

        button("📊 Contador Alternativo", function () {
            run(
                "https://twscripts.dev/scripts/troopsCounterFixed.js"
            );
        });

        button("📝 Templates de Tropas", function () {
            run(
                "https://twscripts.dev/scripts/troopTemplatesManager.js"
            );
        });

        back();
    }

    // =========================
    // INTEL
    // =========================

    function intel() {
        title("🔎", "INTEL");

        button("🔎 ID Duplicador / Incomings", function () {
            window.NOBLE_GAP = 100;
            window.FORMAT = "%unit% %player% %sent%";

            run(
                "https://twscripts.dev/scripts/incomingsOverview.js"
            );
        });

        button("📑 Filtrar Relatórios", function () {
            run(
                "https://twscripts.dev/scripts/advancedReportFilters.js"
            );
        });

        button("📍 Coletor de Coordenadas", function () {
            run(
                "https://tylercamp.me/tw/get-coords.js"
            );
        });

        button("🏰 Frontline Villages", function () {
            run(
                "https://twscripts.dev/scripts/findFrontlineVillages.js"
            );
        });

        back();
    }

    // =========================
    // UTILITÁRIOS
    // =========================

    function utilities() {
        title("🧰", "UTILITÁRIOS");

        button("📋 Coletar Coordenadas da Página", function () {
            const coords = [
                ...new Set(
                    document.body.innerText.match(
                        /\b\d{3}\|\d{3}\b/g
                    ) || []
                )
            ];

            if (!coords.length) {
                alert("Nenhuma coordenada encontrada.");
                return;
            }

            prompt(
                "JJ Scripts • " + coords.length + " coordenadas",
                coords.join(" ")
            );
        });

        back();
    }

    // =========================
    // ARRASTAR MENU
    // =========================

    home();

    const header = document.getElementById("jjh");

    let sx;
    let sy;
    let left;
    let top;
    let moving = false;

    function start(e) {
        const p = e.touches ? e.touches[0] : e;
        const r = panel.getBoundingClientRect();

        sx = p.clientX;
        sy = p.clientY;
        left = r.left;
        top = r.top;

        panel.style.right = "auto";
        moving = true;
    }

    function move(e) {
        if (!moving) return;

        const p = e.touches ? e.touches[0] : e;

        if (e.cancelable) {
            e.preventDefault();
        }

        panel.style.left =
            left + p.clientX - sx + "px";

        panel.style.top =
            top + p.clientY - sy + "px";
    }

    function end() {
        moving = false;
    }

    header.addEventListener(
        "touchstart",
        start,
        { passive: true }
    );

    header.addEventListener(
        "touchmove",
        move,
        { passive: false }
    );

    header.addEventListener(
        "touchend",
        end
    );

    header.addEventListener(
        "mousedown",
        start
    );

    document.addEventListener(
        "mousemove",
        move
    );

    document.addEventListener(
        "mouseup",
        end
    );
})();