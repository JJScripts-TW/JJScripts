(function () {

    const VERSION = "4.5";

    const CREST =
        "https://raw.githubusercontent.com/JJScripts-TW/JJScripts/main/IMG_8579.jpeg";

    const FALLBACK_LOGO =
        "https://i.imgur.com/QQQqSll.png";

    const COORDS =
        "https://media.innogamescdn.com/com_DS_BR/Scripts/Aprovados/MapCoordsPicker.js";

    const PROFILE_COORDS =
        "https://gistcdn.githack.com/filipemiguel97/a611e6fa1ea7af8f287c037c63a7f2e7/raw/coordExtractor.js";


    // =====================================================
    // FECHA PAINEL SE JÁ ESTIVER ABERTO
    // =====================================================

    const old = document.getElementById("jjm");

    if (old) {
        old.remove();
        return;
    }


    const gold = "#d8aa45";
    const goldLight = "#f0c65d";


    // =====================================================
    // PAINEL
    // =====================================================

    const panel = document.createElement("div");

    panel.id = "jjm";

    panel.style.cssText = `
        position:fixed;
        z-index:999999;
        top:55px;
        right:10px;

        width:385px;
        max-width:94vw;
        max-height:88vh;

        overflow:auto;
        box-sizing:border-box;

        background:
            radial-gradient(
                circle at 85% 25%,
                rgba(216,170,69,.10),
                transparent 35%
            ),
            linear-gradient(
                145deg,
                #17191d 0%,
                #08090c 52%,
                #121419 100%
            );

        border:1px solid #8a6728;
        border-radius:20px;

        color:#eee;

        font-family:
            -apple-system,
            BlinkMacSystemFont,
            Verdana,
            Arial;

        box-shadow:
            0 18px 55px rgba(0,0,0,.78),
            0 0 20px rgba(216,170,69,.08);
    `;


    panel.innerHTML = `

        <div style="
            position:absolute;
            inset:0;
            overflow:hidden;
            pointer-events:none;
            border-radius:20px;
            z-index:0;
        ">

            <img
                id="jj-watermark"
                src="${CREST}"
                style="
                    position:absolute;
                    width:260px;
                    height:260px;
                    right:-95px;
                    top:210px;
                    object-fit:cover;
                    border-radius:50%;
                    opacity:.08;
                    filter:brightness(.65);
                "
            >

            <div style="
                position:absolute;
                width:470px;
                height:50px;
                right:-175px;
                bottom:55px;
                transform:rotate(-43deg);

                background:
                    linear-gradient(
                        180deg,
                        #191919,
                        #030303,
                        #141414
                    );

                border-bottom:
                    1px solid rgba(216,170,69,.28);

                opacity:.65;
            "></div>

        </div>


        <div id="jjh" style="
            position:relative;
            z-index:3;

            display:flex;
            align-items:center;

            min-height:98px;
            padding:11px 14px;

            box-sizing:border-box;

            background:
                radial-gradient(
                    circle at 15% 35%,
                    rgba(216,170,69,.14),
                    transparent 32%
                ),
                linear-gradient(
                    135deg,
                    #191b1f,
                    #090a0c 70%
                );

            border-radius:19px 19px 0 0;

            border-bottom:
                1px solid rgba(216,170,69,.5);

            touch-action:none;
        ">


            <div style="
                width:72px;
                height:72px;
                flex:none;

                display:flex;
                align-items:center;
                justify-content:center;

                border-radius:50%;

                background:#050607;

                border:
                    1px solid rgba(216,170,69,.7);

                box-shadow:
                    0 0 18px rgba(216,170,69,.13);

                overflow:hidden;
            ">

                <img
                    id="jj-logo"
                    src="${CREST}"
                    style="
                        width:68px;
                        height:68px;
                        object-fit:cover;
                        border-radius:50%;
                    "
                >

            </div>


            <div style="
                flex:1;
                text-align:center;
                padding:0 28px 0 8px;
            ">

                <div style="
                    color:#f1c75d;
                    font-size:24px;
                    font-weight:900;
                    letter-spacing:1px;
                    text-shadow:0 2px 2px #000;
                ">
                    JJ SCRIPTS
                </div>

                <div style="
                    color:#bbb;
                    font-size:8px;
                    font-weight:700;
                    letter-spacing:2.2px;
                    margin-top:4px;
                ">
                    COMMAND CENTER
                </div>

                <div style="
                    color:#d8aa45;
                    font-size:10px;
                    font-weight:800;
                    margin-top:5px;
                ">
                    ── v${VERSION} ──
                </div>

            </div>


            <span id="jjx" style="
                position:absolute;
                right:10px;
                top:10px;

                display:flex;
                align-items:center;
                justify-content:center;

                width:30px;
                height:30px;

                color:#ddd;
                font-size:17px;

                border:
                    1px solid rgba(216,170,69,.45);

                border-radius:8px;

                background:#111318;
                cursor:pointer;
            ">
                ✕
            </span>

        </div>


        <div
            id="jjc"
            style="
                position:relative;
                z-index:2;
                padding:12px;
            "
        ></div>


        <div style="
            position:relative;
            z-index:2;

            padding:2px 12px 12px;

            text-align:center;
            color:#9c7939;

            font-size:8px;
            font-weight:700;
            letter-spacing:1.2px;
        ">
            ── DISCIPLINA • ESTRATÉGIA • UNIÃO ──
        </div>
    `;


    document.body.appendChild(panel);


    const content =
        document.getElementById("jjc");

    const logo =
        document.getElementById("jj-logo");

    const watermark =
        document.getElementById("jj-watermark");


    logo.onerror = function () {
        this.onerror = null;
        this.src = FALLBACK_LOGO;
    };


    watermark.onerror = function () {
        this.onerror = null;
        this.src = FALLBACK_LOGO;
    };


    document.getElementById("jjx").onclick = function (e) {

        e.preventDefault();
        e.stopPropagation();

        panel.remove();
    };


    // =====================================================
    // CARREGADOR
    // =====================================================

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


    // =====================================================
    // BOTÕES INTERNOS
    // =====================================================

    function button(name, fn) {

        const b =
            document.createElement("button");

        b.innerHTML = name;

        b.style.cssText = `
            box-sizing:border-box;

            width:100%;
            min-height:47px;

            padding:9px;
            margin:2px 0;

            background:
                linear-gradient(
                    145deg,
                    rgba(31,34,40,.96),
                    rgba(15,17,21,.97)
                );

            border:
                1px solid rgba(120,94,37,.72);

            border-radius:11px;

            color:#eee;

            font-size:11px;
            font-weight:600;

            box-shadow:
                0 3px 7px rgba(0,0,0,.34),
                inset 0 1px 0 rgba(255,255,255,.025);

            text-shadow:
                0 1px 1px #000;

            cursor:pointer;
        `;


        b.onclick = function (e) {

            e.preventDefault();
            e.stopPropagation();

            fn();
        };


        content.appendChild(b);
    }


    // =====================================================
    // TÍTULO
    // =====================================================

    function title(icon, name, subtitle) {

        content.innerHTML = `

            <div style="
                text-align:left;
                margin:2px 3px 10px;
                padding:8px 9px;

                border-radius:10px;

                background:
                    linear-gradient(
                        90deg,
                        rgba(216,170,69,.08),
                        transparent
                    );

                border-left:
                    2px solid ${gold};
            ">

                <div style="
                    color:${goldLight};
                    font-size:16px;
                    font-weight:800;
                ">
                    ${icon} ${name}
                </div>

                <div style="
                    color:#777;
                    font-size:8px;
                    margin-top:3px;
                    letter-spacing:.7px;
                ">
                    ${subtitle || "JJ SCRIPTS • COMMAND CENTER"}
                </div>

            </div>
        `;
    }


    function separator(text) {

        const d =
            document.createElement("div");

        d.innerHTML = text;

        d.style.cssText = `
            color:#9f7b37;
            font-size:9px;
            font-weight:800;
            letter-spacing:1px;
            margin:13px 5px 5px;
            text-align:left;
        `;

        content.appendChild(d);
    }


    function back() {

        const b =
            document.createElement("button");

        b.innerHTML =
            "‹ MENU PRINCIPAL";

        b.style.cssText = `
            width:100%;
            box-sizing:border-box;

            margin-top:10px;
            padding:10px;

            background:#101216;

            border:
                1px solid rgba(216,170,69,.32);

            border-radius:10px;

            color:#aaa;
            font-weight:700;

            cursor:pointer;
        `;


        b.onclick = function (e) {

            e.preventDefault();
            e.stopPropagation();

            setTimeout(home, 0);
        };


        content.appendChild(b);
    }


    // =====================================================
    // HOME
    // =====================================================

    function home() {

        content.innerHTML = `

            <div id="jjgrid" style="
                display:grid;

                grid-template-columns:
                    repeat(2,minmax(0,1fr));

                gap:7px;

                width:100%;

                box-sizing:border-box;
            "></div>
        `;


        const grid =
            document.getElementById("jjgrid");


        function menuButton(icon, name, fn, full = false) {

            const b =
                document.createElement("button");


            b.innerHTML = `

                <span style="
                    display:block;
                    font-size:23px;
                    line-height:25px;
                    margin-bottom:4px;
                ">
                    ${icon}
                </span>

                <span style="
                    font-size:10px;
                    font-weight:800;
                ">
                    ${name}
                </span>
            `;


            b.style.cssText = `
                box-sizing:border-box;

                grid-column:
                    ${full ? "1 / -1" : "auto"};

                width:100%;

                height:
                    ${full ? "55px" : "70px"};

                padding:6px 4px;
                margin:0;

                background:
                    linear-gradient(
                        145deg,
                        #202329,
                        #0d0f12
                    );

                border:
                    1px solid rgba(216,170,69,.65);

                border-radius:10px;

                color:#eee;

                box-shadow:
                    0 4px 10px rgba(0,0,0,.38),
                    inset 0 1px 0 rgba(255,255,255,.04);

                text-align:center;

                cursor:pointer;
            `;


            // CORREÇÃO DO CLIQUE DUPLO / PRIMEIRO SCRIPT
            b.onclick = function (e) {

                e.preventDefault();
                e.stopPropagation();

                setTimeout(function () {
                    fn();
                }, 0);

            };


            grid.appendChild(b);
        }


        menuButton("🎯", "CENTRAL OP", opCenter);

        menuButton("⚔️", "ATAQUE", attack);

        menuButton("🛡️", "DEFESA", defense);

        menuButton("👑", "LÍDER", leadership);

        menuButton("🏘️", "ALDEIAS", villages);

        menuButton("📦", "RECURSOS", resources);

        menuButton("👥", "TROPAS", troops);

        menuButton("🔎", "INTEL", intel);

        menuButton("🧰", "UTILITÁRIOS", utilities);

        menuButton("⚙️", "CONFIG", config);

        menuButton(
            "⌛",
            "CARREGANDO...",
            function () {

                alert(
                    "JJ Scripts\n\n" +
                    "Novas ferramentas em breve."
                );

            },
            true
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


        button(
            "🎭 FakeScript Generator",
            function () {

                run(
                    "https://twscripts.dev/scripts/fakeScriptGenerator.js"
                );

            }
        );


        separator("🗺️ MAPA / COORDENADAS");


        button(
            "📍 Coletor de Coordenadas",
            function () {

                run(COORDS);

            }
        );


        button(
            "👤 Coletor de Coordenadas | PERFIL",
            function () {

                run(PROFILE_COORDS);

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


        button(
            "🗼 Watchtower Plotter",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/watchTower.js"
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


        separator("👑 TRIBO");


        button(
            "👑 Overwatch",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/overwatch.js"
                );

            }
        );


        button(
            "👥 Calculadora da Tribo",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/tribeMembersTroopCalculator.js"
                );

            }
        );


        button(
            "📈 Tribe Stats",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/tribeStats.js"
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
            "⚔️ Planejador em Massa 2",
            function () {

                run(
                    "https://twscripts.dev/scripts/massAttackPlanner.js"
                );

            }
        );


        button(
            "🎭 FakeScript Generator",
            function () {

                run(
                    "https://twscripts.dev/scripts/fakeScriptGenerator.js"
                );

            }
        );


        button(
            "📤 Ataques Enviados",
            function () {

                run(
                    "https://twscripts.dev/scripts/getIncsForPlayer.js"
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
            "🛡️ Filtrar Suporte",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/filter_support.js"
                );

            }
        );


        button(
            "🎯 SingleSnipe",
            function () {

                run(
                    "https://twscripts.dev/scripts/singleVillageSnipe.js"
                );

            }
        );


        button(
            "📦 Apoio em Massa",
            function () {

                window.heavyCav = 4;

                run(
                    "https://dl.dropboxusercontent.com/s/idwa7mmpn6nxl3l/supportSender.js?dl=0"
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
            "❤️ Calculadora de Defesa",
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
            "👑 Overwatch",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/overwatch.js"
                );

            }
        );


        button(
            "👥 Calculadora da Tribo",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/tribeMembersTroopCalculator.js"
                );

            }
        );


        button(
            "📈 Tribe Stats",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/tribeStats.js"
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
            "📍 Coletor de Coordenadas",
            function () {

                run(COORDS);

            }
        );


        button(
            "👤 Coletor de Coordenadas | PERFIL",
            function () {

                run(PROFILE_COORDS);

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
            "🏚️ Buscar Aldeias Bárbaras",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/map_filterTWSophie.js"
                );

            }
        );


        button(
            "✨ Buscar Aldeias Bônus",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/findBonus.js"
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


        separator("🚚 RECURSOS");


        button(
            "🚚 Enviar Recursos",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/res-senderV2.js"
                );

            }
        );


        button(
            "🏗️ Recursos Construção",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/requestScript.js"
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


        separator("🌾 COLETA");


        button(
            "🌾 Coleta em Massa",
            function () {

                window.premiumBtnEnabled = false;

                run(
                    "https://shinko-to-kuma.com/scripts/massScavenge.js"
                );

            }
        );


        button(
            "🗺️ Coleta Overview",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/scavengingOverview.js"
                );

            }
        );


        button(
            "🏘️ Coleta Single Aldeia",
            function () {

                window.premiumBtnEnabled = false;

                run(
                    "https://shinko-to-kuma.com/scripts/scavengingFinal.js"
                );

            }
        );


        separator("🪙 OUTROS");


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
            "📊 Contador de Tropas",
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
            "📍 Coletor de Coordenadas",
            function () {

                run(COORDS);

            }
        );


        button(
            "👤 Coletor de Coordenadas | PERFIL",
            function () {

                run(PROFILE_COORDS);

            }
        );


        button(
            "🗼 Watchtower Plotter",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/watchTower.js"
                );

            }
        );


        button(
            "🏚️ Buscar Aldeias Bárbaras",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/map_filterTWSophie.js"
                );

            }
        );


        button(
            "✨ Buscar Aldeias Bônus",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/findBonus.js"
                );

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
            "📝 Notas",
            function () {

                run(
                    "https://media.innogamescdn.com/com_DS_BR/Scripts/Aprovados/AutoNotesFromReports.js"
                );

            }
        );


        button(
            "📜 PP Logs",
            function () {

                run(
                    "https://shinko-to-kuma.com/scripts/log.js"
                );

            }
        );


        button(
            "📍 Coletor de Coordenadas",
            function () {

                run(COORDS);

            }
        );


        button(
            "👤 Coletor de Coordenadas | PERFIL",
            function () {

                run(PROFILE_COORDS);

            }
        );


        back();
    }


    // =====================================================
    // CONFIG
    // =====================================================

    function config() {

        title(
            "⚙️",
            "CONFIG",
            "JJ SCRIPTS • CONFIGURAÇÕES"
        );


        button(
            "ℹ️ Informações",
            function () {

                alert(
                    "JJ Scripts v" +
                    VERSION +
                    "\n\nCommand Center"
                );

            }
        );


        back();
    }


    // =====================================================
    // INICIAR
    // =====================================================

    home();


    // =====================================================
    // ARRASTAR PAINEL
    // =====================================================

    const header =
        document.getElementById("jjh");


    let sx = 0;
    let sy = 0;

    let initialLeft = 0;
    let initialTop = 0;

    let dragCandidate = false;
    let moving = false;

    const DRAG_THRESHOLD = 6;


    function getPoint(e) {

        if (
            e.touches &&
            e.touches.length
        ) {

            return e.touches[0];

        }


        if (
            e.changedTouches &&
            e.changedTouches.length
        ) {

            return e.changedTouches[0];

        }


        return e;
    }


    function start(e) {

        if (
            e.target &&
            e.target.closest &&
            e.target.closest("#jjx")
        ) {

            return;

        }


        const p =
            getPoint(e);

        const r =
            panel.getBoundingClientRect();


        sx =
            p.clientX;

        sy =
            p.clientY;

        initialLeft =
            r.left;

        initialTop =
            r.top;

        dragCandidate =
            true;

        moving =
            false;
    }


    function move(e) {

        if (!dragCandidate) {
            return;
        }


        const p =
            getPoint(e);

        const dx =
            p.clientX - sx;

        const dy =
            p.clientY - sy;


        if (!moving) {

            if (
                Math.abs(dx) < DRAG_THRESHOLD &&
                Math.abs(dy) < DRAG_THRESHOLD
            ) {

                return;

            }


            panel.style.left =
                initialLeft + "px";

            panel.style.top =
                initialTop + "px";

            panel.style.right =
                "auto";

            moving =
                true;
        }


        if (e.cancelable) {
            e.preventDefault();
        }


        let newLeft =
            initialLeft + dx;

        let newTop =
            initialTop + dy;


        const maxLeft =
            Math.max(
                0,
                window.innerWidth -
                panel.offsetWidth
            );


        const maxTop =
            Math.max(
                0,
                window.innerHeight -
                55
            );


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

        dragCandidate =
            false;

        moving =
            false;
    }


    header.addEventListener(
        "touchstart",
        start,
        {
            passive:true
        }
    );


    header.addEventListener(
        "touchmove",
        move,
        {
            passive:false
        }
    );


    header.addEventListener(
        "touchend",
        end,
        {
            passive:true
        }
    );


    header.addEventListener(
        "touchcancel",
        end,
        {
            passive:true
        }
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