/*
 * Repaso antes del examen (UT1, UT2 y UT3)
 * Contenido de la unidad. Cómo editarlo: ver GUIA_PROFESOR.md
 *
 * Contiene: resúmenes de lo que entra en el examen, 4 prácticas cortas (unos 15 minutos cada una)
 * y un banco de 40 preguntas de autoevaluación parecidas a las del examen.
 */
DAW.unidad({
  id: "repaso23",
  secciones: [

    /* =====================================================================
       1. CONTENEDORES (UT2)
       ===================================================================== */
    {
      id: "contenedores",
      titulo: "Contenedores, imágenes, Dockerfile, volúmenes y redes",
      objetivos: [
        "Repasar la diferencia entre contenedor y máquina virtual, y entre imagen y contenedor.",
        "Repasar las instrucciones básicas de un Dockerfile y cuándo se ejecuta cada una.",
        "Repasar volúmenes (datos que persisten), puertos y redes entre contenedores.",
        "Practicar (15 min): construir una imagen propia, reconstruirla tras un cambio y comprobar que un volumen conserva los datos."
      ],
      claves: ["Contenedor: proceso aislado que comparte el núcleo del sistema anfitrión", "Imagen: plantilla de solo lectura; el contenedor es una imagen en ejecución", "Dockerfile: FROM, COPY, RUN (al construir), CMD (al arrancar), EXPOSE (solo documenta)", "Si cambias lo que copia COPY hay que reconstruir la imagen y crear un contenedor nuevo", "Volumen con nombre: los datos sobreviven al contenedor; bind mount: carpeta tuya dentro del contenedor", "-p equipo:contenedor publica un puerto", "localhost dentro de un contenedor es el propio contenedor", "docker logs para ver por qué falla un contenedor"],
      bloques: [
        { t: "md", md: "Resumen de lo que debes tener claro de la UT2. Si algo no te suena, vuelve a la sección correspondiente de la UT2 antes de hacer la práctica." },
        {
          t: "tabla", cab: ["Concepto", "Idea clave"], filas: [
            ["**Contenedor vs. máquina virtual**", "El contenedor **comparte el núcleo** del anfitrión (arranca en segundos y pesa poco); la VM lleva su propio sistema operativo completo (aísla más, pesa más)."],
            ["**Imagen vs. contenedor**", "La imagen es una **plantilla de solo lectura**; el contenedor es una imagen **en ejecución**. De una imagen salen muchos contenedores."],
            ["**Dockerfile**", "Receta para construir una imagen: `FROM` (base), `COPY` (copia archivos), `RUN` (se ejecuta **al construir**), `CMD` (se ejecuta **al arrancar**), `EXPOSE` (solo documenta el puerto)."],
            ["**Puertos**", "`-p 8095:80` publica el puerto **80 del contenedor** en el **8095 de tu equipo**."],
            ["**Volúmenes**", "Un volumen con nombre guarda los datos **fuera del contenedor**: si borras el contenedor, los datos siguen ahí. Un *bind mount* monta una carpeta concreta de tu equipo."],
            ["**Redes**", "Los contenedores de una misma red definida por el usuario (o la que crea Compose) se encuentran **por nombre**. `localhost` dentro de un contenedor es el propio contenedor."],
            ["**Diagnóstico**", "Si un contenedor falla, lo primero es `docker logs <nombre>`."]
          ]
        },
        { t: "cuidado", titulo: "Error típico de examen", md: "Cambiar un archivo que copia el `Dockerfile` **no** actualiza el contenedor que ya está en marcha: la imagen se construyó con la versión anterior. Hay que **reconstruir la imagen** y crear un contenedor nuevo a partir de ella." },

        {
          t: "practica", titulo: "Práctica 3 · Imagen propia y datos que persisten (UT2, ~15 min)", objetivo: "Construir una imagen con un Dockerfile, ver por qué un cambio no se refleja hasta reconstruirla, mirar sus registros y comprobar que un volumen conserva los datos aunque se borre el contenedor.",
          antes: "Docker Desktop arrancado (*Engine running*) y Git Bash abierto. Usamos el puerto **8095**; si lo tienes ocupado, usa otro en todos los comandos.",
          pasos: [
            { md: "Crea una carpeta de trabajo, una página sencilla y un `Dockerfile` de dos líneas (`FROM` y `COPY`):", cmd: "$ mkdir repaso-ut2 && cd repaso-ut2\n$ echo \"<h1>Nautica Bahia v1</h1>\" > index.html\n$ printf 'FROM nginx:alpine\\nCOPY index.html /usr/share/nginx/html/index.html\\n' > Dockerfile\n$ cat Dockerfile" },
            { md: "Construye la imagen con la etiqueta `1.0` (el punto final es la carpeta de contexto) y arranca un contenedor:", cmd: "$ docker build -t nautica-web:1.0 .\n$ docker run -d --name web1 -p 8095:80 nautica-web:1.0\n$ curl http://localhost:8095" },
            { md: "Cambia la página y vuelve a pedirla **sin reconstruir**. ¿Qué ves? ¿Por qué?", cmd: "$ echo \"<h1>Nautica Bahia v2</h1>\" > index.html\n$ curl http://localhost:8095" },
            { md: "Ahora hazlo bien: construye la versión `2.0`, borra el contenedor viejo y arranca uno nuevo.", cmd: "$ docker build -t nautica-web:2.0 .\n$ docker rm -f web1\n$ docker run -d --name web2 -p 8095:80 nautica-web:2.0\n$ curl http://localhost:8095" },
            { md: "Mira el registro del contenedor: debe haber una línea por cada petición que has hecho con `curl`.", cmd: "$ docker logs web2" },
            { md: "Datos que persisten. El primer contenedor escribe un archivo en un volumen con nombre y desaparece (`--rm`); el segundo, **otro contenedor distinto**, lo lee. (El `export` evita que Git Bash estropee las rutas que empiezan por `/`.)", cmd: "$ export MSYS_NO_PATHCONV=1\n$ docker run --rm -v datos-repaso:/datos alpine sh -c \"echo hola > /datos/nota.txt\"\n$ docker run --rm -v datos-repaso:/datos alpine cat /datos/nota.txt" },
            { md: "Limpia al terminar:", cmd: "$ docker rm -f web2\n$ docker volume rm datos-repaso\n$ docker rmi nautica-web:1.0 nautica-web:2.0" }
          ],
          esperado: "Paso 2: `Nautica Bahia v1`. Paso 3: **sigue** mostrando `v1` (el contenedor usa la imagen 1.0, que ya contiene la página vieja). Paso 4: `v2`. Paso 5: líneas de acceso con la IP, la petición `GET /` y el código `200`. Paso 6: aparece `hola` aunque el contenedor que escribió el archivo ya no existe.",
          comprobar: ["Sé explicar por qué en el paso 3 seguía saliendo v1", "He reconstruido la imagen y creado un contenedor nuevo para ver v2", "He visto mis peticiones en `docker logs`", "He comprobado que el dato del volumen sobrevive al contenedor que lo escribió", "He limpiado contenedores, imagen y volumen"],
          problemas: [["`port is already allocated`", "Ese puerto ya lo usa otro contenedor o programa. Mira `docker ps` y cambia el número de la izquierda del `-p`."], ["`The container name \"/web2\" is already in use`", "Queda un contenedor de un intento anterior: `docker rm -f web2` y repite."], ["`cat: can't open '/datos/nota.txt'` o rutas con `C:/Program Files/Git`", "Falta el `export MSYS_NO_PATHCONV=1` en esta misma terminal."]]
        }
      ]
    },

    /* =====================================================================
       2. DOCKER COMPOSE (UT2)
       ===================================================================== */
    {
      id: "compose",
      titulo: "Docker Compose: servicios, redes y volúmenes",
      objetivos: [
        "Repasar la estructura de un docker-compose.yml con dos servicios.",
        "Repasar cómo se conectan los servicios entre sí y qué garantiza (y qué no) depends_on.",
        "Practicar (2 x 15 min): escribir un docker-compose.yml con una web y una base de datos, como en la parte práctica del examen."
      ],
      claves: ["docker-compose.yml: define y orquesta varios servicios con un solo comando", "services, ports, environment, volumes, build/image, depends_on", "Los servicios se ven por el nombre del servicio (db), no por localhost", "Compose crea una red propia del proyecto", "depends_on solo garantiza el orden de arranque, no que el servicio esté listo", "YAML: se sangra con espacios, nunca con tabuladores", "Contraseñas en un .env fuera de Git", "La base de datos no necesita ports: solo debe verla la red interna", "docker compose down -v borra también los volúmenes"],
      bloques: [
        { t: "md", md: "Vamos a trabajar cómo escribir un `docker-compose.yml` sencillo con **dos servicios** (una aplicación o web y una base de datos). Estas son las piezas que se piden siempre:" },
        {
          t: "code", titulo: "Esqueleto de un docker-compose.yml con dos servicios", code: `services:
  web:
    image: nginx:alpine          # o bien: build: .  (si hay un Dockerfile)
    ports:
      - "8095:80"                # equipo:contenedor
    volumes:
      - ./html:/usr/share/nginx/html:ro   # bind mount (carpeta tuya)
    depends_on:
      - db                       # solo el ORDEN de arranque

  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: cambia_esto
      MYSQL_DATABASE: nautica
    volumes:
      - datos-db:/var/lib/mysql  # volumen con nombre: los datos persisten

volumes:
  datos-db:                      # hay que declararlo aquí abajo` },
        { t: "idea", md: "`web` llega a la base de datos con el nombre **`db`** (el nombre del servicio), nunca con `localhost`: dentro de un contenedor `localhost` es el propio contenedor. Compose crea una red para el proyecto y ya hace que los servicios se encuentren por su nombre." },
        { t: "cuidado", titulo: "Dos detalles que restan puntos", md: ["El YAML se sangra con **espacios**; un tabulador da error.", "Un volumen con nombre se usa en el servicio **y** se declara en la sección `volumes:` de primer nivel."] },

        {
          t: "practica", titulo: "Práctica 1 · Una web y su base de datos (~15 min)", objetivo: "Escribir un docker-compose.yml con dos servicios (web con bind mount y base de datos con volumen), levantarlo y comprobar que los servicios se ven por su nombre.",
          antes: "Docker Desktop arrancado y Git Bash abierto. **Escribe el docker-compose.yml tú, sin copiarlo**: la solución está al final, para comprobarlo después. Puerto **8095**.",
          pasos: [
            { md: "Prepara la carpeta y la página que servirá la web:", cmd: "$ mkdir repaso-compose1 && cd repaso-compose1\n$ mkdir html\n$ echo \"<h1>Nautica Bahia</h1>\" > html/index.html" },
            { md: ["Crea `docker-compose.yml` con estos dos servicios:", "- **`web`**: imagen `nginx:alpine`; publica el puerto **80 del contenedor en el 8095**; monta la carpeta `./html` en `/usr/share/nginx/html` **en solo lectura**.", "- **`db`**: imagen `mysql:8.0`; variables `MYSQL_ROOT_PASSWORD=root_repaso`, `MYSQL_DATABASE=nautica`, `MYSQL_USER=app` y `MYSQL_PASSWORD=app_repaso`; un **volumen con nombre** `datos-db` en `/var/lib/mysql` (declarado también al final del archivo).", "- La web debe arrancar **después** de la base de datos."] },
            { md: "Comprueba que el archivo es válido antes de levantar nada (si ves tu YAML completo y ordenado, está bien):", cmd: "$ docker compose config" },
            { md: "Levanta los servicios y mira su estado:", cmd: "$ docker compose up -d\n$ docker compose ps" },
            { md: "Pide la página y comprueba que `web` encuentra a `db` **por su nombre**:", cmd: "$ curl http://localhost:8095\n$ docker compose exec web ping -c 1 db" },
            { md: "Mira los registros de la base de datos (la primera vez tarda unos 20-30 segundos; busca *ready for connections*):", cmd: "$ docker compose logs db" },
            { md: "Cambia `html/index.html` y vuelve a pedirla. ¿Hace falta reconstruir algo? ¿Por qué?", cmd: "$ echo \"<h1>Nautica Bahia (cambiada)</h1>\" > html/index.html\n$ curl http://localhost:8095" },
            { md: "Limpia al terminar (¿qué hace la `-v`?):", cmd: "$ docker compose down -v" }
          ],
          esperado: "`docker compose ps` muestra `web` y `db` en marcha, con el puerto `8095->80` en `web` (y solo el 3306 interno en `db`). `ping db` responde con una IP. Tras editar el HTML, `curl` muestra el cambio **sin reconstruir**, porque el bind mount enseña la carpeta de tu equipo dentro del contenedor.",
          comprobar: ["`docker compose config` no da errores", "Los dos servicios aparecen en marcha", "`web` hace ping a `db` por su nombre", "Sé explicar por qué el cambio del HTML se ve sin reconstruir", "Sé explicar qué hace `down -v`"],
          problemas: [["`yaml: ... found character that cannot start any token`", "Hay un tabulador. El YAML se sangra solo con espacios."], ["`service \"web\" refers to undefined volume`", "Has usado un volumen con nombre pero no lo has declarado en la sección `volumes:` de primer nivel."], ["`port is already allocated`", "Cambia el 8095 por otro puerto libre."], ["`ping: bad address 'db'`", "Compruébalo desde dentro del proyecto (`docker compose exec web ...`) y que el servicio se llama exactamente `db`."]]
        },
        {
          t: "profundiza", titulo: "Solución de la práctica 1 (mírala solo cuando hayas terminado)", bloques: [
            {
              t: "code", titulo: "docker-compose.yml", code: `services:
  web:
    image: nginx:alpine
    ports:
      - "8095:80"
    volumes:
      - ./html:/usr/share/nginx/html:ro
    depends_on:
      - db

  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: root_repaso
      MYSQL_DATABASE: nautica
      MYSQL_USER: app
      MYSQL_PASSWORD: app_repaso
    volumes:
      - datos-db:/var/lib/mysql

volumes:
  datos-db:` }
          ]
        },

        {
          t: "practica", titulo: "Práctica 2 · Una aplicación con Dockerfile, .env y base de datos interna (~15 min)", objetivo: "Combinar un servicio construido desde un Dockerfile con una base de datos que no se publica al exterior, sacando las contraseñas a un archivo .env.",
          antes: "Docker Desktop arrancado y Git Bash abierto. Puerto **8096**. De nuevo, escribe tú el `docker-compose.yml`; la solución está al final.",
          pasos: [
            { md: "Prepara la carpeta con un `Dockerfile` mínimo, una página PHP que muestra qué base de datos le han configurado y un `.env` con los valores:", cmd: "$ mkdir repaso-compose2 && cd repaso-compose2\n$ printf 'FROM php:8.2-apache\\nCOPY index.php /var/www/html/\\n' > Dockerfile\n$ printf '<?php\\necho \"<h1>App Nautica Bahia</h1>\";\\necho \"<p>Base de datos: \" . getenv(\"DB_HOST\") . \" / \" . getenv(\"DB_NAME\") . \"</p>\";\\n' > index.php\n$ printf 'APP_PORT=8096\\nDB_NAME=nautica\\nDB_USER=app\\nDB_PASSWORD=app_repaso\\nDB_ROOT_PASSWORD=root_repaso\\n' > .env\n$ printf '.env\\n' > .gitignore" },
            { md: ["Crea `docker-compose.yml` con:", "- **`app`**: se **construye** desde el `Dockerfile` de esta carpeta; publica el puerto 80 del contenedor en el puerto que indique `APP_PORT` del `.env`; recibe las variables de entorno `DB_HOST` (con el valor `db`), `DB_NAME`, `DB_USER` y `DB_PASSWORD` (estas tres, tomadas del `.env`); arranca después de `db`.", "- **`db`**: imagen `mysql:8.0` con `MYSQL_ROOT_PASSWORD`, `MYSQL_DATABASE`, `MYSQL_USER` y `MYSQL_PASSWORD` tomadas del `.env`; volumen con nombre `datos-app` en `/var/lib/mysql`; se reinicia siempre que no la pares tú; y **sin publicar ningún puerto** (nadie desde fuera debe poder conectar con la base de datos).", "En Compose, el valor de una variable del `.env` se escribe `${NOMBRE}`."] },
            { md: "Mira cómo Compose sustituye las variables (comprueba que no queda ningún `${...}` sin resolver):", cmd: "$ docker compose config" },
            { md: "Construye y levanta:", cmd: "$ docker compose up -d --build\n$ docker compose ps" },
            { md: "Abre la aplicación y comprueba que muestra `db / nautica`. Mira después en `docker compose ps` la columna de puertos: ¿cuál de los dos servicios tiene un puerto publicado? ¿Y por qué es lo correcto?", cmd: "$ curl http://localhost:8096" },
            { md: "Mira los registros de la aplicación:", cmd: "$ docker compose logs app" },
            { md: "Limpia al terminar:", cmd: "$ docker compose down -v" }
          ],
          esperado: "`curl` devuelve `App Nautica Bahia` y `Base de datos: db / nautica`. En `docker compose ps`, solo `app` muestra un puerto publicado (`8096->80`); `db` solo tiene el 3306 interno, que es lo correcto: la base de datos solo debe ser accesible desde la red interna de Compose.",
          comprobar: ["`docker compose config` muestra los valores del `.env` ya sustituidos", "`app` se construye desde el Dockerfile y `db` usa una imagen", "`db` no publica ningún puerto", "`.env` está en `.gitignore`, así que las contraseñas no irían a Git", "Sé explicar por qué `DB_HOST` vale `db` y no `localhost`"],
          problemas: [["`config` muestra `APP_PORT` vacío o avisa de variables sin definir", "Estás fuera de la carpeta donde está el `.env`, o el archivo se llama distinto (debe llamarse exactamente `.env`)."], ["`app` no compila: `failed to read dockerfile`", "El `Dockerfile` debe estar en la misma carpeta que el `docker-compose.yml` y llamarse exactamente `Dockerfile`."], ["`port is already allocated`", "Cambia `APP_PORT` en el `.env` por otro puerto libre."]]
        },
        {
          t: "profundiza", titulo: "Solución de la práctica 2 (mírala solo cuando hayas terminado)", bloques: [
            {
              t: "code", titulo: "docker-compose.yml", code: `services:
  app:
    build: .
    ports:
      - "\${APP_PORT}:80"
    environment:
      DB_HOST: db
      DB_NAME: \${DB_NAME}
      DB_USER: \${DB_USER}
      DB_PASSWORD: \${DB_PASSWORD}
    depends_on:
      - db

  db:
    image: mysql:8.0
    restart: unless-stopped
    environment:
      MYSQL_ROOT_PASSWORD: \${DB_ROOT_PASSWORD}
      MYSQL_DATABASE: \${DB_NAME}
      MYSQL_USER: \${DB_USER}
      MYSQL_PASSWORD: \${DB_PASSWORD}
    volumes:
      - datos-app:/var/lib/mysql
    # sin "ports": la base de datos solo es visible dentro de la red de Compose

volumes:
  datos-app:` }
          ]
        }
      ]
    },

    /* =====================================================================
       3. ARQUITECTURA WEB (UT3)
       ===================================================================== */
    {
      id: "arquitectura",
      titulo: "Arquitectura web, proxy inverso, servidores y logs",
      objetivos: [
        "Repasar el modelo cliente-servidor, el front-end y el back-end.",
        "Repasar qué hace un proxy inverso y por qué se pone delante de la aplicación.",
        "Repasar la diferencia entre servidor web y servidor de aplicaciones.",
        "Repasar qué registran los logs y cómo se consultan."
      ],
      claves: ["Cliente-servidor: el navegador pide, el servidor responde", "Front-end: lo que se ejecuta en el navegador y ve el usuario; back-end: lógica de negocio y acceso a la base de datos", "Las comprobaciones de seguridad van en el back-end", "HTTP es sin estado: cookies y sesiones", "Proxy inverso: recibe las peticiones externas y las reenvía a servidores internos (TLS, balanceo, un único punto de entrada)", "Servidor web: contenido estático (Nginx, Apache HTTP Server); servidor de aplicaciones: ejecuta lógica (Tomcat)", "502: el proxy no consigue hablar con el servidor de detrás", "Access log: una línea por petición; error log: los fallos", "En un contenedor los logs salen por docker logs"],
      bloques: [
        { t: "md", md: "Resumen de lo que debes tener claro de la UT3. Piensa siempre en el camino que sigue una petición desde el navegador hasta la base de datos y vuelta:" },
        { t: "flujo", nodos: [{ b: "Navegador", s: "cliente" }, { b: "Nginx", s: "proxy inverso / servidor web", hl: true }, { b: "Tomcat", s: "servidor de aplicaciones" }, { b: "Base de datos", s: "datos" }], pie: "El cliente solo conoce a Nginx. Lo estático lo entrega Nginx; lo dinámico lo reenvía a Tomcat, que ejecuta la lógica y consulta la base de datos." },
        {
          t: "tabla", cab: ["Concepto", "Idea clave"], filas: [
            ["**Cliente-servidor**", "El **cliente** (navegador) envía peticiones HTTP y muestra las respuestas; el **servidor** las atiende."],
            ["**Front-end / back-end**", "El front-end es lo que se ejecuta en el navegador y ve el usuario (HTML, CSS, JavaScript). El back-end es el código del servidor: **lógica de negocio** y acceso a la **base de datos**."],
            ["**Seguridad**", "Las comprobaciones importantes (permisos, precios, validaciones) van en el **back-end**: lo que corre en el navegador lo puede manipular el usuario."],
            ["**Proxy inverso**", "Se sitúa delante de los servidores internos: recibe las peticiones externas y las **reenvía**. Permite terminar HTTPS en un solo punto, repartir carga y no exponer los servidores internos."],
            ["**Servidor web**", "Entrega contenido **estático** (Nginx, Apache HTTP Server) y hace de proxy."],
            ["**Servidor de aplicaciones**", "**Ejecuta** la lógica de la aplicación y genera contenido dinámico (Tomcat)."],
            ["**Logs**", "El *access log* guarda una línea por petición (IP, fecha, petición, código); el *error log*, los fallos. En un contenedor, `docker logs <nombre>`; en Compose, `docker compose logs`."],
            ["**Códigos útiles**", "`200` correcto, `404` no existe, `502` el proxy no consigue hablar con el servidor de detrás (por ejemplo, Tomcat está parado)."]
          ]
        },
        { t: "idea", md: "Una regla que sirve para muchas preguntas: el **servidor web** *entrega*, el **servidor de aplicaciones** *ejecuta* y el **proxy inverso** *reenvía*." }
      ]
    },

    /* =====================================================================
       4. GIT (UT1)
       ===================================================================== */
    {
      id: "git",
      titulo: "Git: commits, ramas y .gitignore",
      objetivos: [
        "Repasar el ciclo de trabajo con Git: modificar, preparar (add) y confirmar (commit).",
        "Repasar cómo se crea una rama, se fusiona y se etiqueta una versión.",
        "Practicar (15 min): un repositorio nuevo con .gitignore, una rama de funcionalidad, una fusión y una etiqueta."
      ],
      claves: ["Estados: modificado, preparado (staging), confirmado", "git add prepara; git commit confirma", "Conventional Commits: feat:, fix:, docs:", ".gitignore evita que se suban secretos y archivos generados", "git switch -c crea y cambia de rama", "Fusión con avance rápido (fast-forward) si main no ha cambiado", "git tag -a marca una versión"],
      bloques: [
        { t: "md", md: "Repaso rápido de la UT1 en forma de práctica. Si algún comando no te suena, vuelve a la UT1 (*Comandos esenciales, buenos commits y .gitignore* y *Ramas, fusión y flujos de trabajo*)." },
        {
          t: "code", titulo: "Los comandos de esta práctica", code: `git init -b main               # repositorio nuevo con la rama main
git status                     # en qué estado está cada archivo
git add <archivo>              # lo prepara para el commit
git commit -m "tipo: mensaje"  # confirma los cambios preparados
git switch -c feature/portada  # crea una rama y se cambia a ella
git merge feature/portada      # fusiona esa rama en la actual
git log --oneline --graph --all
git tag -a v0.1.0 -m "texto"   # etiqueta una versión` },

        {
          t: "practica", titulo: "Práctica 4 · Commits, .gitignore, rama y fusión (UT1, ~15 min)", objetivo: "Hacer un ciclo completo con Git en un repositorio nuevo: commits con mensajes claros, un .gitignore que funciona, una rama de funcionalidad fusionada en main y una etiqueta.",
          antes: "Git Bash abierto y tu nombre y correo ya configurados en Git (como en la UT1). No hace falta GitHub: todo es local.",
          pasos: [
            { md: "Crea el repositorio con la rama `main`:", cmd: "$ mkdir repaso-ut1 && cd repaso-ut1\n$ git init -b main\n$ git status" },
            { md: "Crea un `README.md` y un `.gitignore` que ignore los archivos `.env` y los de extensión `.log`, y haz el primer commit con un mensaje tipo *Conventional Commits*:", cmd: "$ echo \"# Nautica Bahia\" > README.md\n$ printf '.env\\n*.log\\n' > .gitignore\n$ git add README.md .gitignore\n$ git commit -m \"docs: añade README y .gitignore\"" },
            { md: "Comprueba que `.gitignore` funciona: crea un `.env` con un secreto y un `app.log`, y mira si Git los ve. Después pregúntale a Git **por qué** los ignora.", cmd: "$ echo \"clave=secreta\" > .env\n$ echo \"traza\" > app.log\n$ git status\n$ git check-ignore -v .env app.log" },
            { md: "Crea una rama para una funcionalidad nueva, añade una portada y confírmala:", cmd: "$ git switch -c feature/portada\n$ echo \"<h1>Portada</h1>\" > index.html\n$ git add index.html\n$ git commit -m \"feat: añade la portada\"" },
            { md: "Vuelve a `main`, fusiona la rama y mira el historial. ¿Se ha creado un commit de fusión? ¿Por qué?", cmd: "$ git switch main\n$ git merge feature/portada\n$ git log --oneline --graph --all" },
            { md: "Marca esta versión con una etiqueta y borra la rama, que ya no hace falta:", cmd: "$ git tag -a v0.1.0 -m \"Primera versión\"\n$ git tag\n$ git branch -d feature/portada" }
          ],
          esperado: "Paso 3: `git status` **no** menciona `.env` ni `app.log` (solo la rama limpia), y `check-ignore -v` indica la regla de `.gitignore` que los ignora. Paso 5: `Fast-forward`, sin commit de fusión, porque `main` no había avanzado desde que se creó la rama; el historial es una línea recta con dos commits. Paso 6: la etiqueta `v0.1.0` aparece en `git tag`.",
          comprobar: ["He hecho commits pequeños con mensajes `docs:` y `feat:`", "`.env` y `app.log` no aparecen en `git status`", "Sé explicar por qué la fusión fue un avance rápido (fast-forward)", "He creado y listado la etiqueta `v0.1.0`", "He borrado la rama ya fusionada"],
          problemas: [["`Author identity unknown`", "Falta configurar tu nombre y correo: `git config --global user.name \"Tu Nombre\"` y `git config --global user.email \"tu@correo.com\"`."], ["`git status` sí muestra `.env`", "El `.gitignore` debe estar en la carpeta del repositorio y la línea debe ser exactamente `.env`. Si ya hiciste `git add` de `.env` antes de crear el `.gitignore`, saca el archivo con `git rm --cached .env`."], ["`error: The branch 'feature/portada' is not fully merged`", "Aún no has fusionado la rama en `main` (paso 5). Fusiona primero y borra después."]]
        }
      ]
    }
  ],

  cuestionario: [
    /* p: pregunta · o: opciones · c: índice de la correcta (empieza en 0) · e: explicación · s: sección para repasar
       Preguntas de repaso parecidas a las del examen. */

    /* ----- Contenedores, imágenes, Dockerfile, volúmenes y redes ----- */
    { s: "contenedores", p: "¿Cuál es la diferencia principal entre un contenedor y una máquina virtual?", o: ["El contenedor lleva su propio sistema operativo completo; la máquina virtual comparte el núcleo del anfitrión", "No hay ninguna diferencia, son dos nombres de lo mismo", "El contenedor comparte el núcleo del sistema anfitrión; la máquina virtual lleva su propio sistema operativo", "La máquina virtual no necesita memoria RAM"], c: 2, e: "Los contenedores comparten el núcleo del anfitrión, por eso arrancan en segundos y pesan poco. La VM virtualiza un ordenador entero, con su propio sistema operativo." },
    { s: "contenedores", p: "¿Por qué un contenedor arranca mucho más rápido que una máquina virtual?", o: ["Porque usa un procesador distinto", "Porque no tiene que arrancar un sistema operativo completo: solo inicia el proceso de la aplicación", "Porque está siempre en memoria", "Porque no ocupa nada de disco"], c: 1, e: "Al compartir el núcleo del anfitrión, no hay que iniciar ningún sistema operativo: solo se lanza el proceso de la aplicación." },
    { s: "contenedores", p: "Una imagen Docker es…", o: ["una plantilla de solo lectura a partir de la cual se crean contenedores", "un contenedor que está parado", "una copia de seguridad de los datos de un volumen", "un archivo de configuración de red"], c: 0, e: "La imagen es la plantilla; el contenedor es una imagen en ejecución. De una misma imagen se pueden crear muchos contenedores." },
    { s: "contenedores", p: "¿Qué relación hay entre una imagen y un contenedor?", o: ["Son lo mismo", "Un contenedor es una imagen en ejecución, con una capa de escritura encima", "Una imagen es un contenedor comprimido", "Un contenedor es un volumen con nombre"], c: 1, e: "Como una clase y sus objetos: la imagen es el molde y el contenedor es una instancia en ejecución." },
    { s: "contenedores", p: "¿Qué comando lista las imágenes que tienes descargadas en tu equipo?", o: ["docker ps", "docker volume ls", "docker network ls", "docker images"], c: 3, e: "`docker ps` lista contenedores; `docker images`, imágenes." },
    { s: "contenedores", p: "¿Qué instrucción de un Dockerfile indica la imagen de la que se parte?", o: ["BASE", "FROM", "IMAGE", "USE"], c: 1, e: "`FROM` es siempre la primera instrucción (salvo comentarios y ARG)." },
    { s: "contenedores", p: "¿Qué instrucción de un Dockerfile copia archivos del equipo a la imagen?", o: ["COPY (o ADD)", "RUN", "EXPOSE", "CMD"], c: 0, e: "`COPY` copia archivos del contexto de construcción a la imagen." },
    { s: "contenedores", p: "¿Cuál es la diferencia entre RUN y CMD en un Dockerfile?", o: ["Son sinónimos", "RUN se ejecuta al arrancar el contenedor; CMD, al construir la imagen", "RUN se ejecuta al construir la imagen; CMD define el comando que se ejecuta al arrancar el contenedor", "CMD solo funciona con Docker Compose"], c: 2, e: "`RUN` prepara la imagen (instalar paquetes, por ejemplo) y se ejecuta una vez al construirla. `CMD` es lo que hará cada contenedor al arrancar." },
    { s: "contenedores", p: "¿Para qué sirve la instrucción EXPOSE de un Dockerfile?", o: ["Publica el puerto en el equipo anfitrión", "Abre el cortafuegos del equipo", "Documenta el puerto en el que escucha la aplicación, pero no lo publica por sí sola", "Crea una red entre contenedores"], c: 2, e: "Para publicar un puerto hay que usar `-p` en `docker run` o `ports:` en Compose." },
    { s: "contenedores", p: "Has cambiado el archivo `index.html` que tu Dockerfile copia con COPY, pero el contenedor en marcha sigue mostrando la versión antigua. ¿Qué hay que hacer?", o: ["Nada: se actualiza solo en unos minutos", "Reiniciar Docker Desktop", "Reconstruir la imagen y crear un contenedor nuevo a partir de ella", "Ejecutar docker logs"], c: 2, e: "La imagen se construyó con el archivo antiguo. Hay que volver a construirla (`docker build` o `docker compose up --build`) y crear un contenedor nuevo." },
    { s: "contenedores", p: "¿Qué hace `docker run -d -p 8095:80 nginx:alpine`?", o: ["Arranca Nginx en segundo plano y publica el puerto 80 del contenedor en el 8095 de tu equipo", "Arranca Nginx en primer plano y publica el 8095 del contenedor en el 80 del equipo", "Descarga Nginx pero no lo arranca", "Cambia el puerto de Nginx a 8095 dentro del contenedor"], c: 0, e: "En `-p equipo:contenedor`, el número de la izquierda es el del equipo. `-d` lo deja en segundo plano." },
    { s: "contenedores", p: "¿Para qué sirve un volumen con nombre en Docker?", o: ["Para limitar la memoria del contenedor", "Para ocultar las variables de entorno", "Para acelerar la red", "Para que los datos sobrevivan aunque se elimine el contenedor"], c: 3, e: "Los datos de un volumen viven fuera del contenedor. Es lo que se usa para las bases de datos." },
    { s: "contenedores", p: "Eliminas un contenedor de MySQL que guardaba sus datos en un volumen con nombre. ¿Qué pasa con los datos?", o: ["Se pierden junto con el contenedor", "Siguen en el volumen y se recuperan al crear otro contenedor que use ese volumen", "Pasan a formar parte de la imagen", "Se suben automáticamente a Docker Hub"], c: 1, e: "Borrar el contenedor no borra el volumen. Solo desaparece si lo eliminas tú (`docker volume rm`, o `docker compose down -v`)." },
    { s: "contenedores", p: "¿Qué diferencia hay entre un bind mount y un volumen con nombre?", o: ["El bind mount monta una carpeta concreta de tu equipo dentro del contenedor; el volumen con nombre lo gestiona Docker", "Son exactamente lo mismo", "El volumen con nombre es una carpeta de tu equipo y el bind mount lo gestiona Docker", "El bind mount solo funciona en Linux"], c: 0, e: "El bind mount es ideal para código o configuración que editas tú; el volumen con nombre, para datos que debe gestionar Docker (bases de datos)." },
    { s: "contenedores", p: "Dentro de un contenedor, `localhost` apunta…", o: ["al equipo anfitrión", "al propio contenedor", "al contenedor de la base de datos", "a Docker Hub"], c: 1, e: "Cada contenedor tiene su propia red: `localhost` es él mismo. Para llegar a otro contenedor se usa su nombre." },
    { s: "contenedores", p: "Un contenedor se para nada más arrancar. ¿Qué es lo primero que consultas?", o: ["docker images", "docker volume ls", "docker logs <nombre del contenedor>", "docker network ls"], c: 2, e: "Los registros suelen contener el mensaje de error que explica por qué ha fallado." },

    /* ----- Docker Compose ----- */
    { s: "compose", p: "¿Qué es un archivo docker-compose.yml?", o: ["Un Dockerfile más largo", "Un archivo que define varios servicios (contenedores, redes, volúmenes, variables) para levantarlos juntos con un solo comando", "Un registro de imágenes", "Un archivo con las contraseñas de Docker Hub"], c: 1, e: "Compose describe una aplicación formada por varios contenedores y la levanta con `docker compose up`." },
    { s: "compose", p: "¿Qué hace `docker compose up -d --build`?", o: ["Reconstruye las imágenes que lo necesiten y levanta los servicios en segundo plano", "Para y elimina los servicios", "Solo muestra los registros", "Descarga imágenes pero no arranca nada"], c: 0, e: "`-d` es segundo plano y `--build` obliga a reconstruir las imágenes con `build:`." },
    { s: "compose", p: "En un docker-compose.yml con los servicios `app` y `db`, ¿cómo debe conectarse `app` a la base de datos?", o: ["Con `localhost`", "Con la dirección IP que tenga `db` en ese momento", "Con el nombre del servicio, `db`", "No puede: hay que publicar el puerto de `db` en el equipo"], c: 2, e: "Compose crea una red del proyecto en la que cada servicio se encuentra por su nombre." },
    { s: "compose", p: "¿Qué red crea Docker Compose por defecto para un proyecto?", o: ["Ninguna: los servicios quedan aislados", "Una red propia del proyecto en la que los servicios se ven por su nombre", "La red del equipo anfitrión (host)", "Una red pública accesible desde internet"], c: 1, e: "Es una red de tipo bridge creada para el proyecto." },
    { s: "compose", p: "¿Qué garantiza `depends_on` en su forma sencilla?", o: ["Que el servicio del que depende ya está listo para recibir conexiones", "Solo el orden de arranque de los contenedores", "Que se reinicie si falla", "Que ambos servicios compartan el mismo volumen"], c: 1, e: "`depends_on` espera a que el contenedor se **inicie**, no a que la aplicación de dentro (por ejemplo, MySQL) esté lista." },
    { s: "compose", p: "¿Qué carácter no se puede usar para sangrar un archivo YAML?", o: ["El espacio", "El tabulador", "Ninguno: valen los dos", "El guion para listas"], c: 1, e: "El YAML se sangra solo con espacios; un tabulador da error." },
    { s: "compose", p: "¿Qué hace `docker compose down -v`?", o: ["Para y elimina contenedores y red, y además borra los volúmenes", "Para los contenedores y conserva todo lo demás", "Solo elimina las imágenes", "Reinicia los servicios"], c: 0, e: "`down` elimina contenedores y red. La opción `-v` borra también los volúmenes: se pierden los datos." },
    { s: "compose", p: "¿Dónde conviene guardar las contraseñas de un proyecto con Compose?", o: ["Escritas en el docker-compose.yml que se sube a Git", "En un archivo `.env` que no se sube a Git (listado en .gitignore)", "En el Dockerfile", "En el README del proyecto"], c: 1, e: "El `.env` se lee con `${VARIABLE}` en el docker-compose.yml y se excluye de Git para que las contraseñas no acaben en el repositorio." },
    { s: "compose", p: "No quieres que la base de datos sea accesible desde fuera de tu servidor. ¿Qué haces en su servicio de Compose?", o: ["Publicar el puerto 3306 con `ports:`", "No poner `ports:`, para que solo la vea la red interna", "Ponerle `localhost` como nombre", "Usar un bind mount"], c: 1, e: "Sin `ports:`, la base de datos solo es accesible desde los otros servicios de la red de Compose, que es lo que se quiere." },
    { s: "compose", p: "¿Qué hace `docker compose config`?", o: ["Levanta los servicios en modo de pruebas", "Valida el archivo y muestra la configuración final, con las variables ya sustituidas", "Borra la configuración anterior", "Descarga las imágenes"], c: 1, e: "Es la forma rápida de detectar errores de sintaxis y de comprobar que el `.env` se está leyendo." },
    { s: "compose", p: "¿Qué comando muestra los registros de todos los servicios y se queda escuchando en directo?", o: ["docker compose ps", "docker compose logs -f", "docker compose top", "docker compose config"], c: 1, e: "`logs` muestra los registros; `-f` (*follow*) sigue mostrándolos según llegan." },

    /* ----- Arquitectura web, proxy inverso, servidores y logs ----- */
    { s: "arquitectura", p: "En una arquitectura cliente-servidor, ¿qué papel tiene el navegador?", o: ["Es el servidor que ejecuta la lógica de negocio", "Es el cliente: envía peticiones y muestra las respuestas", "Es la base de datos", "Es el proxy inverso"], c: 1, e: "El navegador pide; el servidor responde." },
    { s: "arquitectura", p: "En una aplicación web con tres capas, ¿cuál es el orden correcto desde el usuario hasta los datos?", o: ["Datos → lógica → presentación", "Presentación → lógica de negocio → datos", "Lógica → presentación → datos", "Presentación → datos → lógica"], c: 1, e: "El usuario interactúa con la presentación (front-end), que habla con la lógica (back-end), que accede a los datos." },
    { s: "arquitectura", p: "¿Qué parte de una aplicación web se ejecuta en el navegador y es lo que ve el usuario?", o: ["El back-end", "El front-end", "La base de datos", "El proxy inverso"], c: 1, e: "El front-end es HTML, CSS y JavaScript que corre en el navegador." },
    { s: "arquitectura", p: "¿De qué se encarga el back-end de una aplicación web?", o: ["Del diseño y los colores de las páginas", "De la lógica de negocio y del acceso a la base de datos", "De resolver nombres de dominio", "De dibujar el menú en el navegador"], c: 1, e: "El back-end corre en el servidor y es quien decide qué se puede hacer y quien consulta los datos." },
    { s: "arquitectura", p: "Una tienda debe comprobar que el usuario tiene permiso para hacer una compra. ¿Dónde debe hacerse esa comprobación?", o: ["Solo en el front-end, para que sea más rápido", "En el back-end, porque lo que corre en el navegador lo puede manipular el usuario", "En el navegador y en ningún otro sitio", "En el proxy inverso exclusivamente"], c: 1, e: "Las validaciones de seguridad van en el servidor; las del front-end son solo comodidad para el usuario." },
    { s: "arquitectura", p: "¿Qué significa que HTTP sea un protocolo «sin estado»?", o: ["Que no devuelve códigos de estado", "Que cada petición se procesa de forma independiente y el servidor no recuerda las anteriores", "Que no se puede usar con HTTPS", "Que el servidor no guarda nunca nada en disco"], c: 1, e: "Para recordar al usuario (carrito, sesión) se usan cookies y sesiones." },
    { s: "arquitectura", p: "¿Qué función cumple un proxy inverso como Nginx delante de una aplicación?", o: ["Ejecuta el código de la aplicación", "Recibe las peticiones externas y las reenvía a los servidores internos", "Almacena los datos de la base de datos", "Sustituye al Dockerfile"], c: 1, e: "Es el único punto de entrada: reenvía las peticiones y puede encargarse de HTTPS o de repartir la carga." },
    { s: "arquitectura", p: "¿Cuál de estas NO es una función típica de un proxy inverso?", o: ["Repartir las peticiones entre varios servidores (balanceo de carga)", "Terminar la conexión HTTPS en un único punto", "Ejecutar la lógica de negocio de la aplicación", "Reenviar cada petición al servicio interno que corresponda"], c: 2, e: "La lógica de negocio la ejecuta el servidor de aplicaciones, no el proxy." },
    { s: "arquitectura", p: "¿Qué ventaja tiene que los servidores internos no sean accesibles directamente desde internet y solo lo sea el proxy inverso?", o: ["Que la aplicación funciona más rápido siempre", "Que hay un único punto de entrada que proteger y vigilar", "Que ya no hace falta usar HTTPS", "Que la aplicación no necesita logs"], c: 1, e: "Menos puertas abiertas: solo el proxy está expuesto, y los servidores internos quedan detrás." },
    { s: "arquitectura", p: "¿Cuál es la diferencia principal entre un servidor web y un servidor de aplicaciones?", o: ["No hay ninguna diferencia real", "El servidor web entrega sobre todo contenido estático; el servidor de aplicaciones ejecuta la lógica de la aplicación", "El servidor de aplicaciones solo sirve imágenes", "El servidor web necesita siempre una base de datos"], c: 1, e: "Servidor web: Nginx o Apache HTTP Server. Servidor de aplicaciones: Tomcat, que ejecuta código Java." },
    { s: "arquitectura", p: "De estos servidores, ¿cuál es un servidor de aplicaciones Java?", o: ["Nginx", "Apache HTTP Server", "Apache Tomcat", "Docker Hub"], c: 2, e: "Apache HTTP Server y Tomcat son productos distintos: el primero es un servidor web y el segundo, un servidor de aplicaciones." },
    { s: "arquitectura", p: "Nginx está delante de Tomcat y Tomcat está parado. ¿Qué código HTTP devuelve normalmente Nginx?", o: ["200", "404", "502", "301"], c: 2, e: "502 (*Bad Gateway*): el proxy no ha conseguido hablar con el servidor de detrás." },
    { s: "arquitectura", p: "¿Qué registra el *access log* de un servidor web como Nginx?", o: ["Solo los errores internos del servidor", "Una línea por cada petición recibida (IP, fecha, petición y código de respuesta)", "Los datos de la base de datos", "Las contraseñas de los usuarios"], c: 1, e: "Los errores internos van al *error log*." },
    { s: "arquitectura", p: "¿Para qué sirve el *error log* de un servidor?", o: ["Para guardar los fallos y avisos del propio servidor, que ayudan a diagnosticar problemas", "Para acelerar la web", "Para almacenar las páginas HTML", "Para guardar las sesiones de los usuarios"], c: 0, e: "Cuando algo falla, el error log suele decir por qué." },
    { s: "arquitectura", p: "Un contenedor con una aplicación web no responde. ¿Dónde miras primero para saber qué pasa?", o: ["En los registros del contenedor (`docker logs`)", "En el Dockerfile, siempre", "En la lista de imágenes", "En los volúmenes"], c: 0, e: "Docker recoge lo que la aplicación escribe por la salida estándar y la de errores; `docker logs` lo muestra." }
  ]
});
