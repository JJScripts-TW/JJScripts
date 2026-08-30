(function () {

    const VERSION = "4.2";

    const CREST =
        "https://raw.githubusercontent.com/JJScripts-TW/JJScripts/main/IMG_8579.jpeg";

    const FALLBACK_LOGO =
        "https://i.imgur.com/QQQqSll.png";


    const old = document.getElementById("jjm");

    if (old) {
        old.remove();
        return;
    }


    const gold = "#d8aa45";
    const goldLight = "#f1c75d";
    const goldDark = "#765b28";

    const card = "#15181d";
    const line = "#60491f";


    // =====================================================
    // PAINEL PRINCIPAL
    // =====================================================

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

        box-sizing:border-box;

        background:
            radial-gradient(
                circle at 85% 15%,
                rgba(216,170,69,.12),
                transparent 27%
            ),
            radial-gradient(
                circle at 15% 85%,
                rgba(216,170,69,.07),
                transparent 31%
            ),
            repeating-linear-gradient(
                135deg,
                rgba(255,255,255,.016) 0px,
                rgba(255,255,255,.016) 1px,
                transparent 1px,
                transparent 7px
            ),
            linear-gradient(
                145deg,
                #16181c 0%,
                #08090b 46%,
                #111318 100%
            );

        border:1px solid ${goldDark};
        border-radius:18px;

        color:#eee;

        font-family:
            -apple-system,
            BlinkMacSystemFont,
            Verdana,
            Arial,
            sans-serif;

        box-shadow:
            0 16px 55px rgba(0,0,0,.78),
            0 0 0 1px rgba(216,170,69,.08),
            inset 0 0 45px rgba(255,255,255,.015);

        -webkit-overflow-scrolling:touch;
    `;


    panel.innerHTML = `

        <div style="
            position:absolute;
            inset:0;
            overflow:hidden;
            pointer-events:none;
            border-radius:18px;
            z-index:0;
        ">

            <div style="
                position:absolute;

                width:260px;
                height:260px;

                right:-110px;
                top:125px;

                border-radius:50%;

                border:1px solid rgba(216,170,69,.09);

                box-shadow:
                    0 0 70px rgba(216,170,69,.04);
            "></div>


            <img
                id="jj-watermark"
                src="${CREST}"
                style="
                    position:absolute;

                    width:245px;
                    height:245px;

                    right:-72px;
                    top:145px;

                    object-fit:contain;

                    opacity:.095;

                    filter:
                        saturate(.75)
                        brightness(.8);

                    transform:rotate(-7deg);
                "
            >


            <div style="
                position:absolute;

                width:420px;
                height:45px;

                right:-150px;
                bottom:42px;

                transform:rotate(-42deg);

                background:
                    repeating-linear-gradient(
                        0deg,
                        rgba(255,255,255,.025) 0px,
                        rgba(255,255,255,.025) 1px,
                        transparent 1px,
                        transparent 4px
                    ),
                    linear-gradient(
                        180deg,
                        #171717,
                        #050505 50%,
                        #151515
                    );

                border-top:
                    1px solid rgba(255,255,255,.09);

                border-bottom:
                    1px solid rgba(216,170,69,.22);

                opacity:.55;
            "></div>

        </div>


        <div id="jjh" style="
            position:relative;
            z-index:3;

            display:flex;
            align-items:center;

            min-height:66px;

            padding:10px 11px;

            box-sizing:border-box;

            background:
                radial-gradient(
                    circle at 15% 30%,
                    rgba(216,170,69,.14),
                    transparent 31%
                ),
                linear-gradient(
                    135deg,
                    #201b10,
                    #101216 60%,
                    #08090b
                );

            border-radius:17px 17px 0 0;

            border-bottom:
                1px solid rgba(216,170,69,.42);

            touch-action:none;

            cursor:move;
        ">


            <div style="
                width:54px;
                height:54px;

                flex:none;

                display:flex;

                align-items:center;
                justify-content:center;

                margin-right:10px;

                border-radius:50%;

                border:
                    1px solid rgba(216,170,69,.55);

                background:#08090b;

                box-shadow:
                    0 0 15px rgba(216,170,69,.12);
            ">

                <img
                    id="jj-logo"
                    src="${CREST}"
                    style="
                        width:50px;
                        height:50px;

                        object-fit:cover;

                        border-radius:50%;
                    "
                >

            </div>


            <div style="
                text-align:left;
                flex:1;
                min-width:0;
            ">

                <div style="
                    font-size:19px;

                    font-weight:900;

                    color:${goldLight};

                    letter-spacing:.8px;

                    text-shadow:
                        0 1px 0 #000,
                        0 0 9px rgba(216,170,69,.12);
                ">
                    JJ SCRIPTS
                </div>


                <div style="
                    font-size:8px;

                    color:#b8b8b8;

                    letter-spacing:1.55px;

                    margin-top:1px;
                ">

                    COMMAND CENTER

                    <span style="color:${gold}">
                        • v${VERSION}
                    </span>

                </div>

            </div>


            <span id="jjx" style="
                display:flex;

                align-items:center;
                justify-content:center;

                width:33px;
                height:33px;

                box-sizing:border-box;

                margin-left:5px;

                font-size:19px;

                color:#ddd;

                border:
                    1px solid rgba(216,170,69,.35);

                border-radius:9px;

                background:
                    linear-gradient(
                        180deg,
                        #1d1e21,
                        #0d0e11
                    );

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

            padding:0 12px 12px;

            text-align:center;
        ">

            <div style="
                display:flex;

                align-items:center;
                justify-content:center;

                gap:8px;

                color:#9b7a37;

                font-size:8px;

                letter-spacing:1.45px;
            ">

                <span style="
                    flex:1;
                    height:1px;
                    max-width:35px;

                    background:
                        linear-gradient(
                            90deg,
                            transparent,
                            ${gold}
                        );
                "></span>


                DISCIPLINA • ESTRATÉGIA • UNIÃO


                <span style="
                    flex:1;
                    height:1px;
                    max-width:35px;

                    background:
                        linear-gradient(
                            90deg,
                            ${gold},
                            transparent
                        );
                "></span>

            </div>

        </div>
    `;


    document.body.appendChild(panel);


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


    let content =
        document.getElementById("jjc");


    document.getElementById("jjx").onclick =
        function () {

            panel.remove();

        };


    // =====================================================
    // FUNÇÕES PRINCIPAIS
    // =====================================================

    function button(name, fn, half = false) {

        const b =
            document.createElement("button");


        b.innerHTML = name;


        b.style.cssText = `
            box-sizing:border-box;

            width:
                ${half
                    ? "calc(50% - 4px)"
                    : "100%"};

            min-height:49px;

            padding:9px;

            margin:2px;

            background:
                linear-gradient(
                    145deg,
                    rgba(31,34,40,.96),
                    rgba(15,17,21,.97)
                );

            border:
                1px solid rgba(120,91,37,.72);

            border-radius:11px;

            color:#eee;

            font-size:12px;

            font-weight:600;

            box-shadow:
                0 3px 7px rgba(0,0,0,.34),
                inset 0 1px 0 rgba(255,255,255,.025);

            text-shadow:
                0 1px 1px #000;

            cursor:pointer;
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

                padding:8px 9px;

                border-radius:9px;

                background:
                    linear-gradient(
                        90deg,
                        rgba(216,170,69,.10),
                        transparent
                    );

                border-left:2px solid ${gold};
            ">

                <div style="
                    font-size:16px;

                    font-weight:800;

                    color:${goldLight};
                ">

                    ${icon} ${name}

                </div>


                <div style="
                    font-size:9px;

                    color:#808289;

                    margin-top:3px;
                ">

                    ${
                        subtitle ||
                        "JJ SCRIPTS • COMMAND CENTER"
                    }

                </div>

            </div>
        `;
    }


    function separator(text) {

        const d =
            document.createElement("div");


        d.innerHTML = text;


        d.style.cssText = `
            color:#ae8b45;

            font-size:9px;

            font-weight:bold;

            letter-spacing:1px;

            margin:11px 5px 5px;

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

            padding:10px;

            margin-top:10px;

            background:
                linear-gradient(
                    180deg,
                    #181a1e,
                    #0e0f12
                );

            border:
                1px solid rgba(216,170,69,.25);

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

        const text =
            document.body.innerText || "";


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


        win.id =
            "jj-coords-window";


        win.style.cssText = `
            position:fixed;

            z-index:1000001;

            top:50%;
            left:50%;

            transform:
                translate(-50%,-50%);

            width:88%;

            max-width:430px;

            background:
                linear-gradient(
                    145deg,
                    #181a1f,
                    #090a0c
                );

            border:
                1px solid ${gold};

            border-radius:15px;

            padding:14px;

            box-shadow:
                0 15px 50px rgba(0,0,0,.8);

            color:#eee;
        `;


        win.innerHTML = `

            <div style="
                color:${goldLight};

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
                ${coords.length}
                coordenadas encontradas
            </div>


            <textarea
                id="jj-coords-text"
                style="
                    box-sizing:border-box;

                    width:100%;

                    height:190px;

                    resize:none;

                    background:#08090b;

                    color:#fff;

                    border:
                        1px solid #554421;

                    border-radius:9px;

                    padding:10px;

                    font-size:14px;
                "
            >${coords.join(" ")}</textarea>


            <div style="
                display:flex;

                gap:7px;

                margin-top:9px;
            ">

                <button
                    id="jj-copy-coords"
                    style="
                        flex:1;

                        padding:11px;

                        border:
                            1px solid #9a772f;

                        border-radius:9px;

                        background:${gold};

                        color:#111;

                        font-weight:800;
                    "
                >
                    COPIAR
                </button>


                <button
                    id="jj-close-coords"
                    style="
                        flex:1;

                        padding:11px;

                        border:
                            1px solid #444;

                        border-radius:9px;

                        background:#202126;

                        color:#ddd;

                        font-weight:800;
                    "
                >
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
    // MENU PRINCIPAL
    // =====================================================

    function home() {

        content.innerHTML = `

            <div style="
                text-align:left;

                margin:0 3px 12px;
            ">

                <b style="
                    color:${goldLight};

                    font-size:14px;
                ">
                    CENTRAL DE FERRAMENTAS
                </b>

                <br>

                <span style="
                    font-size:9px;

                    color:#74767d;
                ">
                    Selecione uma categoria
                </span>

            </div>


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


        function menuButton(name, fn) {

            const b =
                document.createElement("button");


            b.innerHTML = name;


            b.style.cssText = `
                box-sizing:border-box;

                width:100%;

                min-width:0;

                height:64px;

                padding:7px 4px;

                margin:0;

                background:
                    radial-gradient(
                        circle at 25% 10%,
                        rgba(255,255,255,.035),
                        transparent 45%
                    ),
                    linear-gradient(
                        145deg,
                        rgba(31,34,40,.97),
                        rgba(13,15,18,.98)
                    );

                border:
                    1px solid rgba(111,84,34,.82);

                border-radius:11px;

                color:#eee;

                font-size:11px;

                font-weight:700;

                line-height:18px;

                box-shadow:
                    0 4px 9px rgba(0,0,0,.38);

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
            jjCollectCoords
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

        title("⚔️", "ATAQUE");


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

        title("🛡️", "DEFESA");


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

        title("👑", "LIDERANÇA");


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

        title("🏘️", "ALDEIAS");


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
            jjCollectCoords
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

        title("📦", "RECURSOS");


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

        title("👥", "TROPAS");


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

        title("🔎", "INTEL");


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
            jjCollectCoords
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
            jjCollectCoords
        );


        back();
    }


    // =====================================================
    // ABRIR MENU
    // =====================================================

    home();


    // =====================================================
    // ARRASTAR MENU - CORREÇÃO v4.2
    // =====================================================

    const header =
        document.getElementById("jjh");


    let sx = 0;
    let sy = 0;

    let initialLeft = 0;
    let initialTop = 0;

    let dragCandidate = false;
    let moving = false;


    const DRAG_THRESHOLD = 5;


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
            (
                e.target.id === "jjx" ||
                e.target.closest("#jjx")
            )
        ) {

            return;

        }


        const p =
            getPoint(e);


        const r =
            panel.getBoundingClientRect();


        sx = p.clientX;
        sy = p.clientY;


        initialLeft = r.left;
        initialTop = r.top;


        dragCandidate = true;

        moving = false;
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
                Math.abs(dx) <
                    DRAG_THRESHOLD &&
                Math.abs(dy) <
                    DRAG_THRESHOLD
            ) {

                return;

            }


            panel.style.left =
                initialLeft + "px";


            panel.style.top =
                initialTop + "px";


            panel.style.right =
                "auto";


            moving = true;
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

        dragCandidate = false;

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
        end,
        { passive:true }
    );


    header.addEventListener(
        "touchcancel",
        end,
        { passive:true }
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
