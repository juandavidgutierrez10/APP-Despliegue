/*
 * UT1 · Documentación, control de versiones e integración continua
 * Contenido de la unidad. Cómo editarlo: ver GUIA_PROFESOR.md
 */
DAW.unidad({
  id: "ut1",
  secciones: [

    /* =====================================================================
       1. CONTROL DE VERSIONES Y GIT
       ===================================================================== */
    {
      id: "git",
      titulo: "El control de versiones y Git",
      objetivos: [
        "Explicar para qué sirve un sistema de control de versiones.",
        "Comparar sistemas centralizados y distribuidos.",
        "Definir repositorio, commit, hash, rama, HEAD, directorio de trabajo, área de preparación y remoto.",
        "Seguir los estados de un archivo: sin seguimiento, modificado, preparado y confirmado.",
        "Configurar Git en un equipo."
      ],
      claves: ["Control de versiones: recuperar versiones, saber quién cambió qué y trabajar en paralelo", "Centralizado (Subversion) frente a distribuido (Git)", "Repositorio, commit, hash SHA-1, rama, HEAD, directorio de trabajo, área de preparación (staging), remoto (origin)", "Estados: sin seguimiento (untracked), modificado, preparado (staged), confirmado", "git config --global user.name / user.email / init.defaultBranch"],
      bloques: [
        { t: "md", md: [
          "Imagina el código de la web de Náutica Bahía en una carpeta compartida por tres personas. Ana cambia el horario en `index.html`; a la vez, Luis cambia el teléfono en el mismo archivo y guarda después: el cambio de Ana desaparece. Una semana más tarde la web falla y nadie sabe qué se tocó ni cómo volver a la versión que funcionaba. Y alguien tiene en su escritorio `index_final_v2_BUENO.html`.",
          "Un **sistema de control de versiones** resuelve todo eso: registra los cambios de un conjunto de archivos a lo largo del tiempo, permite **recuperar cualquier versión anterior**, saber **quién cambió qué y por qué**, y que **varias personas trabajen a la vez** sin pisarse."
        ] },
        { t: "h", txt: "Centralizados y distribuidos" },
        { t: "tabla", cab: ["", "Centralizado (Subversion, CVS)", "Distribuido (Git, Mercurial)"], filas: [
          ["**Historial**", "Solo en el servidor.", "Cada persona tiene una copia completa."],
          ["**Sin conexión**", "Casi nada: cada operación consulta el servidor.", "Se puede trabajar y hacer commits sin red."],
          ["**Si el servidor falla**", "Se pierde el acceso al historial.", "Cualquier copia sirve para recuperarlo."],
          ["**Ramas**", "Costosas; se usan poco.", "Baratas y rápidas; se usan constantemente."]
        ] },
        { t: "md", md: "Git lo creó **Linus Torvalds en 2005** para gestionar el desarrollo del núcleo Linux, cuando el programa que usaban dejó de ser gratuito. Hoy es, con diferencia, el sistema más utilizado." },
        { t: "test", p: "Estás en un tren sin cobertura. ¿Puedes hacer commits con Git?", o: ["No: Git necesita conexión con GitHub", "Sí: Git es distribuido y tienes el historial completo en tu equipo; ya lo subirás con push", "Solo si el repositorio es público", "Solo con Subversion"], c: 1 },
        { t: "h", txt: "Conceptos clave" },
        { t: "tabla", cab: ["Concepto", "Qué es"], filas: [
          ["**Repositorio**", "La carpeta del proyecto más su historial completo, guardado en la subcarpeta oculta `.git`."],
          ["**Commit**", "Una «foto» del proyecto en un momento dado, con autor, fecha, mensaje y un enlace al commit anterior."],
          ["**Hash**", "El identificador de cada commit: 40 caracteres hexadecimales calculados con SHA-1 a partir de su contenido (`a3f9c2e…`). Suelen bastar los 7 primeros. Si cambia un solo byte, cambia el hash."],
          ["**Rama**", "Una línea de desarrollo independiente. Técnicamente, una etiqueta móvil que apunta a un commit."],
          ["**HEAD**", "Indica en qué rama (y en qué commit) estás trabajando ahora."],
          ["**Directorio de trabajo**", "Los archivos tal como los ves y editas."],
          ["**Área de preparación**", "También *staging area* o índice: los cambios elegidos para el próximo commit."],
          ["**Remoto**", "Una copia del repositorio en otro sitio, normalmente GitHub (por convención, `origin`)."]
        ] },
        { t: "relacionar", p: "Relaciona cada concepto con su definición:", pares: [
          ["Commit", "Una foto del proyecto con autor, fecha y mensaje"],
          ["Hash", "Identificador único calculado a partir del contenido"],
          ["HEAD", "Dónde estás trabajando ahora mismo"],
          ["Área de preparación", "Los cambios elegidos para el próximo commit"],
          ["Remoto", "Una copia del repositorio en otro sitio, como GitHub"]
        ] },
        { t: "h", txt: "Los estados de un archivo" },
        { t: "flujo", nodos: [{ b: "Sin seguimiento", s: "untracked" }, { b: "Preparado", s: "staged", hl: true }, { b: "Confirmado", s: "committed" }, { b: "Modificado", s: "modified" }], flechas: ["git add", "git commit", "editar"], pie: "Y desde «modificado», git add lo devuelve a «preparado». git status te dice en qué estado está cada archivo." },
        { t: "md", md: "Un archivo **nuevo** empieza **sin seguimiento**: Git no lo controla hasta que lo añades, y entonces pasa directamente a **preparado**. Cuando editas un archivo ya confirmado, pasa a **modificado**; con `git add` queda **preparado**, y con `git commit`, **confirmado**. El área de preparación existe para que **elijas** qué cambios van juntos en cada commit." },
        { t: "ordenar", p: "Creas `contacto.html` en un repositorio. Ordena los estados por los que pasa hasta quedar guardado en el historial:", items: ["Sin seguimiento (acabas de crearlo)", "Preparado (tras `git add contacto.html`)", "Confirmado (tras `git commit`)"] },
        { t: "test", p: "Partes de un repositorio limpio. Modificas `index.html`, haces `git add index.html` y lo vuelves a modificar. ¿Qué muestra `git status` para `index.html`?", o: ["Solo «preparado»", "Solo «modificado»", "Aparece dos veces: con cambios preparados y con cambios sin preparar", "Confirmado"], c: 2, e: "El `git add` preparó la versión de ese momento. La segunda modificación todavía no está preparada: si haces commit ahora, solo entra la primera." },
        { t: "h", txt: "Configuración inicial" },
        { t: "md", md: "Una vez por equipo, Git necesita saber quién eres (aparecerá en cada commit):" },
        { t: "code", titulo: "Git Bash", code: `$ git config --global user.name "Nombre Apellido"
$ git config --global user.email "tu_correo@ejemplo.com"
$ git config --global init.defaultBranch main
$ git config --global core.editor "code --wait"
$ git config --global --list          # comprobar` },
        { t: "practica", titulo: "Tu identidad y los estados de un archivo", objetivo: "Configurar Git y ver con tus ojos cómo un archivo pasa por todos los estados.",
          antes: "Git instalado (Git Bash). Trabaja en una carpeta de pruebas, por ejemplo `~/Documents/ut1-estados`.",
          pasos: [
            { md: "Configura tu identidad (con tus datos) y compruébala:", cmd: "$ git config --global user.name \"Tu Nombre\"\n$ git config --global user.email \"tu_correo@ejemplo.com\"\n$ git config --global init.defaultBranch main\n$ git config --global --list" },
            { md: "Crea un repositorio y un primer commit:", cmd: "$ mkdir -p ~/Documents/ut1-estados && cd ~/Documents/ut1-estados\n$ git init\n$ echo '<h1>Náutica Bahía</h1>' > a.txt\n$ git add a.txt\n$ git commit -m \"docs: añade a.txt\"" },
            { md: "Ahora **predice** antes de ejecutar cada `git status`: ¿en qué estado estarán `a.txt` y `b.txt`?", cmd: "$ echo 'nuevo' > b.txt\n$ git status\n$ echo 'cambio' >> a.txt\n$ git status\n$ git add a.txt\n$ git status\n$ echo 'otro cambio' >> a.txt\n$ git status" },
            { md: "Mira qué cambios están preparados y cuáles no:", cmd: "$ git diff\n$ git diff --staged" },
            { md: "Confirma todo y mira el historial con los hashes:", cmd: "$ git add .\n$ git commit -m \"docs: amplía a.txt y añade b.txt\"\n$ git log --oneline" },
            { md: "Echa un vistazo a la carpeta oculta donde vive el historial:", cmd: "$ ls -a\n$ ls .git" }
          ],
          esperado: "`b.txt` aparece en *Untracked files*; `a.txt` en *Changes not staged* tras editarlo, en *Changes to be committed* tras `git add`, y en **las dos listas** tras la segunda edición. `git diff` muestra lo no preparado y `git diff --staged`, lo preparado.",
          comprobar: ["`git config --global --list` muestra mi nombre y mi correo", "He visto los cuatro estados en git status", "He entendido por qué a.txt salía en dos listas a la vez", "Sé la diferencia entre git diff y git diff --staged"],
          problemas: [["*Author identity unknown*", "Falta configurar `user.name` y `user.email`."], ["Se abre un editor raro al hacer commit", "Te has dejado el `-m \"mensaje\"`. Si es Vim, escribe `:q!` y Enter para salir y repite con `-m`."]]
        },
        { t: "abierta", p: "Explica para qué sirve el área de preparación (staging) de Git. ¿No sería más sencillo que el commit guardase directamente todo lo modificado?", modelo: "El área de preparación permite **elegir qué cambios entran en el próximo commit**. Así puedes tener varios cambios a medias en el directorio de trabajo y confirmar solo los que forman una unidad lógica (por ejemplo, el arreglo del horario, sin el experimento con el menú). Esto produce commits **pequeños y con un solo propósito**, con mensajes claros, que luego se pueden revisar, revertir o entender por separado. Si el commit guardase todo lo modificado, mezclaría cambios sin relación y el historial sería mucho menos útil.", claves: ["Sirve para elegir qué cambios van en el próximo commit", "Permite separar cambios sin relación", "Produce commits pequeños con un solo propósito", "Facilita revisar o revertir cambios concretos"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué tipo de sistema de control de versiones es Git?", o: ["Centralizado", "Distribuido", "Local sin historial", "Un servicio web"], c: 1 },
          { p: "Un archivo recién creado que nunca se ha añadido con git add está…", o: ["confirmado", "preparado", "sin seguimiento", "modificado"], c: 2 },
          { p: "¿Qué identifica de forma única a un commit?", o: ["Su mensaje", "Su hash", "Su fecha", "El nombre de la rama"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Un **sistema de control de versiones** guarda la historia de los cambios: permite volver a cualquier versión, saber quién cambió qué y trabajar varias personas a la vez.",
            "**Git es distribuido**: cada persona tiene el historial completo en su equipo. Se puede trabajar sin conexión, y si el servidor cae, cualquier copia lo recupera. En los centralizados (Subversion), el historial solo está en el servidor."
          ], otra: "Es como un videojuego con partidas guardadas: puedes volver a cualquier punto anterior. En Git, además, cada jugador tiene todas las partidas guardadas en su consola, no solo en un servidor.", tema: "qué es el control de versiones y por qué Git es distribuido" },
          { t: "explica", md: [
            "El vocabulario básico:",
            "- **Repositorio**: el proyecto más su historial (en `.git`).\n- **Commit**: una foto del proyecto con autor, fecha y mensaje.\n- **Hash**: el identificador del commit (SHA-1, 40 caracteres; bastan 7).\n- **Rama**: una línea de desarrollo; una etiqueta que apunta a un commit.\n- **HEAD**: dónde estás ahora.\n- **Remoto**: la copia en GitHub (`origin`)."
          ], tema: "los conceptos de repositorio, commit, hash, rama, HEAD y remoto" },
          { t: "test", p: "Cambias una sola letra de un archivo y haces un commit. ¿Qué pasa con el hash del commit nuevo respecto al anterior?", o: ["Es el mismo", "Es completamente distinto, porque el hash se calcula a partir del contenido", "Solo cambia la última letra", "Los commits no tienen hash"], c: 1 },
          { t: "explica", md: [
            "Los **estados** de un archivo, y los comandos que lo mueven:",
            "- **Sin seguimiento** → `git add` → **preparado**\n- **Preparado** → `git commit` → **confirmado**\n- **Confirmado** → (editas) → **modificado** → `git add` → **preparado**",
            "`git status` te dice siempre dónde está cada uno. El área de preparación sirve para **elegir** qué cambios van juntos en un commit."
          ], otra: "Piensa en hacer la maleta. Los archivos sin seguimiento son ropa que no has decidido llevar. `git add` es meter una prenda en la maleta (preparado). `git commit` es cerrar la maleta y ponerle una etiqueta con fecha (confirmado). Si después cambias una prenda que ya estaba, hay que volver a meterla.", tema: "los estados de un archivo en Git y el área de preparación" },
          { t: "test", p: "Has modificado `index.html` y `estilos.css`, pero solo quieres confirmar el cambio de `index.html`. ¿Qué haces?", o: ["git commit -a", "git add index.html y después git commit", "git add . y después git commit", "No se puede: Git confirma siempre todo"], c: 1 },
          { t: "practica", md: "Compruébalo en tu portátil: predice cada `git status` antes de ejecutarlo.", titulo: "Estados en directo", objetivo: "Ver los cuatro estados en git status.",
            pasos: [
              { cmd: "$ mkdir -p ~/Documents/ut1-tutor && cd ~/Documents/ut1-tutor && git init\n$ echo uno > a.txt && git add a.txt && git commit -m \"docs: a.txt\"" },
              { cmd: "$ echo nuevo > b.txt\n$ echo cambio >> a.txt\n$ git status\n$ git add a.txt\n$ git status" }
            ],
            esperado: "Primero: `b.txt` sin seguimiento y `a.txt` modificado. Después del `git add a.txt`: `a.txt` preparado y `b.txt` sigue sin seguimiento." }
        ],
        reto: {
          titulo: "¿En qué estado está?",
          md: [
            "Sin ejecutar nada, escribe qué mostraría `git status` para `a.txt` y `b.txt` después de cada paso, partiendo de un repositorio con un único commit que contiene solo `a.txt`:",
            "1. Creas `b.txt`.\n2. Modificas `a.txt`.\n3. Ejecutas `git add a.txt`.\n4. Vuelves a modificar `a.txt`.\n5. Ejecutas `git add .` y `git commit -m \"docs: ...\"`.",
            "Después compruébalo en un repositorio de prueba."
          ],
          criterios: ["Aciertas los cinco pasos", "Explicas por qué en el paso 4 a.txt aparece en dos listas", "Lo has comprobado en tu equipo"],
          solucion: "1. `b.txt` sin seguimiento; `a.txt` sin cambios. 2. `a.txt` modificado; `b.txt` sin seguimiento. 3. `a.txt` preparado; `b.txt` sin seguimiento. 4. `a.txt` aparece **preparado** (la versión del paso 3) **y modificado** (el cambio nuevo); `b.txt` sin seguimiento. 5. Todo confirmado: *nothing to commit, working tree clean*."
        },
        cierre: "Git es distribuido; un commit es una foto identificada por su hash; y un archivo pasa por sin seguimiento, modificado, preparado y confirmado, moviéndose con git add y git commit."
      }
    },

    /* =====================================================================
       2. COMANDOS ESENCIALES Y BUENOS COMMITS
       ===================================================================== */
    {
      id: "comandos",
      titulo: "Comandos esenciales, buenos commits y .gitignore",
      objetivos: [
        "Usar init, status, add, commit, diff, log, show y restore.",
        "Distinguir checkout, switch y restore.",
        "Escribir mensajes de commit con Conventional Commits.",
        "Escribir un .gitignore y saber qué no debe subirse nunca."
      ],
      claves: ["git init, status, add, commit -m, diff, diff --staged, log --oneline --graph --all, show, restore, restore --staged", "switch (ramas) y restore (archivos) frente a checkout", "Un commit hace una sola cosa; mensaje en imperativo", "Conventional Commits: feat, fix, docs, refactor, test, chore", ".gitignore: target/, *.class, .env, .idea/, .vscode/, *.log"],
      bloques: [
        { t: "code", titulo: "Los comandos de cada día", code: `git init                             # crea un repositorio en la carpeta actual
git status                           # estado de cada archivo
git add archivo                      # prepara un archivo (git add . : todo)
git commit -m "mensaje"              # confirma lo preparado
git diff                             # cambios aún no preparados
git diff --staged                    # cambios preparados, pendientes de commit
git log --oneline --graph --all      # historial resumido, con ramas
git show a3f9c2e                     # detalle de un commit: autor, fecha y cambios
git restore archivo                  # descarta los cambios no preparados
git restore --staged archivo         # saca un archivo del área de preparación` },
        { t: "relacionar", p: "¿Qué comando necesitas?", pares: [
          ["Ver qué has cambiado y todavía no has preparado", "git diff"],
          ["Ver qué va a entrar en el próximo commit", "git diff --staged"],
          ["Has preparado un archivo por error y quieres sacarlo del área de preparación", "git restore --staged"],
          ["Quieres tirar los cambios que has hecho en un archivo desde el último commit", "git restore"],
          ["Quieres ver quién hizo el commit a3f9c2e y qué cambió", "git show"]
        ] },
        { t: "h3", txt: "checkout, switch y restore" },
        { t: "md", md: "En tutoriales y empresas verás mucho `git checkout`, que sirve **a la vez** para cambiar de rama y para recuperar archivos. Desde 2019 Git separa esas funciones en **`git switch`** (ramas) y **`git restore`** (archivos), más claros. Los dos estilos funcionan: `git checkout -b nueva` equivale a `git switch -c nueva`." },
        { t: "h", txt: "Buenos mensajes de commit" },
        { t: "md", md: [
          "Un commit debe hacer **una sola cosa**, y su mensaje debe decir **qué hace**, en **imperativo** y en una línea. Mensajes como `cambios`, `arreglos` o `asdf` convierten el historial en algo inútil: dentro de tres meses nadie sabrá qué commit rompió la web.",
          "Muchos equipos siguen **Conventional Commits**, que añade un prefijo con el tipo de cambio:"
        ] },
        { t: "tabla", cab: ["Prefijo", "Uso y ejemplo"], filas: [
          ["`feat:`", "Nueva funcionalidad: `feat: añade endpoint de artículos`"],
          ["`fix:`", "Corrección de un error: `fix: devuelve 404 si el artículo no existe`"],
          ["`docs:`", "Solo documentación: `docs: añade ejemplos JSON al README`"],
          ["`refactor:`", "Cambio interno sin cambiar el comportamiento."],
          ["`test:`", "Pruebas."],
          ["`chore:`", "Mantenimiento: dependencias, configuración."]
        ] },
        { t: "relacionar", p: "¿Qué prefijo de Conventional Commits le corresponde a cada cambio?", pares: [
          ["Añadir la página de reservas", "feat:"],
          ["Corregir que el precio salía en negativo", "fix:"],
          ["Explicar en el README cómo arrancar el proyecto", "docs:"],
          ["Actualizar la versión de una dependencia en el pom.xml", "chore:"],
          ["Reorganizar el código del controlador sin cambiar lo que hace", "refactor:"]
        ] },
        { t: "test", p: "¿Qué harías con un commit cuyo mensaje sería «añado cosas al controlador y quito un print y cambio el pom»?", o: ["Nada: el mensaje es muy completo", "Dividirlo en varios commits, uno por cada cambio, cada uno con su prefijo", "Ponerle el prefijo feat: y listo", "Usar git commit --amend para alargar el mensaje"], c: 1, e: "Un commit debe hacer una sola cosa. Con el área de preparación (`git add` de archivos concretos) puedes separar los cambios en commits distintos." },
        { t: "h", txt: "Lo que nunca se sube: .gitignore" },
        { t: "md", md: "Hay archivos que nunca deben subirse: los **generados al compilar**, la **configuración personal del editor** y, sobre todo, las **contraseñas**. El archivo `.gitignore` le dice a Git que los ignore. Para un proyecto Java con Maven:" },
        { t: "code", titulo: ".gitignore", code: `target/
*.class
.env
.idea/
.vscode/
*.log` },
        { t: "md", md: "En [github.com/github/gitignore](https://github.com/github/gitignore) hay plantillas para cada lenguaje." },
        { t: "cuidado", md: "Añadir al `.gitignore` un archivo que **ya estaba versionado** no lo saca del repositorio: Git lo sigue controlando. Hay que dejar de seguirlo con `git rm --cached archivo` (lo borra del repositorio, pero no de tu disco) y hacer commit. Y si era una contraseña, ya está en el historial: hay que cambiarla." },
        { t: "completar", p: "Completa el `.gitignore` de un proyecto Maven para que no se suban la carpeta de compilación ni el archivo con la contraseña:", texto: "# carpeta que genera Maven al compilar\n___\n# variables de entorno con contraseñas\n___", r: [["target/", "target", "/target/"], [".env"]] },
        { t: "practica", titulo: "Commits limpios y un .gitignore", objetivo: "Practicar commits pequeños con Conventional Commits y comprobar que .gitignore funciona.",
          antes: "Carpeta de pruebas `~/Documents/ut1-commits`.",
          pasos: [
            { md: "Crea un repositorio con una página y haz el primer commit:", cmd: "$ mkdir -p ~/Documents/ut1-commits && cd ~/Documents/ut1-commits && git init\n$ echo '<h1>Náutica Bahía</h1>' > index.html\n$ git add index.html\n$ git commit -m \"feat: añade la portada\"" },
            { md: "Haz **dos cambios distintos** a la vez y confírmalos por separado:", cmd: "$ echo '<p>Horario: de 10:00 a 19:00</p>' >> index.html\n$ echo '# Web de Náutica Bahía' > README.md\n$ git status\n$ git add index.html\n$ git commit -m \"feat: muestra el horario en la portada\"\n$ git add README.md\n$ git commit -m \"docs: añade el README\"" },
            { md: "Crea un `.env` con una contraseña inventada y un `.gitignore`. Comprueba que `.env` no aparece en `git status`:", cmd: "$ echo 'DB_PASSWORD=inventada' > .env\n$ git status\n$ printf '.env\\n*.log\\n' > .gitignore\n$ git status\n$ git add .gitignore\n$ git commit -m \"chore: ignora .env y los registros\"" },
            { md: "Mira el historial y el detalle del segundo commit:", cmd: "$ git log --oneline\n$ git show HEAD~1" },
            { md: "Practica deshacer: estropea `index.html` y recupéralo; prepara un archivo por error y sácalo.", cmd: "$ echo 'ERROR' > index.html\n$ git restore index.html\n$ cat index.html\n$ echo 'prueba' > borrador.txt\n$ git add borrador.txt\n$ git restore --staged borrador.txt\n$ git status" }
          ],
          esperado: "Cuatro commits con prefijos distintos. Antes del `.gitignore`, `.env` aparece en *Untracked files*; después, desaparece. `git restore` devuelve `index.html` a la última versión confirmada y `git restore --staged` deja `borrador.txt` otra vez sin seguimiento.",
          comprobar: ["Cada commit hace una sola cosa y tiene su prefijo", "He comprobado que .gitignore oculta el .env", "He usado git show para ver un commit", "He usado git restore y git restore --staged"]
        },
        { t: "abierta", p: "Reescribe siguiendo Conventional Commits estos mensajes reales: «cambios», «arreglado lo del stock», «readme» y «v2». Si a alguno le falta información para poder reescribirlo, explica qué preguntarías.", modelo: "«arreglado lo del stock» → `fix: corrige el cálculo del stock al reservar` (habría que concretar qué fallaba). «readme» → `docs: añade instrucciones de instalación al README`. «cambios» y «v2» no dicen qué se hizo: habría que mirar el commit con `git show` o preguntar al autor qué cambió, y probablemente dividirlo en varios commits; si «v2» marca una versión publicada, lo adecuado es una **etiqueta** (`git tag -a v2.0.0`), no un mensaje de commit.", claves: ["Usa los prefijos adecuados (fix, docs…)", "Los mensajes dicen qué se hace, en imperativo", "Detecta que «cambios» y «v2» no tienen información", "Propone mirar el commit o dividirlo", "(Extra) Relaciona «v2» con una etiqueta de versión"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué comando muestra los cambios que ya están preparados para el próximo commit?", o: ["git diff", "git diff --staged", "git log", "git status -v"], c: 1 },
          { p: "¿Qué prefijo de Conventional Commits se usa para corregir un error?", o: ["feat:", "fix:", "chore:", "docs:"], c: 1 },
          { p: "¿Para qué sirve el archivo .gitignore?", o: ["Para borrar archivos del historial", "Para indicar qué archivos no debe seguir Git", "Para ignorar errores de Git", "Para ocultar el repositorio"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Los comandos de cada día: `git status` (cómo está todo), `git add` (preparar), `git commit -m` (confirmar), `git log --oneline` (historial), `git show` (detalle de un commit).",
            "Para ver diferencias: `git diff` (lo que **no** has preparado) y `git diff --staged` (lo que **sí**).",
            "Para deshacer: `git restore archivo` (tira los cambios no preparados) y `git restore --staged archivo` (lo saca del área de preparación)."
          ], tema: "los comandos esenciales de Git: status, add, commit, diff, log, show y restore" },
          { t: "test", p: "Has estropeado `index.html` y no has hecho ni `git add` ni commit. Quieres volver a la última versión confirmada. ¿Qué ejecutas?", o: ["git restore --staged index.html", "git restore index.html", "git commit --amend", "git log index.html"], c: 1 },
          { t: "explica", md: [
            "Un buen commit hace **una sola cosa** y su mensaje dice **qué hace**, en imperativo.",
            "Con **Conventional Commits**: `feat:` (funcionalidad), `fix:` (error), `docs:` (documentación), `refactor:` (reorganizar sin cambiar comportamiento), `test:` (pruebas), `chore:` (mantenimiento).",
            "Ejemplo: `fix: devuelve 404 si el artículo no existe`."
          ], otra: "Un historial de commits es como el diario de a bordo de un barco: cada entrada dice qué se hizo, cuándo y por qué. «Cosas» como entrada del diario no ayuda a nadie a saber qué pasó en una tormenta.", tema: "cómo escribir buenos mensajes de commit con Conventional Commits" },
          { t: "test", p: "¿Cuál es el mejor mensaje de commit?", o: ["arreglos varios", "fix: corrige el cálculo del IVA en el carrito", "He cambiado el carrito porque no iba", "commit 23"], c: 1 },
          { t: "explica", md: [
            "Lo que **no se sube**: lo generado al compilar (`target/`, `*.class`), la configuración del editor (`.idea/`, `.vscode/`), los registros (`*.log`) y, sobre todo, **las contraseñas** (`.env`). Se listan en `.gitignore`.",
            "Ojo: si un archivo **ya estaba versionado**, añadirlo al `.gitignore` no basta: hay que hacer `git rm --cached archivo`."
          ], tema: "qué archivos no se suben a Git y cómo funciona .gitignore" },
          { t: "test", p: "Tu compañero subió `.env` al repositorio y ahora lo ha añadido al `.gitignore`. ¿Ha desaparecido del repositorio?", o: ["Sí, en cuanto se añade al .gitignore", "No: Git lo sigue controlando; hay que hacer git rm --cached .env y commit (y cambiar la contraseña, porque sigue en el historial)", "Sí, pero solo en GitHub", "Depende de la rama"], c: 1 }
        ],
        reto: {
          titulo: "Ordena este desastre",
          md: [
            "En un repositorio de prueba, haz a la vez estos cambios **sin hacer ningún commit**:",
            "1. Crea `contacto.html`.\n2. Añade el horario a `index.html`.\n3. Crea un `notas.log` con cualquier texto.\n4. Crea un `README.md`.",
            "Después consigue un historial con **tres commits limpios** (uno por cada cambio útil, con su prefijo) y en el que `notas.log` no aparezca nunca."
          ],
          criterios: ["Tres commits, cada uno con un solo cambio", "Prefijos correctos (feat, docs…)", "notas.log ignorado con .gitignore (y el .gitignore en su propio commit, o en el del README)", "git status termina limpio"],
          pista: "La clave es `git add` de archivos concretos, no `git add .`.",
          solucion: "`printf '*.log\\n' > .gitignore`; `git add contacto.html && git commit -m \"feat: añade la página de contacto\"`; `git add index.html && git commit -m \"feat: muestra el horario en la portada\"`; `git add README.md .gitignore && git commit -m \"docs: añade el README e ignora los registros\"`. `git status` queda limpio y `notas.log` no aparece."
        },
        cierre: "status, add, commit, diff, log, show y restore son el día a día; un commit hace una sola cosa con un mensaje claro (feat, fix, docs…); y lo generado y los secretos van al .gitignore."
      }
    },

    /* =====================================================================
       3. RAMAS, FUSIÓN Y FLUJOS DE TRABAJO
       ===================================================================== */
    {
      id: "ramas",
      titulo: "Ramas, fusión y flujos de trabajo",
      objetivos: [
        "Crear, cambiar, fusionar y borrar ramas.",
        "Distinguir la fusión con avance rápido del commit de fusión, y saber qué hace rebase.",
        "Resolver un conflicto.",
        "Describir GitFlow y GitHub Flow y elegir entre ellos.",
        "Deshacer cambios con seguridad y etiquetar versiones con versionado semántico."
      ],
      claves: ["git switch -c, switch, merge, branch -d, branch", "Fast-forward frente a commit de fusión", "rebase reescribe la historia: nunca en ramas compartidas", "Conflictos: marcas <<<<<<< ======= >>>>>>>, editar, add, commit; merge --abort", "GitFlow: main, develop, feature, release, hotfix", "GitHub Flow: main siempre desplegable y ramas cortas con pull request", "restore, commit --amend, revert, reset --hard, stash", "Etiquetas y versionado semántico MAYOR.MENOR.PARCHE"],
      bloques: [
        { t: "md", md: "Las **ramas** son la gran ventaja de Git: permiten desarrollar una funcionalidad sin tocar la versión que funciona, y fusionarla cuando está lista. En Git son baratísimas (una rama es solo una etiqueta que apunta a un commit), así que se usan constantemente." },
        { t: "code", titulo: "Ramas y fusión", code: `git switch -c feature/listado         # crea la rama y se cambia a ella
git switch main                       # vuelve a main
git merge feature/listado             # trae los cambios de la rama a main
git branch -d feature/listado         # borra la rama ya fusionada
git branch                            # lista las ramas locales` },
        { t: "h", txt: "Dos formas de fusionar" },
        { t: "md", md: [
          "- **Avance rápido** (*fast-forward*): si `main` **no ha cambiado** desde que se creó la rama, Git simplemente mueve `main` hasta el último commit de la rama. El historial queda **lineal**.\n- **Commit de fusión**: si **las dos ramas han avanzado**, Git crea un commit nuevo que las une.",
          "**Rebase.** `git rebase main` (desde una rama) reaplica sus commits encima del último `main` y deja un historial lineal. Es útil, pero **reescribe la historia**: nunca se usa con ramas que ya han compartido otros."
        ] },
        { t: "profundiza", titulo: "¿Por qué es tan grave hacer rebase en una rama compartida?", bloques: [
          { t: "md", md: [
            "`rebase` no mueve los commits que ya existen: **crea commits nuevos** con el mismo contenido pero un identificador distinto, y descarta los antiguos. Si eres la única persona trabajando en esa rama, nadie se entera y el historial queda más limpio. El problema aparece cuando otra persona ya se ha bajado esos commits antiguos: después del rebase, su copia y la tuya **ya no coinciden en nada**, aunque el contenido final sea el mismo, porque Git los identifica por hash y los hash han cambiado todos.",
            "Esto obliga a esa otra persona a hacer una fusión forzada muy confusa (o a borrar su copia y volver a empezar). Por eso la regla práctica es tajante: **rebase en tu propia rama, antes de compartirla; merge cuando la rama ya es compartida**. Si alguna vez lo haces por error en una rama que otros ya tienen, avísales enseguida — cuanto antes se enteren, menos lío."
          ] }
        ] },
        { t: "test", p: "Creas `feature/contacto` desde `main`, haces dos commits en ella y nadie toca `main`. Al hacer `git merge feature/contacto` desde `main`, ¿qué ocurre?", o: ["Un commit de fusión", "Un avance rápido: main se mueve hasta el último commit de la rama", "Un conflicto", "Nada: hay que hacer rebase"], c: 1 },
        { t: "h", txt: "Conflictos" },
        { t: "md", md: "Si dos ramas cambian **la misma línea**, Git no sabe con cuál quedarse y marca un **conflicto** en el archivo:" },
        { t: "code", titulo: "index.html con conflicto", code: `<<<<<<< HEAD
Horario: de 10:00 a 19:00
=======
Horario: de 9:00 a 22:00
>>>>>>> verano` },
        { t: "md", md: [
          "Arriba (entre `<<<<<<< HEAD` y `=======`) está lo de tu rama actual; abajo, lo de la rama que traes (`verano`). Para resolverlo:",
          "1. Editas el archivo dejando el contenido correcto y **borrando las marcas**.\n2. Lo preparas con `git add`.\n3. Terminas con `git commit`.",
          "`git merge --abort` deshace la fusión y te deja como antes. VS Code muestra botones para aceptar uno de los cambios o los dos. Pero **decidir qué contenido es el correcto es una decisión humana, no técnica**: quizá haya que preguntar al dueño de la tienda."
        ] },
        { t: "ordenar", p: "Ordena los pasos para resolver un conflicto de fusión:", items: ["`git merge verano` avisa de un conflicto en index.html", "Editar index.html: dejar el contenido correcto y borrar las marcas <<<<<<<, ======= y >>>>>>>", "`git add index.html`", "`git commit` para terminar la fusión"] },
        { t: "h", txt: "Flujos de trabajo: GitFlow y GitHub Flow" },
        { t: "md", md: "**GitFlow** es un flujo muy completo, pensado para proyectos que publican **versiones numeradas**. Usa dos ramas permanentes y tres tipos de ramas temporales:" },
        { t: "tabla", cab: ["Rama", "Para qué"], filas: [
          ["`main`", "Solo versiones publicadas. Cada fusión en main lleva una etiqueta de versión."],
          ["`develop`", "Integra el trabajo terminado; es la base de las nuevas funcionalidades."],
          ["`feature/nombre`", "Una funcionalidad. Sale de develop y vuelve a develop."],
          ["`release/1.0.0`", "Prepara una versión: solo correcciones y documentación. Sale de develop y se fusiona en main (con etiqueta) y en develop."],
          ["`hotfix/nombre`", "Corrección urgente de producción. Sale de main y vuelve a main y a develop."]
        ] },
        { t: "md", md: "**GitHub Flow** es mucho más sencillo: `main` **siempre está lista para desplegar**, y todo el trabajo se hace en ramas cortas que vuelven a `main` mediante **pull requests revisadas**. Es el habitual en aplicaciones web que se despliegan a menudo. GitFlow encaja con versiones planificadas (aplicaciones de escritorio, librerías). Lo importante es que **todo el equipo acuerde un único flujo**. En la práctica de la unidad usamos una versión de GitFlow: `main`, `develop` y ramas `feature`." },
        { t: "relacionar", p: "En GitFlow, ¿de qué rama sale cada una?", pares: [
          ["feature/listado", "Sale de develop y vuelve a develop"],
          ["hotfix/precio-negativo", "Sale de main y vuelve a main y a develop"],
          ["release/1.2.0", "Sale de develop y va a main (con etiqueta) y a develop"]
        ] },
        { t: "h", txt: "Deshacer cambios" },
        { t: "tabla", cab: ["Comando", "Qué hace"], filas: [
          ["`git restore archivo`", "Descarta los cambios no preparados de un archivo."],
          ["`git commit --amend`", "Corrige el último commit (mensaje o archivos olvidados)."],
          ["`git revert ID`", "Crea un commit **nuevo** que deshace otro. **Seguro**: no borra historial."],
          ["`git reset --hard HEAD`", "Descarta todos los cambios no confirmados y vuelve al último commit."],
          ["`git reset --hard ID`", "Vuelve a un commit anterior **borrando lo posterior**. Peligroso."],
          ["`git stash` / `git stash pop`", "Guarda cambios a medias para cambiar de rama y los recupera después."]
        ] },
        { t: "cuidado", md: "**Nunca uses `reset` ni `--amend` sobre commits que ya has subido** a un repositorio compartido: reescribes una historia que tus compañeros ya tienen. En ese caso, usa **`revert`**." },
        { t: "test", p: "Ayer subiste a GitHub un commit que rompe el cálculo del precio y tus compañeros ya lo han descargado. ¿Cómo lo deshaces?", o: ["git reset --hard HEAD~1 y git push --force", "git revert <hash del commit>, y subirlo", "git commit --amend", "Borrar el repositorio y volver a crearlo"], c: 1, e: "`revert` añade un commit nuevo que deshace el anterior sin reescribir la historia que ya tienen los demás." },
        { t: "h", txt: "Etiquetas y versiones" },
        { t: "md", md: "Una **etiqueta** (*tag*) marca un commit importante, normalmente una versión publicada, con **versionado semántico** `MAYOR.MENOR.PARCHE`: el **parche** sube al corregir errores, la **menor** al añadir funciones compatibles y la **mayor** con cambios incompatibles." },
        { t: "code", titulo: "Git Bash", code: `$ git tag -a v1.0.0 -m "Primera versión de la API"
$ git push origin v1.0.0` },
        { t: "relacionar", p: "La API está en la versión 1.4.2. ¿Cuál sería la siguiente versión en cada caso?", pares: [
          ["Corriges una errata en un mensaje de error", "1.4.3"],
          ["Añades un endpoint nuevo sin romper los existentes", "1.5.0"],
          ["Cambias la estructura del JSON de forma que las apps antiguas dejan de funcionar", "2.0.0"]
        ] },
        { t: "practica", titulo: "Ramas, fusiones y un conflicto", objetivo: "Provocar un avance rápido, un commit de fusión y un conflicto, y resolverlo.",
          antes: "Carpeta de pruebas `~/Documents/ut1-ramas`.",
          pasos: [
            { md: "Repositorio inicial:", cmd: "$ mkdir -p ~/Documents/ut1-ramas && cd ~/Documents/ut1-ramas && git init\n$ echo 'Horario: de 10:00 a 14:00' > index.html\n$ git add . && git commit -m \"feat: añade el horario\"" },
            { md: "**Avance rápido**: una rama con un commit, sin tocar main, y fusión.", cmd: "$ git switch -c feature/contacto\n$ echo 'Contacto: info@nauticabahia.es' > contacto.html\n$ git add . && git commit -m \"feat: añade contacto\"\n$ git switch main\n$ git merge feature/contacto\n$ git log --oneline --graph --all" },
            { md: "**Conflicto**: dos ramas cambian la misma línea.", cmd: "$ git switch -c verano\n$ echo 'Horario: de 9:00 a 22:00' > index.html\n$ git commit -am \"feat: horario de verano\"\n$ git switch main\n$ echo 'Horario: de 10:00 a 19:00' > index.html\n$ git commit -am \"fix: amplía el horario de tarde\"\n$ git merge verano" },
            { md: "Mira el archivo con las marcas, decide el horario correcto (el que quieras), borra las marcas y termina la fusión:", cmd: "$ cat index.html\n$ code index.html      # o edítalo con el editor que uses\n$ git add index.html\n$ git commit --no-edit\n$ git log --oneline --graph --all" },
            { md: "Etiqueta la versión y practica `revert`:", cmd: "$ git tag -a v1.0.0 -m \"Primera versión\"\n$ echo 'Precio: -5 €' >> index.html\n$ git commit -am \"feat: muestra el precio\"\n$ git revert --no-edit HEAD\n$ git log --oneline" }
          ],
          esperado: "La primera fusión es *Fast-forward* y el gráfico es una línea. La segunda da *CONFLICT (content): Merge conflict in index.html*; tras resolverla, el gráfico muestra las dos ramas uniéndose en un commit de fusión. El `revert` añade un commit «Revert …» que deshace el del precio sin borrarlo del historial.",
          comprobar: ["He visto un fast-forward y un commit de fusión en git log --graph", "He resuelto un conflicto borrando las marcas", "He creado una etiqueta", "Sé por qué revert es seguro en ramas compartidas"],
          problemas: [["Se abre Vim al terminar la fusión", "Escribe `:wq` y pulsa Enter para aceptar el mensaje propuesto."], ["Me he liado con el conflicto", "`git merge --abort` te devuelve al estado anterior a la fusión."]]
        },
        { t: "abierta", p: "Explica la diferencia entre git revert y git reset --hard, y cuándo usarías cada uno.", modelo: "`git revert ID` crea un **commit nuevo** que deshace los cambios de otro, **sin borrar nada del historial**. Es seguro en ramas compartidas, porque no reescribe la historia que tienen los compañeros: lo usaría para deshacer un commit que ya está subido a GitHub. `git reset --hard ID` **mueve la rama a un commit anterior y borra los commits posteriores** (y los cambios sin confirmar). Reescribe la historia, así que solo lo usaría en commits **locales que nadie más tiene**, por ejemplo para descartar unos commits de prueba antes de subirlos.", claves: ["revert crea un commit nuevo que deshace otro", "revert no borra historial: seguro en ramas compartidas", "reset --hard borra los commits posteriores", "reset --hard reescribe la historia: solo en local", "Ejemplo de uso adecuado de cada uno"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué comando crea una rama nueva y se cambia a ella?", o: ["git branch nueva", "git switch -c nueva", "git merge nueva", "git commit -b nueva"], c: 1 },
          { p: "¿Qué comando deshace un commit ya compartido sin reescribir la historia?", o: ["git reset --hard", "git commit --amend", "git revert", "git restore"], c: 2 },
          { p: "En GitFlow, ¿de qué rama salen las ramas feature?", o: ["main", "develop", "release", "hotfix"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Una **rama** es una línea de desarrollo independiente (técnicamente, una etiqueta que apunta a un commit). Se trabaja en ella sin tocar la versión buena y se fusiona cuando está lista:",
            "`git switch -c feature/x` (crear y cambiar) → commits → `git switch main` → `git merge feature/x` → `git branch -d feature/x`."
          ], otra: "Es como escribir un borrador de un capítulo en una copia del documento: el original sigue intacto y, cuando el borrador está bien, lo incorporas.", tema: "qué son las ramas en Git y cómo se crean y fusionan" },
          { t: "explica", md: [
            "Dos tipos de fusión:",
            "- **Fast-forward**: main no ha cambiado → Git solo mueve main. Historial lineal.\n- **Commit de fusión**: las dos ramas han avanzado → Git crea un commit que las une.",
            "Si las dos cambian la **misma línea**: **conflicto**. Editas el archivo, borras las marcas (`<<<<<<<`, `=======`, `>>>>>>>`), `git add` y `git commit`. O `git merge --abort` para echarte atrás."
          ], tema: "fast-forward, commit de fusión y resolución de conflictos en Git" },
          { t: "test", p: "En un conflicto, ¿qué hay entre `<<<<<<< HEAD` y `=======`?", o: ["Lo de la rama que estás trayendo", "Lo de tu rama actual", "La versión del commit común", "Un comentario de Git"], c: 1 },
          { t: "explica", md: [
            "Flujos de trabajo:",
            "- **GitFlow**: `main` (versiones publicadas, con etiqueta), `develop` (integración), `feature/*` (salen y vuelven a develop), `release/*` (preparar versión), `hotfix/*` (urgencias: salen de main y vuelven a main y develop).\n- **GitHub Flow**: `main` siempre desplegable y ramas cortas que vuelven por pull request.",
            "GitFlow para versiones planificadas; GitHub Flow para webs que se despliegan a menudo."
          ], tema: "las diferencias entre GitFlow y GitHub Flow" },
          { t: "test", p: "En producción, la web cobra precios negativos y hay que arreglarlo ya. Según GitFlow, ¿qué rama creas y de dónde sale?", o: ["feature/precio, desde develop", "hotfix/precio, desde main", "release/precio, desde develop", "Directamente en main, sin rama"], c: 1 },
          { t: "explica", md: [
            "Deshacer, de menos a más peligroso: `git restore` (cambios sin preparar), `git commit --amend` (corregir el último commit), `git revert` (commit nuevo que deshace otro: **seguro**), `git reset --hard` (borra lo posterior: **peligroso**). Y `git stash` para guardar cambios a medias.",
            "Regla de oro: lo que ya está subido, **solo con revert**.",
            "Versiones con **etiquetas** y versionado semántico `MAYOR.MENOR.PARCHE`."
          ], tema: "cómo deshacer cambios en Git con seguridad y el versionado semántico" },
          { t: "test", p: "La versión es 2.3.1 y añades una funcionalidad compatible con lo anterior. ¿Qué versión publicas?", o: ["2.3.2", "2.4.0", "3.0.0", "2.3.1.1"], c: 1 }
        ],
        reto: {
          titulo: "GitFlow completo",
          md: "En un repositorio de prueba propio, haz un ciclo completo de GitFlow: crea `develop`; desarrolla dos funcionalidades en ramas `feature` fusionadas en `develop`; prepara la versión en `release/1.0.0`, fusiónala en `main` con la etiqueta `v1.0.0` y también en `develop`; por último, corrige un error con `hotfix/1.0.1`, que acaba en `main` (etiqueta `v1.0.1`) y en `develop`. Entrega la salida de `git log --oneline --graph --all`.",
          criterios: ["Existen main y develop", "Las feature salen y vuelven a develop", "La release llega a main con etiqueta y vuelve a develop", "El hotfix sale de main y llega a main y a develop", "Las etiquetas v1.0.0 y v1.0.1 están en main"],
          pista: "Usa `git merge --no-ff` para que se vean los commits de fusión en el gráfico.",
          solucion: "`git switch -c develop` · `git switch -c feature/a` (commit) · `git switch develop && git merge --no-ff feature/a` · igual con `feature/b` · `git switch -c release/1.0.0` (commit de versión) · `git switch main && git merge --no-ff release/1.0.0 && git tag -a v1.0.0 -m \"v1.0.0\"` · `git switch develop && git merge --no-ff release/1.0.0` · `git switch main && git switch -c hotfix/1.0.1` (commit del arreglo) · `git switch main && git merge --no-ff hotfix/1.0.1 && git tag -a v1.0.1 -m \"v1.0.1\"` · `git switch develop && git merge --no-ff hotfix/1.0.1`."
        },
        cierre: "las ramas aíslan el trabajo; la fusión es fast-forward o con commit de fusión; los conflictos se resuelven a mano; GitFlow para versiones y GitHub Flow para despliegue continuo; y lo compartido se deshace con revert."
      }
    },

    /* =====================================================================
       4. GITHUB Y TRABAJO EN EQUIPO
       ===================================================================== */
    {
      id: "github",
      titulo: "GitHub: remotos, forks y pull requests",
      objetivos: [
        "Trabajar con un repositorio remoto: clone, remote, push, pull y fetch.",
        "Explicar qué son un fork y una pull request.",
        "Enlazar commits y pull requests con sus incidencias (trazabilidad)."
      ],
      claves: ["GitHub, GitLab y Bitbucket", "git clone, remote add origin, push -u origin main, pull, fetch", "Fork: copia de un repositorio ajeno en tu cuenta", "Pull request (merge request): petición de fusión con revisión", "closes #15 / fixes #15 cierran la incidencia al fusionar", "Clientes gráficos: VS Code, GitHub Desktop, GitKraken"],
      bloques: [
        { t: "md", md: "Para trabajar en equipo hace falta un **repositorio remoto** al que todos suban y del que todos descarguen. Las plataformas más usadas son **GitHub**, **GitLab** y **Bitbucket** (de Atlassian, habitual en empresas que usan Jira). Las tres funcionan igual con Git; cambia la web y las herramientas que añaden. En el módulo usamos GitHub." },
        { t: "code", titulo: "Trabajar con un remoto", code: `git clone URL                     # copia un repositorio remoto
git remote add origin URL         # conecta un repositorio local con un remoto
git push -u origin main           # sube una rama (la primera vez, con -u)
git pull                          # descarga e integra los cambios remotos
git fetch                         # descarga los cambios sin integrarlos` },
        { t: "relacionar", p: "¿Qué comando usarías?", pares: [
          ["Empiezas a trabajar en un proyecto que ya existe en GitHub", "git clone"],
          ["Has hecho commits en local y quieres que los vean tus compañeros", "git push"],
          ["Quieres traer e integrar lo que han subido tus compañeros", "git pull"],
          ["Quieres ver qué han subido los demás sin mezclarlo todavía con tu trabajo", "git fetch"],
          ["Tienes un repositorio local y acabas de crear uno vacío en GitHub para conectarlos", "git remote add origin"]
        ] },
        { t: "test", p: "Haces `git push` y Git responde *rejected … fetch first* (*Updates were rejected because the remote contains work that you do not have locally*). ¿Qué pasa?", o: ["No tienes permiso", "Alguien ha subido commits que tú no tienes: primero git pull (resolviendo conflictos si los hay) y después git push", "El repositorio se ha borrado", "Tienes que usar git push --force siempre"], c: 1, e: "`--force` sobrescribiría el trabajo de tus compañeros: no es la solución." },
        { t: "h", txt: "Fork y pull request" },
        { t: "md", md: [
          "- Un **fork** es una **copia de un repositorio ajeno en tu cuenta**. Es la forma de contribuir a proyectos en los que no tienes permiso de escritura, como los de código abierto: trabajas en tu copia y propones los cambios al original. (En el examen de la UT1 hiciste un fork del repositorio del profesor.)\n- Una **pull request** (en GitLab, *merge request*) es una **petición para fusionar una rama en otra**. Permite que otra persona **revise** el código, comente líneas concretas y apruebe o pida cambios **antes de fusionar**. Es el centro del trabajo en equipo profesional."
        ] },
        { t: "test", p: "Quieres proponer una corrección a un proyecto de código abierto en el que no tienes permiso de escritura. ¿Cuál es el camino?", o: ["Hacer git push directamente al repositorio original", "Hacer un fork, trabajar en una rama de tu copia y abrir una pull request hacia el original", "Pedir la contraseña del dueño", "Descargar el ZIP y enviarlo por correo"], c: 1 },
        { t: "h", txt: "Trazabilidad: del commit a la tarea" },
        { t: "md", md: [
          "En un equipo profesional, cada cambio de código debe poder relacionarse con la tarea que lo motivó, y al revés:",
          "- En GitHub las incidencias se numeran (`#15`). Un commit o una pull request con **`closes #15`**, `fixes #15` o `resolves #15` **cierra la incidencia** al fusionarse en la rama principal.\n- Conviene incluir el número también en el nombre de la rama (`feature/12-listado`) y en los commits (`feat: añade listado (#12)`): GitHub enlaza automáticamente la incidencia con todo lo que la menciona.\n- En Jira, las tareas tienen una clave (`ALM-3`) que se usa de la misma forma."
        ] },
        { t: "completar", p: "Escribe la descripción de la pull request para que, al fusionarla, se cierre automáticamente la incidencia 12:", texto: "Añade el listado de artículos.\n\n___ #12", r: [["closes", "Closes", "fixes", "Fixes", "resolves", "Resolves", "close", "fix", "resolve"]] },
        { t: "md", md: "La terminal es imprescindible, pero también hay **clientes gráficos**: la vista de control de código de VS Code (`Ctrl+Shift+G`), GitHub Desktop y GitKraken. Son cómodos para ver el historial y las ramas. Aprende primero los comandos: así entenderás qué hace cada botón." },
        { t: "practica", titulo: "Tu repositorio en GitHub y una pull request", objetivo: "Subir un repositorio local a GitHub y practicar el ciclo rama → push → pull request → fusión.",
          antes: "Cuenta de GitHub. Usa el repositorio de la práctica de commits (`~/Documents/ut1-commits`) o cualquier otro de prueba. La primera vez que hagas `push`, GitHub te pedirá iniciar sesión en el navegador.",
          pasos: [
            { md: "En GitHub, crea un repositorio **vacío** llamado `ut1-practica` (sin README ni .gitignore). Copia su URL HTTPS." },
            { md: "Conecta tu repositorio local y súbelo:", cmd: "$ cd ~/Documents/ut1-commits\n$ git remote add origin https://github.com/TU_USUARIO/ut1-practica.git\n$ git branch -M main\n$ git push -u origin main" },
            { md: "En GitHub, crea una **incidencia** (pestaña *Issues*) titulada «Añadir página de reservas». Fíjate en su número (por ejemplo, #1)." },
            { md: "Trabaja en una rama que mencione la incidencia y súbela:", cmd: "$ git switch -c feature/1-reservas\n$ echo '<h1>Reservas</h1>' > reservas.html\n$ git add reservas.html\n$ git commit -m \"feat: añade la página de reservas (#1)\"\n$ git push -u origin feature/1-reservas" },
            { md: "En GitHub aparecerá el botón **Compare & pull request**. Ábrela con una descripción que incluya `closes #1`, revisa los cambios en la pestaña *Files changed* y fusiónala (**Merge pull request**). Comprueba que la incidencia se ha cerrado sola." },
            { md: "Trae la fusión a tu equipo y borra la rama local:", cmd: "$ git switch main\n$ git pull\n$ git branch -d feature/1-reservas\n$ git log --oneline --graph --all" }
          ],
          esperado: "El repositorio aparece en GitHub con tu historial. Tras fusionar la pull request con `closes #1`, la incidencia #1 queda cerrada y enlazada a la pull request. Al hacer `git pull`, tu `main` local incluye el commit de fusión.",
          comprobar: ["Mi repositorio local está conectado a GitHub (git remote -v)", "He trabajado en una rama y la he subido", "He abierto y fusionado una pull request", "La incidencia se cerró sola con closes #1"],
          problemas: [["*Authentication failed*", "GitHub no acepta la contraseña de la cuenta por HTTPS: usa el inicio de sesión en el navegador que abre Git, un token de acceso o una clave SSH (sección de seguridad)."], ["*remote origin already exists*", "Ya tenías un remoto: mira `git remote -v` y, si es otro, `git remote set-url origin URL`."]]
        },
        { t: "abierta", p: "¿Por qué en los equipos profesionales no se sube directamente a main y se usan pull requests?", modelo: "Porque la pull request permite que **otra persona revise el código antes de que llegue a la rama principal**: detecta errores, propone mejoras y comparte el conocimiento del código entre el equipo. Además queda **registro** de qué se cambió, por qué y quién lo aprobó, enlazado con la incidencia (trazabilidad), y se pueden ejecutar **comprobaciones automáticas** (integración continua) antes de fusionar. Así `main` se mantiene estable, lo que es imprescindible si se despliega desde ella. Las reglas de protección de rama pueden obligar a hacerlo así.", claves: ["Permite la revisión del código por otra persona", "Detecta errores antes de llegar a main", "Deja registro y trazabilidad con la incidencia", "Permite ejecutar la integración continua antes de fusionar", "Mantiene main estable"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué hace git pull?", o: ["Sube tus commits", "Descarga e integra los cambios del remoto", "Crea una rama", "Borra el remoto"], c: 1 },
          { p: "¿Qué es una pull request?", o: ["Una petición para fusionar una rama en otra, con revisión", "Un comando de Git para descargar", "Un tipo de rama", "Un error de GitHub"], c: 0 },
          { p: "¿Qué texto en una pull request cierra la incidencia 7 al fusionarla?", o: ["see #7", "closes #7", "issue 7", "#7 done"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Un **remoto** es la copia del repositorio en GitHub (se llama `origin`). Comandos: `git clone` (copiar uno que existe), `git remote add origin URL` (conectar uno local), `git push` (subir), `git pull` (descargar e integrar) y `git fetch` (descargar sin integrar)."
          ], tema: "cómo trabajar con un repositorio remoto: clone, push, pull y fetch" },
          { t: "test", p: "¿Qué diferencia hay entre git fetch y git pull?", o: ["Ninguna", "fetch descarga los cambios sin integrarlos; pull descarga e integra", "fetch sube y pull baja", "pull solo funciona con forks"], c: 1 },
          { t: "explica", md: [
            "- **Fork**: copia de un repositorio ajeno en tu cuenta, para contribuir sin permiso de escritura.\n- **Pull request**: petición para fusionar una rama, que otra persona revisa antes de aceptar.",
            "Y la **trazabilidad**: incidencias numeradas (`#12`), ramas como `feature/12-listado`, commits que mencionan `(#12)` y la PR con `closes #12`, que cierra la incidencia al fusionar."
          ], otra: "Un fork es fotocopiar el libro de recetas de otro restaurante para probar cambios en tu cocina. La pull request es enviarle al chef la receta mejorada para que la pruebe y decida si la incluye en su libro.", tema: "qué son un fork y una pull request y cómo se enlazan con las incidencias" },
          { t: "test", p: "¿Para qué sirve incluir el número de la incidencia en el nombre de la rama y en los commits?", o: ["Para que Git funcione más rápido", "Para que GitHub enlace automáticamente la incidencia con todo el trabajo que la menciona", "Es obligatorio en Git", "Para que la rama no se pueda borrar"], c: 1 },
          { t: "test", p: "`git push` es rechazado porque el remoto tiene commits que tú no tienes. ¿Qué haces?", o: ["git push --force", "git pull, resuelvo los conflictos si los hay, y vuelvo a hacer git push", "Borro mi repositorio y lo clono otra vez", "Espero a que lo arregle GitHub"], c: 1 }
        ],
        reto: {
          titulo: "Contribuye a un repositorio ajeno",
          md: "Pide a un compañero la URL de su repositorio de pruebas (o usa el que indique el profesor). Haz un **fork**, añade tu nombre a un archivo `ALUMNOS.md` en una rama y abre una **pull request** hacia el repositorio original con una descripción clara. Tu compañero debe revisarla, dejar un comentario en una línea y fusionarla.",
          criterios: ["Has hecho el fork en tu cuenta", "El cambio está en una rama, no en main", "La pull request tiene una descripción clara", "Ha sido revisada y fusionada"],
          pista: "Después del fork, clona **tu** copia (no la original), crea la rama, haz commit, `git push -u origin tu-rama` y abre la PR desde GitHub eligiendo como destino el repositorio original."
        },
        cierre: "el remoto es origin; clone, push, pull y fetch; el fork es tu copia de un repositorio ajeno y la pull request, la petición revisada para fusionar; y closes #N enlaza el código con la tarea."
      }
    },

    /* =====================================================================
       5. GESTIÓN ÁGIL EN GITHUB
       ===================================================================== */
    {
      id: "agil",
      titulo: "Gestión ágil del proyecto en GitHub",
      objetivos: [
        "Usar Issues para historias de usuario, tareas y errores.",
        "Organizar el trabajo con Projects, Milestones y campos personalizados.",
        "Distinguir README y wiki.",
        "Relacionar GitHub con Jira y Confluence."
      ],
      claves: ["Issues: historias de usuario, tareas (sub-issues) y bugs, con etiquetas y responsables", "Historias de usuario: Como… quiero… para…, con criterios de aceptación", "Projects: tablero, tabla, cronograma; campos Estimación, Horas reales, Iteration (sprints), Puntos", "Milestones: agrupar incidencias en una versión con fecha", "Wiki frente a README", "Jira, Confluence y Bitbucket"],
      bloques: [
        { t: "md", md: "En primero visteis Scrum: sprints, backlog, historias de usuario y tableros. GitHub incluye lo necesario para aplicarlo **junto al código**, de modo que cada tarea queda enlazada con las ramas, commits y pull requests que la resuelven." },
        { t: "tabla", cab: ["Herramienta", "Para qué"], filas: [
          ["**Issues**", "Todo el trabajo pendiente: historias de usuario, tareas y errores."],
          ["**Projects**", "Tableros y tablas para planificar: estimaciones, sprints y seguimiento."],
          ["**Milestones**", "Agrupar incidencias en una entrega o versión, con fecha."],
          ["**Wiki**", "Documentación funcional del proyecto, en páginas Markdown."]
        ] },
        { t: "h", txt: "Issues: historias, tareas y errores" },
        { t: "md", md: [
          "- Cada incidencia tiene un **número** (`#1`, `#2`…), responsable, **etiquetas** y comentarios. Las etiquetas distinguen el tipo: `historia`, `tarea`, `bug`.\n- Las **historias de usuario** se redactan para el cliente, con **criterios de aceptación**: *Como responsable de compras de una empresa, quiero consultar el catálogo de artículos para preparar mis pedidos.*\n- Cada historia se descompone en **tareas técnicas**, que GitHub permite crear como **subincidencias** (*sub-issues*): «crear el endpoint GET /api/articulos», «documentar con Javadoc el controlador».\n- Las **plantillas de incidencias** hacen que todas tengan la misma estructura."
        ] },
        { t: "test", p: "¿Cuál de estas es una historia de usuario bien redactada?", o: ["Crear la tabla articulo en PostgreSQL", "Como cliente de Náutica Bahía, quiero ver qué kayaks están libres un día concreto para poder reservar uno", "Arreglar el bug del precio", "Instalar Spring Boot"], c: 1, e: "Una historia se escribe desde el punto de vista del usuario (quién, qué quiere y para qué). «Crear la tabla» o «instalar Spring Boot» son tareas técnicas." },
        { t: "h", txt: "Projects: el tablero del equipo" },
        { t: "md", md: [
          "Un proyecto de GitHub se crea desde la cuenta o la organización y se enlaza con el repositorio. Muestra las incidencias como **tablero** (columnas Pendiente, En curso, En revisión, Hecho), como **tabla** o como **cronograma**. Con **campos personalizados** se reproduce Scrum:",
          "- un campo numérico **Estimación (h)** y otro **Horas reales**;\n- un campo de tipo **Iteration**, que representa los **sprints** (fechas de inicio y fin);\n- un campo **Puntos** para estimar las historias.",
          "Las **automatizaciones** mueven solas las tarjetas: una incidencia cerrada pasa a Hecho."
        ] },
        { t: "relacionar", p: "¿Qué herramienta de GitHub usarías?", pares: [
          ["Registrar que el precio sale negativo en el carrito", "Un issue con la etiqueta bug"],
          ["Ver en columnas qué está pendiente, en curso y hecho", "Projects (vista de tablero)"],
          ["Agrupar todo lo que debe estar listo para la versión 1.0 del 15 de diciembre", "Milestone"],
          ["Representar los sprints de dos semanas", "Campo Iteration de Projects"],
          ["Escribir la guía de uso de la API para el cliente", "Wiki"]
        ] },
        { t: "h", txt: "README frente a wiki" },
        { t: "md", md: "Cada repositorio público tiene una **wiki**: páginas Markdown con su propio historial, para documentación más amplia que el README (para una API: inicio, modelo de datos, endpoints y guía de uso). El **README** vive con el código y explica cómo instalar y ejecutar el proyecto: lo lee **quien va a trabajar con el código**. La **wiki** es para documentación más amplia y para personas que quizá **no vayan a tocar el código**: clientes, jefes de proyecto, soporte. Se complementan. (Si se prefiere publicarla como web, la alternativa es una carpeta `docs/` con GitHub Pages.)" },
        { t: "h", txt: "La alternativa de Atlassian: Jira y Confluence" },
        { t: "tabla", cab: ["GitHub", "Atlassian"], filas: [
          ["Issue #12", "Incidencia de **Jira** con clave `ALM-12`"],
          ["Projects (tablero, campos, iteraciones)", "Tablero de Jira, estimaciones y sprints"],
          ["Wiki", "Espacio de **Confluence**"],
          ["Repositorio y pull requests", "**Bitbucket**"],
          ["`closes #12` en una PR", "La clave `ALM-12` en la rama o en el commit"]
        ] },
        { t: "md", md: "Muchas empresas, sobre todo grandes, usan la suite de Atlassian. Los conceptos son los mismos con otros nombres: si en la FEM os encontráis con Jira, lo que habéis aprendido aquí se traslada directamente." },
        { t: "abierta", p: "Para la API del almacén, escribe una historia de usuario con dos criterios de aceptación y descomponla en tres tareas técnicas.", modelo: "**Historia**: *Como responsable de compras de una empresa, quiero consultar los datos básicos de un artículo para saber si puedo pedirlo.* **Criterios de aceptación**: 1) Si el artículo existe, se devuelven su id, nombre y stock en JSON con código 200. 2) Si el stock es 0, la respuesta incluye el mensaje «Agotado»; si el artículo no existe, se devuelve 404. **Tareas**: crear el endpoint `GET /api/articulos/{id}/basico` en el controlador; implementar en el servicio la lógica del mensaje «Agotado»; documentar el endpoint en el README y con Javadoc (y una prueba automática).", claves: ["La historia sigue el formato Como… quiero… para…", "Está escrita desde el punto de vista del usuario", "Tiene dos criterios de aceptación comprobables", "Las tareas son técnicas y concretas", "Las tareas cubren lo necesario para cumplir la historia"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Dónde se registran en GitHub las historias de usuario, tareas y errores?", o: ["En la wiki", "En Issues", "En Actions", "En el README"], c: 1 },
          { p: "¿Qué herramienta de GitHub agrupa incidencias en una versión con fecha?", o: ["Milestones", "Wiki", "Fork", "Labels"], c: 0 },
          { p: "¿Con qué herramienta de Atlassian se corresponde la wiki de GitHub?", o: ["Jira", "Confluence", "Bitbucket", "Trello"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "GitHub permite llevar Scrum junto al código:",
            "- **Issues**: todo el trabajo. Historias de usuario (para el cliente, con criterios de aceptación), tareas técnicas (como subincidencias) y bugs, distinguidos con **etiquetas**.\n- **Projects**: el tablero (Pendiente → En curso → En revisión → Hecho), con campos para estimación, horas reales, sprints (**Iteration**) y puntos.\n- **Milestones**: agrupan incidencias de una versión con fecha.\n- **Wiki**: documentación funcional."
          ], tema: "cómo gestionar un proyecto ágil con Issues, Projects y Milestones de GitHub" },
          { t: "test", p: "«Como dueño de la tienda, quiero recibir un correo cuando se haga una reserva para preparar el kayak». ¿Qué es esto?", o: ["Una tarea técnica", "Una historia de usuario", "Un bug", "Un milestone"], c: 1 },
          { t: "test", p: "¿Qué campo de Projects representa los sprints?", o: ["Estimación", "Iteration", "Labels", "Milestone"], c: 1 },
          { t: "explica", md: [
            "**README** frente a **wiki**: el README explica cómo instalar y ejecutar el proyecto, para quien toca el código; la wiki, documentación más amplia para quien quizá no lo toque (cliente, soporte).",
            "Y en las empresas que usan Atlassian: **Jira** (incidencias y sprints, con claves como `ALM-12`), **Confluence** (documentación) y **Bitbucket** (repositorios). Mismos conceptos, otros nombres."
          ], tema: "la diferencia entre README y wiki, y la equivalencia con Jira y Confluence" },
          { t: "test", p: "¿Dónde pondrías las instrucciones para clonar y arrancar la API en local?", o: ["En la wiki", "En el README", "En un issue", "En un milestone"], c: 1 }
        ],
        reto: {
          titulo: "Monta el tablero de un sprint",
          md: "En un repositorio de prueba, crea un **Project** con vista de tablero, un campo **Estimación (h)** y un campo **Iteration** con un sprint de dos semanas. Crea una historia de usuario de Náutica Bahía con su etiqueta, descompónla en tres subincidencias estimadas, asígnalas al sprint y mueve una a «En curso». Después ciérrala con una pull request que diga `closes #N` y comprueba que la tarjeta pasa sola a «Hecho».",
          criterios: ["El Project tiene los campos Estimación e Iteration", "La historia tiene tres subincidencias estimadas", "Las tareas están asignadas al sprint", "Al cerrar con la PR, la tarjeta se mueve sola"]
        },
        cierre: "Issues para historias, tareas y bugs; Projects para el tablero y los sprints; Milestones para las versiones; README para quien toca el código y wiki para el resto; y Jira/Confluence son lo mismo con otros nombres."
      }
    },

    /* =====================================================================
       6. DOCUMENTACIÓN
       ===================================================================== */
    {
      id: "documentacion",
      titulo: "Documentación del código y del proyecto",
      objetivos: [
        "Distinguir los tipos de documentación y a quién va dirigida cada una.",
        "Escribir Markdown con soltura.",
        "Estructurar el README de una API y conocer las plantillas del repositorio.",
        "Documentar código Java con Javadoc y generar la documentación."
      ],
      claves: ["Tipos: del código, de instalación y despliegue, de uso, del proyecto", "Formatos: Markdown, AsciiDoc, reStructuredText, HTML, PDF; Pandoc", "Sintaxis de Markdown: títulos, énfasis, listas, enlaces, imágenes, tablas, bloques de código, tareas", "README de una API; CHANGELOG, CONTRIBUTING, LICENSE, plantillas en .github", "Javadoc: /** */, @param, @return, @throws, @author, @version, @since, @deprecated, @see, {@link}, {@code}", "javadoc -d docs, mvn javadoc:javadoc; JSDoc, phpDocumentor, Sphinx, Doxygen"],
      bloques: [
        { t: "md", md: "La documentación es lo que permite que otras personas (y tú dentro de seis meses) **entiendan, usen y modifiquen** un proyecto sin leer todo su código. Una regla del módulo: **si otra persona no puede repetirlo siguiendo tus pasos, no está terminado**." },
        { t: "tabla", cab: ["Tipo", "Para quién y dónde"], filas: [
          ["**Del código**", "Programadores: comentarios Javadoc, JSDoc… convertidos en una web."],
          ["**De instalación y despliegue**", "Quien pone la aplicación en marcha: el README y las guías de despliegue."],
          ["**De uso**", "Quien usa la aplicación o la API: guías y ejemplos (por ejemplo, en la wiki)."],
          ["**Del proyecto**", "El equipo: decisiones, normas de trabajo, historial de cambios (CHANGELOG)."]
        ] },
        { t: "md", md: "En cuanto a formatos: **Markdown** es el estándar en los repositorios (texto plano con marcas sencillas que GitHub muestra formateado); **AsciiDoc** y **reStructuredText** se usan para documentación larga; **HTML** para publicarla como web; **PDF** y **DOCX** para documentos cerrados. **Pandoc** convierte entre todos ellos: `pandoc README.md -o README.docx`." },
        { t: "h", txt: "Markdown" },
        { t: "code", titulo: "chuleta.md", code: `# Título (H1)       ## Apartado (H2)       ### Subapartado (H3)

**negrita**   *cursiva*   ***negrita y cursiva***   \`código en línea\`

- lista con viñetas          1. lista numerada
  - elemento anidado         2. segundo paso

[Texto del enlace](https://ejemplo.com)       ![Texto alternativo](img/logo.png)

| Campo  | Tipo    |
|--------|---------|
| id     | Integer |

\`\`\`json
{ "id": 1, "nombre": "Bolígrafo azul" }
\`\`\`

> Nota destacada

- [ ] tarea pendiente
- [x] tarea hecha` },
        { t: "md", md: "Los bloques de código con el nombre del lenguaje (`json`, `bash`, `java`) se muestran coloreados. En VS Code, `Ctrl+K V` abre la vista previa al lado." },
        { t: "relacionar", p: "¿Qué sintaxis de Markdown produce cada cosa?", pares: [
          ["Un título de segundo nivel", "## Título"],
          ["Una casilla de tarea sin marcar", "- [ ] tarea"],
          ["Una imagen", "![texto](ruta.png)"],
          ["Un enlace", "[texto](https://...)"],
          ["Texto en negrita", "**texto**"]
        ] },
        { t: "h", txt: "El README de una API y las plantillas" },
        { t: "code", titulo: "Estructura de README.md", code: `# API del almacén de papelería
Descripción: qué hace la API y para quién.

## Funcionalidades
## Endpoints            (método, ruta, descripción y ejemplo de respuesta JSON)
## Requisitos           (Java, Maven, PostgreSQL y sus versiones)
## Instalación y ejecución local
   1. Clonar   2. Crear la base de datos   3. Variables de entorno   4. Ejecutar
## Documentación del código   (cómo generar el Javadoc)
## Equipo y flujo de trabajo  (ramas, Issues, Projects, wiki)` },
        { t: "md", md: "Además del README, los repositorios profesionales suelen incluir: **CHANGELOG.md** (historial de versiones, con el formato *Keep a Changelog*), **CONTRIBUTING.md** (normas de ramas, mensajes y revisiones), **LICENSE** y **plantillas** para incidencias y pull requests (en GitHub, en la carpeta `.github`)." },
        { t: "test", p: "¿En qué archivo explicarías a un nuevo miembro del equipo cómo nombrar las ramas y escribir los mensajes de commit?", o: ["CHANGELOG.md", "CONTRIBUTING.md", "LICENSE", ".gitignore"], c: 1 },
        { t: "h", txt: "Javadoc" },
        { t: "md", md: "**Javadoc** genera la documentación de un programa Java en HTML a partir de comentarios especiales, que empiezan por `/**` y terminan con `*/`, colocados **justo antes** de cada clase, atributo, constructor y método. La primera frase es un resumen; después pueden venir párrafos y etiquetas:" },
        { t: "tabla", cab: ["Etiqueta", "Uso"], filas: [
          ["`@param nombre`", "Describe un parámetro de un método o constructor."],
          ["`@return`", "Describe lo que devuelve un método."],
          ["`@throws Excepción`", "Una excepción que puede lanzar y cuándo."],
          ["`@author`, `@version`", "Autoría y versión de la clase."],
          ["`@since`", "Versión en la que apareció."],
          ["`@deprecated`", "Marca algo como obsoleto e indica qué usar en su lugar."],
          ["`@see`", "Referencia a otra clase, método o URL."],
          ["`{@link Clase#metodo}`", "Enlace dentro del texto a otro elemento del código."],
          ["`{@code texto}`", "Código en línea, sin interpretar como HTML."]
        ] },
        { t: "code", titulo: "ArticuloService.java", code: `/**
 * Devuelve los datos básicos de un artículo.
 * <p>
 * Si el artículo no tiene stock, el resultado incluye el mensaje "Agotado".
 * </p>
 *
 * @param id identificador del artículo
 * @return los datos básicos, o {@code Optional.empty()} si no existe
 * @throws IllegalArgumentException si {@code id} es nulo
 * @see ArticuloRepository#findById(Object)
 */
public Optional<Map<String, Object>> buscarBasico(Integer id) { ... }` },
        { t: "md", md: "Para generarla: `javadoc -d docs -sourcepath src/main/java -subpackages com.hellin.almacen` en la terminal, `mvn javadoc:javadoc` con Maven (la web aparece dentro de `target`), o desde el IDE. **Qué documentar**: toda clase y todo método público, explicando **qué hace y para qué**, no cómo línea a línea. «Devuelve el id» sobre `getId()` no aporta nada; la descripción de un método de negocio con sus casos especiales, sí. Otros lenguajes tienen equivalentes: **JSDoc** (JavaScript), **phpDocumentor** (PHP), **Sphinx** (Python) y **Doxygen** (C, C++)." },
        { t: "relacionar", p: "¿Qué etiqueta de Javadoc usarías?", pares: [
          ["Explicar qué significa el parámetro `cantidad`", "@param"],
          ["Explicar qué devuelve el método", "@return"],
          ["Avisar de que el método lanza una excepción si el stock es negativo", "@throws"],
          ["Indicar que el método está obsoleto y qué usar en su lugar", "@deprecated"],
          ["Enlazar en el texto con otro método de otra clase", "{@link}"]
        ] },
        { t: "practica", titulo: "Un README de verdad", objetivo: "Escribir un README completo en Markdown y comprobar cómo lo muestra GitHub.",
          antes: "Usa el repositorio que subiste a GitHub en la sección anterior (o uno nuevo).",
          pasos: [
            { md: "Abre el proyecto en VS Code y crea o edita `README.md`. Abre la vista previa con `Ctrl+K V`.", cmd: "$ cd ~/Documents/ut1-commits\n$ code README.md" },
            { md: "Escribe un README para la web de Náutica Bahía que incluya: un título y dos niveles de apartados; un párrafo con **negrita**, *cursiva* y `código`; una lista de funcionalidades; los pasos numerados para verla en local; una tabla con las páginas (archivo y descripción); un bloque de código `bash` con los comandos; un enlace; y una lista de tareas pendientes." },
            { md: "Súbelo y mira cómo lo muestra GitHub en la portada del repositorio:", cmd: "$ git add README.md\n$ git commit -m \"docs: completa el README\"\n$ git push" }
          ],
          esperado: "GitHub muestra el README formateado en la portada del repositorio: la tabla como tabla, el bloque `bash` coloreado y las tareas como casillas.",
          comprobar: ["El README tiene títulos, listas, tabla, código, enlace y tareas", "Lo he visto formateado en GitHub", "Otra persona podría ver la web en local siguiendo mis pasos"]
        },
        { t: "abierta", p: "Explica la diferencia entre un buen y un mal comentario Javadoc, con un ejemplo de cada uno.", modelo: "Un **mal comentario** repite lo que ya dice el código y no aporta nada: sobre `getId()`, «Devuelve el id». Un **buen comentario** explica **qué hace y para qué**, incluyendo los casos especiales y lo que no se ve a simple vista: sobre `buscarBasico(Integer id)`, «Devuelve los datos básicos de un artículo; si no tiene stock incluye el mensaje “Agotado”», con `@param id`, `@return` explicando que devuelve `Optional.empty()` si no existe y `@throws` si el id es nulo. Se documentan todas las clases y métodos públicos, pero sin describir el código línea a línea.", claves: ["Un mal comentario repite lo obvio", "Un buen comentario explica qué hace y para qué", "Incluye los casos especiales", "Usa las etiquetas (@param, @return, @throws)", "Ejemplos concretos de cada tipo"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Con qué empiezan los comentarios Javadoc?", o: ["//", "/*", "/**", "#"], c: 2 },
          { p: "En Markdown, ¿qué produce `## Instalación`?", o: ["Un comentario", "Un título de segundo nivel", "Negrita", "Una lista"], c: 1 },
          { p: "¿Qué archivo explica a los programadores cómo instalar y ejecutar el proyecto?", o: ["LICENSE", "README.md", "CHANGELOG.md", ".gitignore"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Cuatro tipos de documentación según quién la lee: **del código** (programadores: Javadoc), **de instalación y despliegue** (README), **de uso** (wiki, guías) y **del proyecto** (CHANGELOG, normas).",
            "El formato estándar en los repositorios es **Markdown**: `#` títulos, `**negrita**`, `*cursiva*`, `` `código` ``, `- listas`, `[enlaces](url)`, tablas con `|` y bloques de código con tres comillas invertidas."
          ], tema: "los tipos de documentación de un proyecto y la sintaxis de Markdown" },
          { t: "test", p: "¿Cómo se escribe en Markdown un bloque de código JSON coloreado?", o: ["Entre etiquetas <code>", "Con tres comillas invertidas seguidas de json al principio y tres al final", "Con cuatro asteriscos", "Con > al principio de cada línea"], c: 1 },
          { t: "explica", md: [
            "Un repositorio profesional tiene: **README** (qué es, endpoints, requisitos, instalación, cómo generar la documentación, equipo), **CHANGELOG** (historial de versiones), **CONTRIBUTING** (normas de trabajo), **LICENSE** y **plantillas** en `.github`.",
            "Y en Java, **Javadoc**: comentarios `/** … */` antes de clases y métodos públicos, con `@param`, `@return`, `@throws`, `@author`, `@version`, `{@link}`… Se genera con `mvn javadoc:javadoc`."
          ], tema: "el README de una API, las plantillas del repositorio y Javadoc" },
          { t: "test", p: "¿Qué documentarías con Javadoc?", o: ["Cada línea del código", "Todas las clases y métodos públicos, explicando qué hacen y para qué", "Solo los métodos privados", "Nada: el código se explica solo"], c: 1 },
          { t: "test", p: "¿Qué comando genera la documentación Javadoc en un proyecto Maven?", o: ["mvn javadoc:javadoc", "git doc", "javac -doc", "npm run docs"], c: 0 }
        ],
        reto: {
          titulo: "Documenta una clase",
          md: [
            "Documenta con Javadoc esta clase (clase, atributos, constructor y métodos públicos), usando al menos `@param`, `@return`, `@author`, `@version` y `{@link}`:",
            "```java",
            "public class Reserva {\n    private Kayak kayak;\n    private LocalDate inicio;\n    private int dias;\n    public Reserva(Kayak kayak, LocalDate inicio, int dias) { ... }\n    public double calcularPrecio() { ... } // 10 % de descuento a partir de 3 días\n    public boolean estaActiva(LocalDate fecha) { ... }\n}",
            "```",
            "Después pide a tu IA que revise tu Javadoc con el prompt de repaso de esta sección."
          ],
          criterios: ["La clase tiene descripción, @author y @version", "El constructor documenta sus tres parámetros", "calcularPrecio explica el descuento (caso especial) y su @return", "estaActiva documenta @param y @return", "Usas {@link Kayak} en algún sitio"],
          solucion: "Ejemplo para el método: `/** Calcula el precio total de la reserva a partir del precio por día de su {@link Kayak}. <p>Si la reserva dura 3 días o más, se aplica un 10 % de descuento.</p> @return el precio total en euros, con el descuento aplicado si corresponde */`. Y para la clase: `/** Reserva de un kayak para un número de días a partir de una fecha. @author Equipo Náutica @version 1.0.0 */`."
        },
        cierre: "cada tipo de documentación tiene su lector; Markdown es el estándar de los repositorios; un README completo permite repetir el proyecto; y Javadoc explica qué hace y para qué cada clase y método público."
      }
    },

    /* =====================================================================
       7. SEGURIDAD DE LOS REPOSITORIOS
       ===================================================================== */
    {
      id: "seguridad",
      titulo: "Seguridad de los repositorios",
      objetivos: [
        "Proteger la cuenta con 2FA, tokens y claves SSH.",
        "Configurar permisos y reglas de protección de rama.",
        "Actuar correctamente ante un secreto subido por error.",
        "Elegir una licencia."
      ],
      claves: ["Verificación en dos pasos (2FA)", "Tokens de acceso con permisos limitados y caducidad", "Claves SSH ed25519: la privada en tu equipo, la pública en la plataforma", "Permisos mínimos y reglas de protección de rama", "Un secreto subido sigue en el historial: primero cambiarlo o revocarlo, después git filter-repo", "Secretos en variables de entorno o .env en el .gitignore", "Licencias: MIT y Apache 2.0 permisivas; GPL copyleft; sin LICENSE no hay permiso de reutilización"],
      bloques: [
        { t: "h", txt: "Autenticación" },
        { t: "md", md: [
          "- **Verificación en dos pasos (2FA)** en la cuenta de la plataforma: aunque roben tu contraseña, no pueden entrar.\n- **Tokens de acceso** con permisos limitados y caducidad, en lugar de la contraseña, para usar Git por HTTPS.\n- **Claves SSH**: un **par de claves**; la **privada** se queda en tu equipo y la **pública** se sube a la plataforma."
        ] },
        { t: "code", titulo: "Git Bash", code: `$ ssh-keygen -t ed25519 -C "tu_correo@ejemplo.com"   # genera el par de claves
$ cat ~/.ssh/id_ed25519.pub                          # copia la PÚBLICA a la plataforma
$ ssh -T git@github.com                              # comprueba la conexión` },
        { t: "md", md: "En GitHub la clave pública se añade en **Settings → SSH and GPG keys**." },
        { t: "test", p: "¿Qué archivo de tu par de claves SSH copias en GitHub?", o: ["~/.ssh/id_ed25519 (la privada)", "~/.ssh/id_ed25519.pub (la pública)", "Los dos", "Ninguno: GitHub la genera"], c: 1, e: "La clave **privada** nunca sale de tu equipo: ni a GitHub, ni a un compañero, ni a una IA." },
        { t: "h", txt: "Acceso y permisos" },
        { t: "md", md: "Repositorios públicos o privados; colaboradores con el **mínimo permiso necesario** (lectura, escritura, administración); y **reglas de protección de rama**, que impiden subir directamente a `main` y obligan a usar **pull requests aprobadas y con las comprobaciones superadas**. En GitHub están en **Settings → Branches** o **Rules**." },
        { t: "cuidado", titulo: "Nunca subas contraseñas ni claves al repositorio", md: [
          "Aunque después borres el archivo, **sigue en el historial**, y hay bots que rastrean las plataformas buscando claves. Si ocurre:",
          "1. **Lo primero, cambiar la contraseña o revocar la clave**: da por hecho que ya la tiene alguien.\n2. Después, limpiar el historial (`git filter-repo`).",
          "Prevención: secretos en **variables de entorno** o en un archivo `.env` incluido en el `.gitignore`. En la práctica, la contraseña de PostgreSQL se lee de una variable de entorno, nunca del código."
        ] },
        { t: "test", p: "Te das cuenta de que hace una hora subiste a un repositorio público un `.env` con la contraseña real de la base de datos. ¿Qué haces primero?", o: ["Borrar el archivo y hacer un commit nuevo", "Cambiar la contraseña de la base de datos de inmediato; después limpiar el historial", "Hacer el repositorio privado y olvidarlo", "Nada, nadie lo habrá visto en una hora"], c: 1, e: "Borrarlo no sirve (sigue en el historial) y los bots tardan minutos en encontrarla. Lo único que protege de verdad es que esa contraseña deje de funcionar." },
        { t: "h", txt: "Licencias" },
        { t: "md", md: "Un repositorio público **sin archivo LICENSE no autoriza a nadie a reutilizar el código**. **MIT** y **Apache 2.0** son **permisivas** (cualquiera puede usarlo, incluso en software cerrado, manteniendo el aviso); **GPL** obliga a que los derivados **también sean libres**." },
        { t: "relacionar", p: "Relaciona cada medida con el riesgo que reduce:", pares: [
          ["Verificación en dos pasos", "Que alguien entre en tu cuenta con tu contraseña robada"],
          ["Protección de la rama main", "Que alguien suba directamente a main sin revisión"],
          ["Token con caducidad y permisos limitados", "Que una credencial filtrada sirva para todo y para siempre"],
          ["`.env` en el `.gitignore`", "Que las contraseñas acaben en el historial del repositorio"]
        ] },
        { t: "practica", titulo: "Clave SSH y conexión con GitHub", objetivo: "Generar una clave ed25519, añadirla a GitHub y usarla en un repositorio.",
          antes: "Cuenta de GitHub. **Nunca** hagas captura, copies ni pegues en ningún sitio (tampoco en una IA) el archivo de la clave **privada** (`id_ed25519`, sin `.pub`).",
          pasos: [
            { md: "Genera el par de claves (pulsa Enter para aceptar la ruta; puedes poner una frase de paso):", cmd: "$ ssh-keygen -t ed25519 -C \"tu_correo@ejemplo.com\"" },
            { md: "Muestra y copia la clave **pública**:", cmd: "$ cat ~/.ssh/id_ed25519.pub" },
            { md: "En GitHub: **Settings → SSH and GPG keys → New SSH key**, pega la clave pública y guárdala." },
            { md: "Comprueba la conexión (la primera vez te preguntará si confías en el servidor: escribe `yes`):", cmd: "$ ssh -T git@github.com" },
            { md: "Cambia el remoto de un repositorio a SSH y prueba a subir:", cmd: "$ cd ~/Documents/ut1-commits\n$ git remote set-url origin git@github.com:TU_USUARIO/ut1-practica.git\n$ git remote -v\n$ git push" },
            { md: "Activa la **verificación en dos pasos** en GitHub (**Settings → Password and authentication**)." }
          ],
          esperado: "`ssh -T git@github.com` responde *Hi TU_USUARIO! You've successfully authenticated*. Después, `git push` funciona sin pedir contraseña.",
          comprobar: ["He generado una clave ed25519", "He subido solo la pública a GitHub", "ssh -T me saluda con mi usuario", "Mi remoto usa SSH", "Tengo activada la 2FA"],
          problemas: [["*Permission denied (publickey)*", "La clave pública no está en GitHub o no es la de ese equipo. Revisa que pegaste el contenido de `id_ed25519.pub` completo."], ["`ssh` se queda colgado", "Algunas redes bloquean el puerto 22. Prueba desde otra red o usa HTTPS con un token."]]
        },
        { t: "abierta", p: "¿Por qué se puede compartir la clave pública SSH y no la privada?", modelo: "Porque funcionan como pareja con papeles distintos. La **clave pública** solo sirve para **comprobar** que quien se conecta tiene la privada correspondiente: con ella no se puede entrar ni deducir la privada, así que se puede dar a GitHub o a cualquier servidor. La **clave privada** es la que **demuestra tu identidad**: quien la tenga puede entrar en tu nombre en todos los sitios donde esté tu pública. Por eso nunca sale de tu equipo.", claves: ["La pública solo sirve para verificar", "Con la pública no se puede entrar ni obtener la privada", "La privada demuestra la identidad", "Quien tenga la privada puede suplantarte", "La privada nunca sale de tu equipo"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué parte de una clave SSH se sube a GitHub?", o: ["La privada", "La pública", "Las dos", "Ninguna"], c: 1 },
          { p: "Subes una contraseña al repositorio y en el siguiente commit borras el archivo. ¿Está a salvo?", o: ["Sí", "No: sigue en el historial", "Solo si el repositorio es privado", "Sí, si haces git push --force"], c: 1 },
          { p: "¿Qué ocurre si un repositorio público no tiene archivo LICENSE?", o: ["Cualquiera puede reutilizar el código", "Nadie está autorizado a reutilizarlo", "Es GPL por defecto", "Es MIT por defecto"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Para proteger la cuenta: **2FA**, **tokens** con permisos limitados y caducidad (en lugar de la contraseña para HTTPS) y **claves SSH** (la privada en tu equipo, la pública en GitHub).",
            "Para proteger el repositorio: **permisos mínimos** y **protección de rama** (nada directo a main: pull request aprobada y con las comprobaciones en verde)."
          ], tema: "cómo proteger una cuenta y un repositorio de GitHub" },
          { t: "test", p: "¿Qué consigue una regla de protección de la rama main?", o: ["Que main no se pueda borrar nunca", "Impedir subir directamente a main y obligar a usar pull requests aprobadas con las comprobaciones superadas", "Cifrar el código de main", "Hacer el repositorio privado"], c: 1 },
          { t: "explica", md: [
            "La regla de oro: **nunca subas secretos**. Si ocurre, aunque borres el archivo **sigue en el historial**.",
            "Orden de actuación: **1) cambiar o revocar** la contraseña o clave (es lo único que te protege de verdad), **2) limpiar el historial** con `git filter-repo`.",
            "Prevención: variables de entorno y `.env` en el `.gitignore`."
          ], otra: "Si pierdes las llaves de casa, lo primero no es buscar dónde se cayeron: es cambiar la cerradura.", tema: "qué hacer si se sube un secreto a un repositorio de Git" },
          { t: "test", p: "¿Por qué lo primero ante un secreto filtrado es cambiarlo, y no limpiar el historial?", o: ["Porque limpiar el historial es imposible", "Porque alguien puede haberlo copiado ya (hay bots que rastrean): solo deja de ser peligroso si deja de funcionar", "Porque cambiarlo es más rápido", "No es así: primero se limpia"], c: 1 },
          { t: "explica", md: "Y las **licencias**: sin `LICENSE`, nadie puede reutilizar legalmente tu código. **MIT** y **Apache 2.0** son permisivas; **GPL** obliga a que los derivados sean también libres." },
          { t: "test", p: "Quieres que cualquiera pueda usar tu librería, incluso en programas comerciales cerrados, solo manteniendo el aviso de autoría. ¿Qué licencia encaja?", o: ["GPL", "MIT", "Ninguna", "Todos los derechos reservados"], c: 1 }
        ],
        reto: {
          titulo: "Un secreto filtrado (en un laboratorio)",
          md: "En un repositorio de prueba **privado y desechable**, sube un `.env` con una contraseña **inventada**, bórralo en el siguiente commit y demuestra con `git log -p` o `git show` que sigue en el historial. Investiga cómo se eliminaría con `git filter-repo` y explica por qué, aun así, lo primero sería cambiar la contraseña.",
          criterios: ["Demuestras que el secreto sigue en el historial tras borrarlo", "Explicas qué hace git filter-repo", "Justificas por qué hay que cambiar la contraseña primero", "Usas una contraseña inventada y un repositorio desechable"],
          pista: "`git show HEAD~1:.env` muestra el contenido del archivo tal como estaba en el commit anterior.",
          solucion: "Tras borrarlo, `git show HEAD~1:.env` sigue mostrando la contraseña. `git filter-repo --path .env --invert-paths` reescribe todo el historial sin ese archivo (y luego hay que forzar la subida y que todos vuelvan a clonar). Aun así, cualquier copia anterior (forks, clones, bots) puede tener la contraseña: por eso hay que cambiarla primero."
        },
        cierre: "2FA, tokens y claves SSH protegen la cuenta; permisos mínimos y protección de rama, el repositorio; un secreto subido se cambia primero y se limpia después; y sin LICENSE no hay permiso de reutilización."
      }
    },

    /* =====================================================================
       8. INTEGRACIÓN CONTINUA
       ===================================================================== */
    {
      id: "ci",
      titulo: "Integración continua y calidad",
      objetivos: [
        "Explicar qué es la integración continua y diferenciarla del despliegue continuo.",
        "Leer y escribir un workflow de GitHub Actions.",
        "Conocer las herramientas de monitorización de la calidad.",
        "Entender lo necesario de una API REST para la práctica."
      ],
      claves: ["CI: cada cambio se construye y se comprueba automáticamente", "GitHub Actions: YAML en .github/workflows; on, jobs, runs-on, steps, uses, run", "En YAML la sangría es sintaxis: espacios, nunca tabuladores", "Perfil h2 para probar sin PostgreSQL", "Linters (Checkstyle, ESLint), SonarQube Cloud, Dependabot, CodeQL, insignias", "API REST: recursos, métodos GET/POST/PUT/DELETE, JSON, códigos 200/201/404/500", "Spring Boot por capas: entidad, repositorio, servicio, controlador"],
      bloques: [
        { t: "md", md: "La **integración continua** (CI) consiste en que, **cada vez que alguien sube cambios, un servidor construye y comprueba el proyecto automáticamente**: compila, ejecuta las pruebas, genera la documentación. Si algo falla, el equipo lo sabe **al momento**, en lugar de descubrirlo días después cuando ya nadie recuerda qué cambió. El **despliegue continuo** (CD), que verás más adelante, además **publica** la aplicación." },
        { t: "h", txt: "GitHub Actions" },
        { t: "md", md: "En GitHub se usa **GitHub Actions**, con archivos YAML en la carpeta **`.github/workflows`**. Para el proyecto de la práctica:" },
        { t: "code", titulo: ".github/workflows/ci.yml", code: `name: Compilar y documentar
on:                               # cuándo se ejecuta
  push:
    branches: [main, develop]
  pull_request:
jobs:
  construir:
    runs-on: ubuntu-latest        # máquina virtual que pone GitHub
    env:
      SPRING_PROFILES_ACTIVE: h2  # base de datos en memoria para las pruebas
    steps:
      - uses: actions/checkout@v4          # descarga el código
      - uses: actions/setup-java@v4        # instala Java
        with:
          distribution: temurin
          java-version: '21'
      - run: ./mvnw -B verify              # compila y ejecuta las pruebas
      - run: ./mvnw -B javadoc:javadoc     # genera la documentación` },
        { t: "tabla", cab: ["Clave", "Qué significa"], filas: [
          ["`on`", "El evento que dispara el workflow: un push a main o develop, o cualquier pull request."],
          ["`jobs` → `construir`", "Un trabajo, con su nombre."],
          ["`runs-on`", "La máquina donde se ejecuta (una VM Ubuntu que pone GitHub)."],
          ["`env`", "Variables de entorno. `SPRING_PROFILES_ACTIVE: h2` hace que las pruebas usen una base de datos en memoria, porque en el servidor de integración no hay PostgreSQL."],
          ["`steps`", "Los pasos, en orden: `uses` usa una acción ya hecha; `run` ejecuta un comando."]
        ] },
        { t: "md", md: "El resultado de cada ejecución aparece en la pestaña **Actions**, en **verde** o en **rojo**, y en la propia pull request. Otras plataformas tienen sistemas equivalentes con la misma idea: **GitLab CI**, **Bitbucket Pipelines** o **Jenkins**." },
        { t: "cuidado", md: "En YAML **la sangría es parte de la sintaxis**: se usan **espacios, nunca tabuladores**. Es la causa número uno de que un workflow no funcione." },
        { t: "test", p: "¿Por qué el workflow usa `SPRING_PROFILES_ACTIVE: h2`?", o: ["Para que vaya más rápido", "Porque en la máquina de GitHub Actions no hay PostgreSQL: las pruebas usan una base de datos en memoria", "Porque H2 es obligatorio en Spring", "Para conectarse a la base de datos de producción"], c: 1 },
        { t: "ordenar", p: "Ordena los pasos del workflow:", items: ["Descargar el código (`actions/checkout`)", "Instalar Java (`actions/setup-java`)", "Compilar y ejecutar las pruebas (`./mvnw -B verify`)", "Generar el Javadoc (`./mvnw -B javadoc:javadoc`)"] },
        { t: "h", txt: "Monitorización continua de la calidad" },
        { t: "md", md: "Además de comprobar que funciona, se miden **métricas de calidad** en cada cambio: errores, vulnerabilidades, código duplicado, complejidad, cobertura de pruebas. Herramientas: **linters** (Checkstyle, ESLint), **SonarQube Cloud** (se conecta con GitHub), y **Dependabot** (avisa de dependencias con vulnerabilidades) y **CodeQL** (análisis de seguridad del código) en GitHub. Una **insignia** en el README muestra el estado del último análisis." },
        { t: "relacionar", p: "¿Qué herramienta hace cada cosa?", pares: [
          ["Avisar de que una dependencia del pom.xml tiene una vulnerabilidad conocida", "Dependabot"],
          ["Revisar el estilo del código Java según unas normas", "Checkstyle (linter)"],
          ["Analizar calidad, duplicados y cobertura y mostrarlo en un panel", "SonarQube Cloud"],
          ["Ejecutar la compilación y las pruebas en cada push", "GitHub Actions"]
        ] },
        { t: "h", txt: "Lo necesario para la práctica: APIs REST" },
        { t: "md", md: [
          "La práctica de la unidad consiste en versionar, gestionar y documentar una pequeña **API REST**. No es un módulo de programación: lo importante es el proceso. Pero hay que entender qué es:",
          "- Cada **recurso** (los artículos del almacén) tiene una dirección o **endpoint**: `/api/articulos`.\n- El **método HTTP** indica la operación: `GET` (consultar), `POST` (crear), `PUT` (modificar), `DELETE` (borrar).\n- Las respuestas se envían en **JSON**, con un **código de estado**: `200 OK`, `201 Created`, `404 Not Found`, `500 Internal Server Error`."
        ] },
        { t: "code", titulo: "Git Bash", code: `$ curl -i http://localhost:8080/api/articulos/3/basico
HTTP/1.1 200
Content-Type: application/json

{"id":3,"nombre":"Grapadora metálica","stock":0,"mensaje":"Agotado"}` },
        { t: "md", md: "Un proyecto **Spring Boot** se organiza en capas: **entidad** (la clase `Articulo`, que corresponde a la tabla), **repositorio** (acceso a la base de datos), **servicio** (la lógica de negocio, como decidir si está agotado) y **controlador** (recibe las peticiones HTTP y devuelve JSON). La configuración está en `application.properties` y se ejecuta con `./mvnw spring-boot:run`." },
        { t: "relacionar", p: "¿En qué capa de Spring Boot va cada cosa?", pares: [
          ["Recibir GET /api/articulos/3 y devolver el JSON", "Controlador"],
          ["Decidir que un artículo con stock 0 está «Agotado»", "Servicio"],
          ["Consultar la tabla articulo en PostgreSQL", "Repositorio"],
          ["La clase Articulo con sus atributos id, nombre y stock", "Entidad"]
        ] },
        { t: "practica", titulo: "Tu primer workflow (en verde y en rojo)", objetivo: "Crear un workflow de GitHub Actions sencillo, verlo pasar, provocar un fallo y arreglarlo.",
          antes: "El repositorio de prácticas subido a GitHub (con `index.html` y `README.md`). Este workflow no necesita Java: comprueba la web estática, para que veas la idea de la CI sin depender del proyecto de la práctica.",
          pasos: [
            { md: "Crea la carpeta y el workflow. Copia el bloque entero (cuidado con la sangría):", cmd: "$ cd ~/Documents/ut1-commits\n$ mkdir -p .github/workflows\n$ cat > .github/workflows/ci.yml <<'EOF'\nname: Comprobar la web\non:\n  push:\n    branches: [main]\n  pull_request:\njobs:\n  comprobar:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - name: Existen los archivos obligatorios\n        run: |\n          test -f index.html\n          test -f README.md\n      - name: La portada tiene título\n        run: grep -q \"<h1>\" index.html\nEOF" },
            { md: "Súbelo y abre la pestaña **Actions** del repositorio. Espera a que termine:", cmd: "$ git add .github\n$ git commit -m \"ci: comprueba los archivos de la web\"\n$ git push" },
            { md: "Provoca un fallo: quita el título de la portada y súbelo. Mira cómo sale en **rojo** y en qué paso.", cmd: "$ sed -i 's/<h1>.*<\\/h1>//' index.html\n$ git commit -am \"refactor: quita el título\"\n$ git push" },
            { md: "Arréglalo y comprueba que vuelve a verde:", cmd: "$ git revert --no-edit HEAD\n$ git push" }
          ],
          esperado: "La primera ejecución sale en verde con dos pasos superados. La segunda, en rojo, en el paso «La portada tiene título» (y GitHub te avisa por correo). Tras el `revert`, de nuevo en verde.",
          comprobar: ["He visto el workflow en la pestaña Actions", "He leído en qué paso falló", "He vuelto a verde con un revert", "Sé explicar qué hace cada clave del YAML"],
          problemas: [["El workflow no aparece en Actions", "Revisa que la ruta es exactamente `.github/workflows/ci.yml` y que lo subiste a `main`."], ["*Invalid workflow file*", "Error de sangría en el YAML: solo espacios y bien alineados."]]
        },
        { t: "abierta", p: "Explica qué aporta la integración continua a un equipo de tres personas que trabajan en la API del almacén.", modelo: "Cada vez que alguien sube cambios o abre una pull request, un servidor **compila y ejecuta las pruebas automáticamente** (y genera el Javadoc). Así, si un cambio rompe algo, el equipo **lo sabe al momento**, se sabe **qué commit** lo causó y se arregla cuando aún está fresco, en lugar de descubrirlo días después al juntar el trabajo. Combinada con la protección de rama, impide fusionar en `main` o `develop` código que no compila o no pasa las pruebas, de modo que esas ramas se mantienen siempre en buen estado. Además, no depende de que alguien se acuerde de probar a mano.", claves: ["Compila y prueba automáticamente en cada cambio o pull request", "Detecta los errores al momento", "Se sabe qué cambio causó el fallo", "Con protección de rama, impide fusionar código roto", "No depende de pruebas manuales"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Dónde se guardan los workflows de GitHub Actions?", o: ["En la wiki", "En la carpeta .github/workflows del repositorio", "En Settings", "En el README"], c: 1 },
          { p: "¿Qué hace la integración continua?", o: ["Publica la aplicación en producción", "Construye y comprueba automáticamente el proyecto en cada cambio", "Hace copias de seguridad", "Escribe la documentación"], c: 1 },
          { p: "¿Qué carácter no se puede usar para sangrar un YAML?", o: ["El espacio", "El tabulador", "Ninguno", "El guion"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "**Integración continua (CI)**: en cada push o pull request, un servidor compila, prueba y genera la documentación automáticamente. Si falla, se sabe al momento y se sabe qué cambio fue.",
            "El **despliegue continuo** va un paso más allá y publica la aplicación (lo verás en la UT3 y la UT7)."
          ], otra: "Es como un corrector automático que revisa cada página que entregas al editor en el momento: si hay un error, te lo devuelve enseguida, no cuando el libro ya está impreso.", tema: "qué es la integración continua y en qué se diferencia del despliegue continuo" },
          { t: "explica", md: "Un workflow de GitHub Actions es un YAML en `.github/workflows`. Fíjate en su estructura:", bloques: [{ t: "code", titulo: "ci.yml", code: "name: Compilar\non:\n  push:\n    branches: [main, develop]\n  pull_request:\njobs:\n  construir:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: ./mvnw -B verify" }, { t: "md", md: "- `on`: cuándo se ejecuta.\n- `jobs`: los trabajos.\n- `runs-on`: en qué máquina.\n- `steps`: los pasos (`uses` = acción ya hecha, `run` = comando)." }], tema: "la estructura de un workflow de GitHub Actions" },
          { t: "test", p: "En un workflow, ¿qué diferencia hay entre `uses` y `run`?", o: ["Ninguna", "uses utiliza una acción ya hecha (como actions/checkout); run ejecuta un comando", "uses ejecuta comandos de Windows y run de Linux", "run solo funciona en pull requests"], c: 1 },
          { t: "test", p: "Las pruebas de la API necesitan base de datos, pero en la máquina de GitHub Actions no hay PostgreSQL. ¿Cómo lo resuelve el workflow de la práctica?", o: ["Instalando PostgreSQL en cada paso", "Con SPRING_PROFILES_ACTIVE=h2: las pruebas usan una base de datos en memoria", "Saltándose las pruebas", "Conectándose a la base de datos de producción"], c: 1 },
          { t: "explica", md: [
            "Además, se mide la **calidad** en cada cambio: **linters** (Checkstyle, ESLint), **SonarQube Cloud**, **Dependabot** (dependencias vulnerables) y **CodeQL** (seguridad del código).",
            "Y lo justo de **API REST** para la práctica: recursos con URL (`/api/articulos`), métodos (`GET`, `POST`, `PUT`, `DELETE`), JSON y códigos (`200`, `201`, `404`, `500`). En Spring Boot, por capas: entidad, repositorio, servicio y controlador."
          ], tema: "las herramientas de calidad del código y las bases de una API REST con Spring Boot" },
          { t: "test", p: "¿Qué herramienta te avisa automáticamente de que una librería de tu proyecto tiene una vulnerabilidad conocida?", o: ["Dependabot", "Markdown", "Pandoc", "GitHub Pages"], c: 0 }
        ],
        reto: {
          titulo: "Integración continua de la API",
          md: "Añade al repositorio de la práctica (o a una copia) el workflow de los apuntes, de modo que compile, ejecute las pruebas con el perfil `h2` y genere el Javadoc en cada pull request y en cada cambio en `main` y `develop`. Provoca un error de compilación en una rama, abre una pull request y comprueba que sale en rojo. Corrígelo y comprueba que pasa a verde antes de fusionar.",
          criterios: ["El workflow se ejecuta en push a main y develop y en pull requests", "Usa el perfil h2", "Has visto un fallo en rojo en una pull request", "Lo has corregido antes de fusionar"],
          pista: "Si `./mvnw` da *Permission denied* en GitHub Actions, el archivo no tiene permiso de ejecución: `git update-index --chmod=+x mvnw` y commit."
        },
        cierre: "la CI construye y prueba cada cambio automáticamente; los workflows son YAML en .github/workflows (on, jobs, runs-on, steps); la sangría con espacios; y Dependabot, CodeQL, linters y SonarQube vigilan la calidad."
      }
    }
  ],

  cuestionario: [
    /* p: pregunta · o: opciones · c: índice de la correcta (empieza en 0) · e: explicación · s: sección para repasar */
    { s: "git", p: "¿Qué ventaja tiene un sistema de control de versiones distribuido como Git?", o: ["Solo funciona con conexión", "Cada persona tiene una copia completa del historial y puede trabajar sin conexión", "El historial solo está en el servidor", "Las ramas son costosas"], c: 1 },
    { s: "git", p: "¿Dónde guarda Git el historial de un repositorio?", o: ["En GitHub", "En la carpeta oculta .git", "En el archivo README.md", "En el área de preparación"], c: 1 },
    { s: "git", p: "¿Qué es HEAD en Git?", o: ["El primer commit del repositorio", "La referencia a la rama y el commit en que estás trabajando", "La rama main", "El servidor remoto"], c: 1 },
    { s: "git", p: "¿Cómo se calcula el hash de un commit?", o: ["Es un número aleatorio", "Con SHA-1 a partir de su contenido", "Es la fecha del commit", "Lo asigna GitHub al subirlo"], c: 1 },
    { s: "git", p: "Un archivo confirmado que acabas de editar está…", o: ["sin seguimiento", "modificado", "preparado", "confirmado"], c: 1 },
    { s: "git", p: "¿Qué comando muestra en qué estado está cada archivo?", o: ["git log", "git status", "git show", "git branch"], c: 1 },
    { s: "comandos", p: "¿Qué muestra `git diff --staged`?", o: ["Los cambios no preparados", "Los cambios preparados para el próximo commit", "El historial", "Las ramas"], c: 1 },
    { s: "comandos", p: "¿Qué hace `git restore --staged archivo`?", o: ["Borra el archivo", "Saca el archivo del área de preparación sin perder los cambios", "Descarta los cambios del archivo", "Confirma el archivo"], c: 1 },
    { s: "comandos", p: "¿Qué comando moderno sustituye a `git checkout` para cambiar de rama?", o: ["git restore", "git switch", "git move", "git change"], c: 1 },
    { s: "comandos", p: "¿Qué prefijo de Conventional Commits corresponde a «añade el endpoint de reservas»?", o: ["fix:", "feat:", "docs:", "chore:"], c: 1 },
    { s: "comandos", p: "¿Qué prefijo usarías para un commit que solo cambia el README?", o: ["feat:", "fix:", "docs:", "test:"], c: 2 },
    { s: "comandos", p: "Añades al .gitignore un archivo que ya estaba versionado. ¿Qué pasa?", o: ["Desaparece del repositorio", "Git lo sigue controlando: hay que usar git rm --cached", "Se borra de tu disco", "Git da un error"], c: 1 },
    { s: "comandos", p: "¿Cuál de estos archivos debe ir en el .gitignore de un proyecto Maven?", o: ["pom.xml", "src/main/java", "target/", "README.md"], c: 2 },
    { s: "ramas", p: "¿Cuándo se produce una fusión con avance rápido (fast-forward)?", o: ["Cuando las dos ramas han avanzado", "Cuando la rama de destino no ha cambiado desde que se creó la otra rama", "Cuando hay un conflicto", "Siempre"], c: 1 },
    { s: "ramas", p: "¿Por qué no se debe hacer rebase de una rama que ya han descargado otros compañeros?", o: ["Porque es más lento", "Porque reescribe la historia que ellos ya tienen", "Porque borra la rama", "Porque no funciona en GitHub"], c: 1 },
    { s: "ramas", p: "¿Qué comando cancela una fusión con conflictos y deja todo como antes?", o: ["git merge --abort", "git reset --soft", "git commit --amend", "git stash pop"], c: 0 },
    { s: "ramas", p: "En GitFlow, ¿qué rama contiene solo las versiones publicadas?", o: ["develop", "main", "feature", "release"], c: 1 },
    { s: "ramas", p: "En GitFlow, una rama hotfix sale de…", o: ["develop y vuelve a develop", "main y vuelve a main y a develop", "release y vuelve a main", "feature y vuelve a develop"], c: 1 },
    { s: "ramas", p: "¿Qué flujo de trabajo mantiene main siempre lista para desplegar y usa ramas cortas con pull requests?", o: ["GitFlow", "GitHub Flow", "Trunk sin ramas", "Subversion"], c: 1 },
    { s: "ramas", p: "¿Qué comando deshace un commit ya subido sin reescribir la historia?", o: ["git reset --hard", "git commit --amend", "git revert", "git restore"], c: 2 },
    { s: "ramas", p: "¿Para qué sirve git stash?", o: ["Para borrar una rama", "Para guardar cambios a medias, cambiar de rama y recuperarlos después", "Para subir cambios", "Para etiquetar una versión"], c: 1 },
    { s: "ramas", p: "La versión de la API es 1.2.3 y corriges un error sin añadir nada. ¿Qué versión publicas?", o: ["1.2.4", "1.3.0", "2.0.0", "1.2.3.1"], c: 0 },
    { s: "github", p: "¿Qué diferencia hay entre git fetch y git pull?", o: ["Ninguna", "fetch descarga sin integrar; pull descarga e integra", "fetch sube cambios", "pull solo descarga etiquetas"], c: 1 },
    { s: "github", p: "¿Qué es un fork?", o: ["Una rama local", "Una copia de un repositorio ajeno en tu cuenta", "Un conflicto de fusión", "Un tipo de commit"], c: 1 },
    { s: "github", p: "¿Qué permite una pull request?", o: ["Descargar un repositorio", "Que otra persona revise y apruebe los cambios antes de fusionarlos", "Borrar una rama remota", "Cambiar la licencia"], c: 1 },
    { s: "github", p: "¿Qué texto en la descripción de una pull request cierra la incidencia #15 al fusionarla?", o: ["ref #15", "closes #15", "see #15", "about #15"], c: 1 },
    { s: "github", p: "¿Qué comando conecta un repositorio local con uno vacío creado en GitHub?", o: ["git clone URL", "git remote add origin URL", "git pull URL", "git fork URL"], c: 1 },
    { s: "agil", p: "¿Cómo se representan los sprints en un Project de GitHub?", o: ["Con etiquetas", "Con un campo de tipo Iteration", "Con la wiki", "Con milestones obligatoriamente"], c: 1 },
    { s: "agil", p: "¿Cuál de estas es una tarea técnica y no una historia de usuario?", o: ["Como cliente quiero reservar un kayak para salir el sábado", "Crear el endpoint POST /api/reservas", "Como dueño quiero ver las reservas del día para preparar el material", "Como cliente quiero cancelar mi reserva"], c: 1 },
    { s: "agil", p: "¿Qué herramienta de Atlassian se corresponde con los Issues y los tableros de GitHub?", o: ["Confluence", "Jira", "Bitbucket", "Trello"], c: 1 },
    { s: "agil", p: "¿Para quién es principalmente la wiki de un repositorio?", o: ["Solo para quien programa", "Para documentación amplia dirigida también a quien no toca el código (cliente, soporte)", "Para guardar contraseñas", "Para los registros de CI"], c: 1 },
    { s: "documentacion", p: "En Markdown, ¿cómo se escribe una casilla de tarea sin marcar?", o: ["[ ] tarea", "- [ ] tarea", "* tarea *", "> tarea"], c: 1 },
    { s: "documentacion", p: "¿Qué archivo recoge el historial de versiones de un proyecto?", o: ["CONTRIBUTING.md", "CHANGELOG.md", "LICENSE", "README.md"], c: 1 },
    { s: "documentacion", p: "¿Qué etiqueta de Javadoc describe lo que devuelve un método?", o: ["@param", "@return", "@see", "@since"], c: 1 },
    { s: "documentacion", p: "¿Qué herramienta convierte un README.md en un documento de Word?", o: ["Javadoc", "Pandoc", "Maven", "Git"], c: 1 },
    { s: "documentacion", p: "¿Qué es JSDoc?", o: ["Un framework de JavaScript", "El equivalente de Javadoc para documentar código JavaScript", "Un linter de Java", "Una base de datos"], c: 1 },
    { s: "seguridad", p: "¿Qué clave SSH debe quedarse siempre en tu equipo?", o: ["La pública (.pub)", "La privada", "Las dos", "Ninguna"], c: 1 },
    { s: "seguridad", p: "Has subido una contraseña real a un repositorio. ¿Cuál es el primer paso?", o: ["Borrar el archivo", "Cambiar o revocar la contraseña", "Hacer el repositorio privado", "Usar git filter-repo"], c: 1 },
    { s: "seguridad", p: "¿Qué impide una regla de protección de rama en main?", o: ["Que se cree la rama", "Que se suba directamente a main sin pull request aprobada", "Que se descargue el repositorio", "Que se lean los commits"], c: 1 },
    { s: "seguridad", p: "¿Qué licencia obliga a que los programas derivados también sean libres?", o: ["MIT", "Apache 2.0", "GPL", "Ninguna"], c: 2 },
    { s: "seguridad", p: "¿Qué se recomienda usar en lugar de la contraseña de la cuenta para Git por HTTPS?", o: ["La clave privada SSH", "Un token de acceso con permisos limitados y caducidad", "El correo electrónico", "Nada"], c: 1 },
    { s: "ci", p: "¿Dónde se guardan los workflows de GitHub Actions?", o: [".github/workflows", "docs/", ".git/hooks", "src/main/resources"], c: 0 },
    { s: "ci", p: "En un workflow, ¿qué indica la clave `on`?", o: ["La máquina donde se ejecuta", "El evento que lo dispara (push, pull request…)", "Los pasos", "Las variables de entorno"], c: 1 },
    { s: "ci", p: "¿Qué diferencia hay entre la integración continua y el despliegue continuo?", o: ["Ninguna", "La CI construye y prueba cada cambio; el despliegue continuo además lo publica en producción", "La CI publica y el despliegue prueba", "El despliegue continuo no usa pruebas"], c: 1 },
    { s: "ci", p: "¿Qué herramienta de GitHub avisa de dependencias con vulnerabilidades conocidas?", o: ["CodeQL", "Dependabot", "Pages", "Projects"], c: 1 },
    { s: "ci", p: "En una API REST, ¿qué código devuelve normalmente una petición POST que crea un recurso?", o: ["200", "201", "404", "500"], c: 1 },
    { s: "ci", p: "En un proyecto Spring Boot, ¿qué capa contiene la lógica de negocio?", o: ["Controlador", "Servicio", "Repositorio", "Entidad"], c: 1 }
  ]
});
