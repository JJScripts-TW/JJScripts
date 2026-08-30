(function () {

    const VERSION = "4.1";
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
        width:350px;
        max-width:94%;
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
                    COMMAND CENTER • v${VERSION}
                </div>

            </div>

            <span id="jjx" style="
                font-size:22px;
                color:#aaa;
                padding:8px;
                cursor:pointer;
            ">
                ✕
            </span>

        </div>

        <div id="jjc" style="padding:12px"></div>
    `;

    document.body.appendChild(panel);

    let content = document.getElementById("jjc");

    document.getElementById("jjx").onclick = function () {
        panel.remove();
    };


    // =====================================================
    // FUNÇÕES PRINCIPAIS
    // =====================================================

    function button(name, fn, half = false) {

        const b = document.createElement("button");

        b.innerHTML = name;

        b.style.cssText = `
            box-sizing:border-box;
            width:${half ? "calc(50% - 4px)" : "100%"};
            min-height:49px;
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

        $.getScript(url)
            .fail(function () {

                alert(
                    "JJ Scripts\n\n" +
                    "Não foi possível carregar esta ferramenta.\n\n" +
                    "O script pode estar offline, desatualizado ou exigir outra tela."
                );

            });
    }


    function title(icon, name, subtitle) {

        content.innerHTML = `
            <div style="
                text-align:left;
                margin:2px 3px 10px;
            ">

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
                    margin-top:3px;
                ">
                    ${subtitle || "JJ SCRIPTS • COMMAND CENTER"}
                </div>

            </div>
        `;
    }


    function separator(text) {

        const d = document.createElement("div");

        d.innerHTML = text;

        d.style.cssText = `
            color:#9b814c;
            font-size:9px;
            font-weight:bold;
            letter-spacing:1px;
            margin:11px 5px 5px;
            text-align:left;
        `;

        content.appendChild(d);
    }


    function back() {

        const b = document.createElement("button");

        b.innerHTML = "‹ MENU PRINCIPAL";

        b.style.cssText = `
            width:100%;
            padding:10px;
            margin-top:10px;
            background:#151619;
            border:1px solid #3b3b3b;
            border-radius:10px;
            color:#aaa;
            font-weight:bold;
        `;

        b.onclick = home;

        content.appendChild(b);
    }


    // =====================================================
    // COLETOR JJ
    // =====================================================

    function jjCollectCoords() {

        const text = document.body.innerText || "";

        const found =
            text.match(/\b\d{3}\|\d{3}\b/g) || [];

        const coords =
            [...new Set(found)];

        if (!coords.length) {

            alert(
                "JJ Scripts\n\n" +
                "Nenhuma coordenada encontrada nesta página."
            );

            return;
        }

        const oldWindow =
            document.getElementById("jj-coords-window");

        if (oldWindow) {
            oldWindow.remove();
        }

        const win =
            document.createElement("div");

        win.id = "jj-coords-window";

        win.style.cssText = `
            position:fixed;
            z-index:1000001;
            top:50%;
            left:50%;
            transform:translate(-50%,-50%);
            width:88%;
            max-width:430px;
            background:#101114;
            border:2px solid ${gold};
            border-radius:15px;
            padding:14px;
            box-shadow:0 15px 50px rgba(0,0,0,.8);
            color:#eee;
            font-family:-apple-system,BlinkMacSystemFont,Verdana,Arial;
        `;

        win.innerHTML = `
            <div style="
                color:${gold};
                font-size:17px;
                font-weight:800;
                margin-bottom:4px;
            ">
                📍 COLETOR JJ
            </div>

            <div style="
                color:#999;
                font-size:11px;
                margin-bottom:10px;
            ">
                ${coords.length} coordenadas encontradas
            </div>

            <textarea id="jj-coords-text" style="
                box-sizing:border-box;
                width:100%;
                height:190px;
                resize:none;
                background:#08090b;
                color:#fff;
                border:1px solid #554421;
                border-radius:9px;
                padding:10px;
                font-size:14px;
            ">${coords.join(" ")}</textarea>

            <div style="
                display:flex;
                gap:7px;
                margin-top:9px;
            ">

                <button id="jj-copy-coords" style="
                    flex:1;
                    padding:11px;
                    border:1px solid #9a772f;
                    border-radius:9px;
                    background:${gold};
                    color:#111;
                    font-weight:800;
                ">
                    COPIAR
                </button>

                <button id="jj-close-coords" style="
                    flex:1;
                    padding:11px;
                    border:1px solid #444;
                    border-radius:9px;
                    background:#202126;
                    color:#ddd;
                    font-weight:800;
                ">
                    FECHAR
                </button>

            </div>
        `;

        document.body.appendChild(win);

        const textarea =
            document.getElementById("jj-coords-text");

        textarea.focus();
        textarea.select();


        document.getElementById(
            "jj-close-coords"
        ).onclick = function () {

            win.remove();

        };


        document.getElementById(
            "jj-copy-coords"
        ).onclick = async function () {

            textarea.focus();
            textarea.select();

            try {

                await navigator.clipboard.writeText(
                    textarea.value
                );

                this.innerHTML = "✓ COPIADO";

            } catch (e) {

                try {

                    document.execCommand("copy");

                    this.innerHTML = "✓ COPIADO";

                } catch (err) {

                    alert(
                        "Selecione as coordenadas e use Copiar."
                    );
                }
            }
        };
    }


    // =====================================================
    // MENU PRINCIPAL - 2 COLUNAS
    // =====================================================

    function home() {

        content.innerHTML = `
            <div style="
                text-align:left;
                margin:0 3px 12px;
            ">

                <b style="
                    color:${gold};
                    font-size:14px;
                ">
                    CENTRAL DE FERRAMENTAS
                </b>

                <br>

                <span style="
                    font-size:9px;
                    color:#777;
                ">
                    Selecione uma categoria
                </span>

            </div>

            <div id="jjgrid" style="
                display:grid;
                grid-template-columns:repeat(2,minmax(0,1fr));
                gap:6px;
                width:100%;
                box-sizing:border-box;
            "></div>
        `;

        const grid =
            document.getElementById("jjgrid");


        function menuButton(name, fn) {

            const b =
                document.createElement("button");

            b.innerHTML = name;

            b.style.cssText = `
                box-sizing:border-box;
                width:100%;
                min-width:0;
                height:62px;
                padding:7px 4px;
                margin:0;
                background:${card};
                border:1px solid ${line};
                border-radius:11px;
                color:#eee;
                font-size:11px;
                font-weight:700;
                line-height:17px;
                box-shadow:0 2px 5px rgba(0,0,0,.3);
                text-align:center;
            `;

            b.onclick = fn;

            grid.appendChild(b);
        }


        menuButton(
            "🎯<br>CENTRAL OP",
            opCenter
        );


        menuButton(
            "⚔️<br>ATAQUE",
            attack
        );


        menuButton(
            "🛡️<br>DEFESA",
            defense
        );


        menuButton(
            "👑<br>LIDERANÇA",
            leadership
        );


        menuButton(
            "🏘️<br>ALDEIAS",
            villages
        );


        menuButton(
            "📦<br>RECURSOS",
            resources
        );


        menuButton(
            "👥<br>TROPAS",
            troops
        );


        menuButton(
            "🔎<br>INTEL",
            intel
        );


        menuButton(
            "🧰<br>UTILITÁRIOS",
            utilities
        );


        menuButton(
            "⏳<br>CARREGANDO...",
            function () {

                alert(
                    "JJ Scripts\n\n" +
                    "Novas ferramentas em breve."
                );

            }
        );
    }


    // =====================================================
    // CENTRAL OP
    // =====================================================

    function opCenter() {

        title(
            "🎯",
            "CENTRAL OP",
            "PLANEJAMENTO • FRONT • COMANDOS • INTEL"
        );


        separator("📋 PLANEJAMENTO");


        button(
            "🎯 Planejador Individual",
            function () {

                run(
                    "https://twscripts.dev/scripts/singleVillagePlanner.js"
                );

            }
        );


        button(
            "⚔️ Planejador em Massa",
            function () {

                run(
                    "https://twscripts.dev/scripts/massCommandTimer.js"
                );

            }
        );


        button(
            "⚔️ Planejador em Massa 2",
            function () {

                run(
                    "https://twscripts.dev/scripts/massAttackPlanner.js"
                );

            }
        );


        button(
            "📋 Planejador",
            function () {

                run(
                    "https://twdevtools.github.io/approved/scripts/planner.js"
                );

            }
        );


        separator("🗺️ ALVOS / FRONT");


        button(
            "📍 Coletor JJ de Coordenadas",
            function () {

                jjCollectCoords();

            }
        );


        button(
            "🏰 Aldeias da Front",
            function () {

                run(
                    "https://twscripts.dev/scripts/findFrontlineVillages.js"
                );

            }
        );


        button(
            "🧱 Frontline Stacks",
            function () {

                run(
                    "https://twscripts.dev/scripts/frontlineStacks.js"
                );

            }
        );


        separator("⚔️ COMANDOS");


        button(
            "📤 Ataques Enviados do Player",
            function () {

                run(
                    "https://twscripts.dev/scripts/getIncsForPlayer.js"
                );

            }
        );


        button(
            "👀 Visão Geral de Ataques",
            function () {

                window.NOBLE_GAP = 100;

                window.FORMAT =
                    "%unit% | %player% | %sent%";

                run(
                    "https://twscripts.dev/scripts/incomingsOverview.js"
                );

            }
        );


        separator("👑 LIDERANÇA / TRIBO");


        button(
            "📈 Evolução dos Membros",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/tribeStats.js"
                );

            }
        );


        button(
            "👥 Tropas da Tribo",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/tribeMembersTroopCalculator.js"
                );

            }
        );


        button(
            "🔎 Análise de Tribos",
            function () {

                run(
                    "https://twscripts.dev/scripts/tribeStatsTool.js"
                );

            }
        );


        separator("🛡️ DEFESA / INCOMINGS");


        button(
            "🛡️ Filtrar Apoios",
            function () {

                panel.remove();

                $.getScript(
                    "https://shinko-to-kuma.com/scripts/filter_support.js"
                );

            }
        );


        button(
            "❤️ Simulador de Defesa",
            function () {

                run(
                    "https://twscripts.dev/scripts/defenseHealthCheck.js"
                );

            }
        );


        back();
    }


    // =====================================================
    // ATAQUE
    // =====================================================

    function attack() {

        title(
            "⚔️",
            "ATAQUE"
        );


        button(
            "🎯 Planejador Individual",
            function () {

                run(
                    "https://twscripts.dev/scripts/singleVillagePlanner.js"
                );

            }
        );


        button(
            "⚔️ Planejador em Massa",
            function () {

                run(
                    "https://twscripts.dev/scripts/massCommandTimer.js"
                );

            }
        );


        button(
            "📋 Ataques Enviados do Player",
            function () {

                run(
                    "https://twscripts.dev/scripts/getIncsForPlayer.js"
                );

            }
        );


        button(
            "🏚️ Barbs Finder",
            function () {

                run(
                    "https://twscripts.dev/scripts/barbsFinder.js"
                );

            }
        );


        button(
            "✨ Bônus Finder",
            function () {

                run(
                    "https://twscripts.dev/scripts/bonusFinderEvolved.js"
                );

            }
        );


        back();
    }


    // =====================================================
    // DEFESA
    // =====================================================

    function defense() {

        title(
            "🛡️",
            "DEFESA"
        );


        button(
            "🛡️ Filtrar Apoios",
            function () {

                panel.remove();

                $.getScript(
                    "https://shinko-to-kuma.com/scripts/filter_support.js"
                );

            }
        );


        button(
            "📊 Contar / Remover Apoios",
            function () {

                run(
                    "https://twscripts.dev/scripts/supportCounterEvolved.js"
                );

            }
        );


        button(
            "❤️ Simulador de Defesa",
            function () {

                run(
                    "https://twscripts.dev/scripts/defenseHealthCheck.js"
                );

            }
        );


        button(
            "👀 Ver Todos os Ataques",
            function () {

                run(
                    "https://dl.dropbox.com/s/flt8iokmg7pomow/IncomingOpSpotter.js"
                );

            }
        );


        back();
    }


    // =====================================================
    // LIDERANÇA
    // =====================================================

    function leadership() {

        title(
            "👑",
            "LIDERANÇA"
        );


        button(
            "👑 Aristocracia / Overwatch",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/overwatch.js"
                );

            }
        );


        button(
            "📈 Evolução dos Membros",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/tribeStats.js"
                );

            }
        );


        button(
            "👥 Calcular Tropas da Tribo",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/tribeMembersTroopCalculator.js"
                );

            }
        );


        button(
            "🔎 Análise de Tribos",
            function () {

                run(
                    "https://twscripts.dev/scripts/tribeStatsTool.js"
                );

            }
        );


        back();
    }


    // =====================================================
    // ALDEIAS
    // =====================================================

    function villages() {

        title(
            "🏘️",
            "ALDEIAS"
        );


        button(
            "✏️ Renomear Aldeias",
            function () {

                run(
                    "https://dl.dropboxusercontent.com/s/9rpgd3weuj0vp7z/renameVillages.js"
                );

            }
        );


        button(
            "✏️ Renomeador BR",
            function () {

                run(
                    "https://media.innogamescdn.com/com_DS_BR/Scripts/Aprovados/TsalkaponeVillageRenamer.js"
                );

            }
        );


        button(
            "📍 Coletor JJ de Coordenadas",
            function () {

                jjCollectCoords();

            }
        );


        button(
            "🏰 Aldeias da Front",
            function () {

                run(
                    "https://twscripts.dev/scripts/findFrontlineVillages.js"
                );

            }
        );


        button(
            "📂 Contador de Grupos",
            function () {

                run(
                    "https://dl.dropboxusercontent.com/s/ry6d9uu2m0mcxsb/group%20counts.js"
                );

            }
        );


        back();
    }


    // =====================================================
    // RECURSOS
    // =====================================================

    function resources() {

        title(
            "📦",
            "RECURSOS"
        );


        button(
            "🚚 Enviar Recursos",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/res-senderV2.js"
                );

            }
        );


        button(
            "⚖️ Meu Balanceador",
            function () {

                run(
                    "https://dl.dropboxusercontent.com/s/bytvle86lj6230c/resBalancer.js?dl=0"
                );

            }
        );


        button(
            "⚖️ Balanceador BR",
            function () {

                window.settings = {
                    highFarm:23000,
                    lowPoints:2000,
                    builtOutPercentage:0.25,
                    needsMorePercentage:0.85
                };

                run(
                    "https://media.innogamescdn.com/com_DS_BR/Scripts/Aprovados/WarehouseBalancer.js"
                );

            }
        );


        button(
            "👑 Recursos para Nobre",
            function () {

                run(
                    "https://twscripts.dev/scripts/nobleCalculator.js"
                );

            }
        );


        button(
            "🪙 Mint Helper",
            function () {

                run(
                    "https://twscripts.dev/scripts/mintHelper.js"
                );

            }
        );


        button(
            "🌾 Eficiência do Farm",
            function () {

                run(
                    "https://twscripts.dev/scripts/farmingEfficiencyCalculator.js"
                );

            }
        );


        back();
    }


    // =====================================================
    // TROPAS
    // =====================================================

    function troops() {

        title(
            "👥",
            "TROPAS"
        );


        button(
            "📊 Meu Contador de Tropas",
            function () {

                run(
                    "https://dl.dropboxusercontent.com/s/75jut7q397e03e5/troop_counter.js"
                );

            }
        );


        button(
            "📊 Tropas em Casa",
            function () {

                run(
                    "https://twscripts.dev/scripts/countHomeTroops.js"
                );

            }
        );


        button(
            "📊 Contador Alternativo",
            function () {

                run(
                    "https://twscripts.dev/scripts/troopsCounterFixed.js"
                );

            }
        );


        button(
            "📝 Templates de Tropas",
            function () {

                run(
                    "https://twscripts.dev/scripts/troopTemplatesManager.js"
                );

            }
        );


        back();
    }


    // =====================================================
    // INTEL
    // =====================================================

    function intel() {

        title(
            "🔎",
            "INTEL"
        );


        button(
            "🔎 ID Duplicador / Incomings",
            function () {

                window.NOBLE_GAP = 100;

                window.FORMAT =
                    "%unit% %player% %sent%";

                run(
                    "https://twscripts.dev/scripts/incomingsOverview.js"
                );

            }
        );


        button(
            "📑 Filtrar Relatórios",
            function () {

                run(
                    "https://twscripts.dev/scripts/advancedReportFilters.js"
                );

            }
        );


        button(
            "📍 Coletor JJ de Coordenadas",
            function () {

                jjCollectCoords();

            }
        );


        button(
            "🏰 Frontline Villages",
            function () {

                run(
                    "https://twscripts.dev/scripts/findFrontlineVillages.js"
                );

            }
        );


        back();
    }


    // =====================================================
    // UTILITÁRIOS
    // =====================================================

    function utilities() {

        title(
            "🧰",
            "UTILITÁRIOS"
        );


        button(
            "📋 Coletor JJ de Coordenadas",
            function () {

                jjCollectCoords();

            }
        );


        back();
    }


    // =====================================================
    // ARRASTAR MENU
    // =====================================================

    home();

    const header =
        document.getElementById("jjh");

    let sx;
    let sy;
    let left;
    let top;
    let moving = false;


    function start(e) {

        if (
            e.target &&
            e.target.id === "jjx"
        ) {
            return;
        }

        const p =
            e.touches ?
                e.touches[0] :
                e;

        const r =
            panel.getBoundingClientRect();

        sx = p.clientX;
        sy = p.clientY;

        left = r.left;
        top = r.top;

        panel.style.right = "auto";

        moving = true;
    }


    function move(e) {

        if (!moving) {
            return;
        }

        const p =
            e.touches ?
                e.touches[0] :
                e;

        if (e.cancelable) {
            e.preventDefault();
        }

        let newLeft =
            left + p.clientX - sx;

        let newTop =
            top + p.clientY - sy;

        const maxLeft =
            window.innerWidth -
            panel.offsetWidth;

        const maxTop =
            window.innerHeight -
            60;

        newLeft =
            Math.max(
                0,
                Math.min(
                    newLeft,
                    maxLeft
                )
            );

        newTop =
            Math.max(
                0,
                Math.min(
                    newTop,
                    maxTop
                )
            );

        panel.style.left =
            newLeft + "px";

        panel.style.top =
            newTop + "px";
    }


    function end() {
        moving = false;
    }


    header.addEventListener(
        "touchstart",
        start,
        { passive:true }
    );


    header.addEventListener(
        "touchmove",
        move,
        { passive:false }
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