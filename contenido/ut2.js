/*
 * UT2 · Virtualización y contenedores
 * Contenido de la unidad. Cómo editarlo: ver GUIA_PROFESOR.md
 */
DAW.unidad({
  id: "ut2",
  secciones: [

    /* =====================================================================
       1. SERVIDORES Y MÁQUINAS VIRTUALES
       ===================================================================== */
    {
      id: "servidores",
      titulo: "¿Dónde corre la aplicación? Servidores y máquinas virtuales",
      objetivos: [
        "Explicar qué es un servidor y qué problema resuelven la máquina virtual, la nube y el contenedor.",
        "Describir los recursos de una máquina virtual y el papel del hipervisor.",
        "Justificar el uso de Ubuntu Server en los servidores."
      ],
      claves: ["Servidor: ordenador encendido 24/7 que ofrece servicios", "Máquina virtual: ordenador simulado con su propio sistema operativo; hipervisor (VirtualBox, VMware, Hyper-V)", "Recursos de una VM: vCPU, RAM, disco virtual, red virtual, ISO", "La nube: alquilar servidores en un centro de datos", "Ubuntu Server LTS: Linux, sin entorno gráfico, apt", "VM, nube y contenedores se combinan"],
      bloques: [
        { t: "md", md: [
          "En la UT1 guardaste el código de Náutica Bahía en GitHub. Pero ese código no está publicado en ningún sitio: vive en un repositorio y en tu portátil. Para que un cliente pueda abrir la web desde su móvil hace falta un ordenador **encendido 24 horas**, conectado a internet y con el software adecuado instalado y configurado. Ese ordenador es un **servidor**.",
          "Esta unidad trata de cómo conseguir ese servidor **sin comprar hardware**: primero con máquinas virtuales y después, sobre todo, con contenedores."
        ] },
        { t: "idea", md: "El objetivo de la unidad no es programar, sino aprender a **empaquetar y ejecutar aplicaciones de forma repetible**. El código de las prácticas es sencillo; lo que se evalúa es el proceso: crear, probar, documentar y compartir." },
        { t: "h", txt: "Tres opciones, tres problemas resueltos" },
        { t: "md", md: [
          "Náutica Bahía quiere publicar su web. Cada opción resuelve un problema que la anterior deja abierto:",
          "1. **Comprar un ordenador y dedicarlo a ello.** Caro, ocupa sitio y consume electricidad; si mañana necesitas otro para pruebas, compras otro. La **máquina virtual** lo resuelve: con un único ordenador físico se simulan muchos servidores.\n2. **Alquilar un servidor a otra empresa.** Ya no compras ni mantienes hardware, y el servidor está en un centro de datos con buena conexión: es **la nube**.\n3. **Empaquetar la aplicación para que no dependa del servidor.** Una máquina virtual es un ordenador completo: pesa gigas y tarda en arrancar. El **contenedor** empaqueta solo la aplicación y lo que necesita, y funciona igual en tu portátil, en el del compañero y en la nube.",
          "No son tecnologías rivales: **en un servidor real se combinan**. Lo habitual es alquilar una máquina virtual en la nube y, dentro de ella, ejecutar los servicios en contenedores."
        ] },
        { t: "tabla", cab: ["Concepto", "Qué es"], filas: [
          ["**Servidor**", "Ordenador encendido 24/7 que ofrece servicios a otros ordenadores."],
          ["**Máquina virtual (VM)**", "Ordenador simulado dentro de otro, con su propio sistema operativo."],
          ["**Contenedor**", "Proceso aislado que empaqueta una aplicación y sus dependencias, compartiendo el núcleo del sistema."],
          ["**Hipervisor**", "Programa que crea y gestiona máquinas virtuales (VirtualBox, VMware, Hyper-V)."]
        ] },
        { t: "h", txt: "Qué contiene una máquina virtual" },
        { t: "md", md: "Al crear una VM en VirtualBox defines una ficha con recursos que el hipervisor **toma prestados** de tu ordenador real:" },
        { t: "tabla", cab: ["Recurso", "Qué es"], filas: [
          ["**vCPU**", "Procesadores virtuales: cada uno es un hilo de ejecución sobre los núcleos reales."],
          ["**RAM**", "Memoria reservada mientras la VM está encendida. Es el recurso que más limita cuántas VM puedes tener a la vez."],
          ["**Disco virtual**", "Un archivo del anfitrión que el sistema invitado ve como un disco duro completo."],
          ["**Red virtual**", "Tarjetas de red que conectan la VM con tu red real o con redes internas."],
          ["**ISO**", "Imagen del disco de instalación, que se «inserta» como si fuera un CD."]
        ] },
        { t: "relacionar", p: "Relaciona cada recurso de la máquina virtual con lo que es:", pares: [
          ["vCPU", "Hilo de ejecución sobre los núcleos reales"],
          ["Disco virtual", "Un archivo del anfitrión que la VM ve como un disco"],
          ["ISO", "Imagen del disco de instalación del sistema"],
          ["RAM", "Memoria reservada mientras la VM está encendida"]
        ] },
        { t: "test", p: "Tu portátil tiene 16 GB de RAM y quieres tener encendidas a la vez varias VM de 4 GB. ¿Qué recurso te limitará primero?", o: ["El disco, porque cada VM es un archivo", "La RAM, porque cada VM reserva la suya mientras está encendida", "La red virtual", "La ISO"], c: 1, e: "Cada VM reserva su memoria y el anfitrión también necesita la suya: con 16 GB, tres VM de 4 GB ya dejan el equipo justo." },
        { t: "h", txt: "Por qué Ubuntu Server" },
        { t: "md", md: [
          "El sistema operativo que se instala en los servidores del módulo es **Ubuntu Server LTS** (*Long Term Support*, con años de actualizaciones). Tres razones:",
          "- **Linux** es el sistema de la inmensa mayoría de los servidores web del mundo.\n- La edición **Server no trae entorno gráfico**: consume poca memoria y tiene menos superficie de ataque.\n- Su gestor de paquetes (**apt**) instala casi cualquier servicio con un comando.",
          "Si ya usas Git Bash, ya conoces los comandos básicos de Linux (`ls`, `cd`, `cat`, `grep`). Ubuntu Server es ese mismo entorno como sistema operativo completo."
        ] },
        { t: "abierta", p: "Explica por qué en la práctica real se combinan la nube, las máquinas virtuales y los contenedores, en lugar de elegir solo una de las tres.", modelo: "Porque cada una resuelve un problema distinto. La **nube** evita comprar y mantener hardware: alquilas capacidad en un centro de datos. Lo que alquilas suele ser una **máquina virtual**, porque el proveedor reparte sus servidores físicos entre muchos clientes, cada uno con su sistema operativo aislado. Y dentro de esa VM se ejecutan los servicios en **contenedores**, que empaquetan cada aplicación con sus dependencias, arrancan en segundos y funcionan igual en el portátil del desarrollador y en el servidor. Se complementan: la nube da el sitio, la VM el ordenador y el contenedor la forma repetible de ejecutar la aplicación.", claves: ["La nube evita comprar y mantener hardware", "En la nube se alquilan normalmente máquinas virtuales", "Los contenedores empaquetan la aplicación y funcionan igual en cualquier sitio", "Concluye que no son rivales: se complementan"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué es un hipervisor?", o: ["Un tipo de contenedor", "Un programa que crea y gestiona máquinas virtuales", "Un servidor web", "Un sistema operativo de servidor"], c: 1 },
          { p: "¿Qué tiene una máquina virtual que no tiene un contenedor?", o: ["Su propio sistema operativo completo", "Una aplicación", "Variables de entorno", "Puertos"], c: 0 },
          { p: "¿Por qué Ubuntu Server no trae entorno gráfico?", o: ["Porque es una versión de prueba", "Para consumir menos recursos y reducir la superficie de ataque", "Porque Linux no tiene entorno gráfico", "Para que no se pueda usar en portátiles"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Un **servidor** es un ordenador encendido 24/7 que ofrece servicios a otros. Para publicar la web de Náutica Bahía hace falta uno. Tres formas de conseguirlo:",
            "1. **Máquina virtual**: simular muchos ordenadores dentro de uno real, con un **hipervisor** (VirtualBox, VMware, Hyper-V).\n2. **La nube**: alquilar servidores en un centro de datos.\n3. **Contenedor**: empaquetar solo la aplicación con lo que necesita, para que funcione igual en cualquier sitio.",
            "Y no compiten: lo normal es una VM alquilada en la nube con contenedores dentro."
          ], otra: "Piénsalo como vivienda. Comprar un ordenador es comprarte una casa. Una VM es dividir esa casa en pisos independientes. La nube es alquilar un piso en un edificio de otro. Y el contenedor es una maleta bien hecha: te mudas a cualquier piso y en cinco minutos tienes todo funcionando igual.", tema: "servidor, máquina virtual, nube y contenedor" },
          { t: "test", p: "Náutica Bahía no quiere comprar ni mantener hardware. ¿Qué opción resuelve exactamente eso?", o: ["Una máquina virtual en el portátil del dueño", "Alquilar un servidor en la nube", "Un contenedor", "Un hipervisor"], c: 1 },
          { t: "explica", md: [
            "Una VM se define con una ficha de recursos que se toman prestados del ordenador real:",
            "- **vCPU** (hilos sobre los núcleos reales), **RAM** (reservada mientras está encendida: el recurso que más limita), **disco virtual** (un archivo), **red virtual** e **ISO** (el disco de instalación).",
            "Y el sistema que instalamos en servidores es **Ubuntu Server LTS**: Linux, sin entorno gráfico (menos consumo y menos riesgo) y con **apt** para instalar servicios."
          ], tema: "los recursos de una máquina virtual y por qué se usa Ubuntu Server" },
          { t: "test", p: "¿Qué es el disco virtual de una VM, visto desde el ordenador anfitrión?", o: ["Una partición nueva del disco real", "Un archivo", "Un disco USB", "Memoria RAM"], c: 1 },
          { t: "test", p: "¿Qué significa LTS en «Ubuntu Server LTS»?", o: ["Linux Total Server", "Long Term Support: versión con soporte y actualizaciones durante años", "Light Text System", "Que no tiene entorno gráfico"], c: 1 },
          { t: "abierta", p: "Con tus palabras: ¿por qué se dice que la nube, las VM y los contenedores no son rivales?", modelo: "Porque se combinan: en la nube se alquilan normalmente máquinas virtuales, y dentro de ellas se ejecutan las aplicaciones en contenedores. La nube evita el hardware, la VM da un servidor aislado con su sistema operativo y el contenedor hace que la aplicación funcione igual en cualquier sitio.", claves: ["En la nube se alquilan VM", "Dentro de la VM se usan contenedores", "Cada una resuelve un problema distinto"] }
        ],
        reto: {
          titulo: "Dimensiona el laboratorio",
          md: [
            "Mira los recursos de tu portátil (en Windows: **Administrador de tareas → Rendimiento**): núcleos, RAM y espacio libre en disco.",
            "Responde: ¿cuántas máquinas virtuales Ubuntu Server de 2 vCPU y 2 GB de RAM podrías tener encendidas a la vez sin que el portátil se arrastre? ¿Y si cada una tiene un disco virtual de 25 GB? Justifica qué recurso te limita."
          ],
          criterios: ["Has consultado los recursos reales de tu equipo", "Reservas memoria para el propio Windows", "Identificas el recurso que limita primero"],
          pista: "Deja al menos 4-6 GB de RAM para Windows y tus programas. Recuerda que los discos virtuales dinámicos crecen según se usan.",
          solucion: "Con 16 GB de RAM y 8 hilos, dejando unos 6 GB para Windows, caben unas 4-5 VM de 2 GB: la **RAM** es el límite. El disco puede limitar también si tienes poco espacio libre, aunque los discos dinámicos no ocupan los 25 GB desde el principio. Por eso, para varios servicios, los contenedores son mucho más ligeros."
        },
        cierre: "servidor, VM, nube y contenedor resuelven problemas distintos y se combinan; la RAM es el recurso que más limita las VM; y en los servidores usamos Ubuntu Server LTS."
      }
    },

    /* =====================================================================
       2. CONTENEDORES Y DOCKER
       ===================================================================== */
    {
      id: "contenedores",
      titulo: "Contenedores y Docker",
      objetivos: [
        "Explicar qué es un contenedor por dentro (namespaces y cgroups).",
        "Comparar máquina virtual y contenedor.",
        "Distinguir imagen, contenedor y registro.",
        "Describir la arquitectura cliente-demonio de Docker y por qué Docker Desktop usa WSL 2."
      ],
      claves: ["Contenedor: proceso de Linux aislado; namespaces (lo que ve) y cgroups (lo que consume)", "Los contenedores comparten el núcleo del anfitrión", "VM frente a contenedor: tamaño, arranque, aislamiento", "Imagen (plantilla de solo lectura por capas), contenedor (imagen en ejecución) y registro (Docker Hub)", "Cliente docker y demonio dockerd", "Docker Desktop crea una VM Linux (WSL 2)", "Los contenedores son efímeros"],
      bloques: [
        { t: "md", md: "Las VM tienen un inconveniente para desplegar aplicaciones: pesan gigas, tardan en arrancar y arrastran un sistema operativo completo por cada aplicación. Los **contenedores** resuelven el mismo problema con otro enfoque: en lugar de simular un ordenador entero, empaquetan la aplicación con lo que necesita y la ejecutan como un **proceso aislado**." },
        { t: "h", txt: "Cómo funciona un contenedor por dentro" },
        { t: "md", md: [
          "Un contenedor **no es un ordenador simulado**. Es un proceso normal de Linux al que el núcleo le pone **anteojeras** y **límites**:",
          "- **namespaces**: limitan lo que el proceso **ve**: su propia lista de procesos, su propio nombre de máquina, sus interfaces de red, su sistema de archivos.\n- **cgroups**: limitan lo que el proceso puede **consumir**: memoria, CPU.",
          "Todos los contenedores **comparten el núcleo** del sistema operativo anfitrión. Por eso arrancan en segundos y pesan megas, no gigas."
        ] },
        { t: "relacionar", p: "¿Qué función del núcleo hace cada cosa?", pares: [
          ["Que el contenedor solo vea sus propios procesos", "namespaces"],
          ["Que el contenedor no pueda usar más de 512 MB de RAM", "cgroups"],
          ["Que el contenedor tenga su propio nombre de máquina", "namespaces"],
          ["Que el contenedor no acapare toda la CPU", "cgroups"]
        ] },
        { t: "h", txt: "Máquina virtual frente a contenedor" },
        { t: "tabla", cab: ["", "Máquina virtual", "Contenedor"], filas: [
          ["**Qué empaqueta**", "Un ordenador completo con su sistema operativo.", "Una aplicación y sus dependencias."],
          ["**Núcleo**", "Uno por máquina virtual.", "El del anfitrión, compartido."],
          ["**Tamaño típico**", "Gigabytes.", "Decenas o cientos de megabytes."],
          ["**Arranque**", "Decenas de segundos o minutos.", "Segundos o menos."],
          ["**Aislamiento**", "Fuerte (hardware virtual).", "Menor (comparten núcleo)."],
          ["**Cuántos caben**", "Pocos.", "Muchos."],
          ["**Úsalo cuando…**", "necesitas otro sistema operativo o aislamiento máximo.", "quieres empaquetar, repetir y escalar aplicaciones."]
        ] },
        { t: "idea", md: "Los contenedores **no son máquinas virtuales ligeras**: son procesos del anfitrión con vistas restringidas. Por eso un contenedor Linux **no puede ejecutarse nativamente en Windows ni en macOS**: Docker Desktop crea por debajo una máquina virtual Linux (**WSL 2** o Hyper-V) y los contenedores corren allí." },
        { t: "test", p: "¿Por qué un contenedor arranca en segundos y una máquina virtual tarda mucho más?", o: ["Porque los contenedores usan discos más rápidos", "Porque el contenedor es un proceso que usa el núcleo ya arrancado del anfitrión; la VM tiene que arrancar su propio sistema operativo", "Porque los contenedores no tienen archivos", "Porque Docker es más moderno"], c: 1 },
        { t: "h", txt: "Imagen, contenedor y registro" },
        { t: "md", md: [
          "Tres palabras que se confunden al principio:",
          "- Una **imagen** es la **plantilla de solo lectura**: el sistema de archivos y los programas necesarios (por ejemplo, Nginx instalado sobre Alpine Linux). Está formada por **capas** apiladas, y varias imágenes pueden compartir capas sin duplicar espacio.\n- Un **contenedor** es **una imagen en ejecución**: un proceso aislado con una capa de escritura encima. De una misma imagen se pueden arrancar muchos contenedores. Es la misma relación que entre una **clase** y sus **objetos**.\n- Un **registro** es un almacén de imágenes en internet. El más conocido es **Docker Hub**. Una imagen se identifica por `nombre:etiqueta`, por ejemplo `nginx:alpine` o `postgres:16`."
        ] },
        { t: "relacionar", p: "Siguiendo la analogía de la programación orientada a objetos:", pares: [
          ["Imagen", "La clase (la plantilla)"],
          ["Contenedor", "Un objeto (una instancia en ejecución)"],
          ["Registro (Docker Hub)", "Un repositorio donde se publican las plantillas"]
        ] },
        { t: "h", txt: "Arquitectura de Docker" },
        { t: "md", md: [
          "Docker es cliente-servidor:",
          "- El **cliente** es el comando `docker` que escribes en la terminal.\n- El **demonio** (`dockerd`) corre en segundo plano como servicio y es el que crea los contenedores, guarda las imágenes y descarga lo que falte del registro.",
          "Por eso, si Docker Desktop no está arrancado, el comando `docker` existe pero falla con *Cannot connect to the Docker daemon*: el cliente no encuentra al demonio."
        ] },
        { t: "cuidado", md: "Los contenedores son **efímeros**: se crean, se destruyen y se vuelven a crear sin pena. **Todo lo que escribas dentro de uno desaparece cuando lo borras.** Para lo que tiene que sobrevivir (una base de datos, las subidas de los usuarios) existen los **volúmenes**." },
        { t: "test", p: "Ejecutas `docker ps` y aparece «error during connect … Is the docker daemon running?». ¿Qué pasa?", o: ["Docker no está instalado", "El cliente docker funciona, pero no encuentra el demonio: Docker Desktop no está arrancado", "No tienes contenedores", "Falta conexión a internet"], c: 1 },
        { t: "practica", titulo: "Primeros contenedores", objetivo: "Comprobar que Docker funciona, ver la diferencia entre imagen y contenedor y comprobar que lo de dentro de un contenedor es efímero.",
          antes: "Docker Desktop instalado y arrancado (icono de la ballena, *Engine running*). Trabaja en Git Bash.",
          pasos: [
            { md: "Comprueba que el cliente encuentra al demonio y ejecuta el contenedor de prueba:", cmd: "$ docker version\n$ docker run hello-world" },
            { md: "Lista las imágenes descargadas y todos los contenedores (también los parados). ¿Por qué `hello-world` aparece parado?", cmd: "$ docker images\n$ docker ps -a" },
            { md: "Arranca **dos contenedores** de la misma imagen de Alpine y escribe un archivo dentro de uno:", cmd: "$ docker run -d --name uno alpine sleep 3600\n$ docker run -d --name dos alpine sleep 3600\n$ docker exec uno sh -c \"echo hola > /saludo.txt\"\n$ docker exec uno cat /saludo.txt\n$ docker exec dos cat /saludo.txt" },
            { md: "Mira los procesos que ve un contenedor: solo los suyos (namespaces).", cmd: "$ docker exec uno ps" },
            { md: "Borra `uno` y crea otro con el mismo nombre. ¿Sigue el archivo?", cmd: "$ docker rm -f uno\n$ docker run -d --name uno alpine sleep 3600\n$ docker exec uno cat /saludo.txt" },
            { md: "Limpia:", cmd: "$ docker rm -f uno dos" }
          ],
          esperado: "`hello-world` imprime su mensaje y termina (por eso queda parado). `dos` no tiene el archivo de `uno`: cada contenedor tiene su capa de escritura. `ps` dentro de un contenedor muestra uno o dos procesos. Al recrear `uno`, el archivo ha desaparecido: los contenedores son efímeros.",
          comprobar: ["He ejecutado hello-world", "Sé distinguir docker images de docker ps -a", "He comprobado que dos contenedores de la misma imagen no comparten lo que escriben", "He comprobado que al borrar un contenedor se pierde lo escrito dentro"],
          problemas: [["`error during connect`", "Arranca Docker Desktop y espera a *Engine running*."], ["`docker exec` dice que el contenedor no está en marcha", "Comprueba con `docker ps` que está *Up*; si no, revisa que pusiste `sleep 3600`."]]
        },
        { t: "abierta", p: "Explica la diferencia entre una imagen y un contenedor, y qué pasa con los datos escritos dentro de un contenedor cuando se borra.", modelo: "Una **imagen** es una plantilla de solo lectura, formada por capas, con el sistema de archivos y los programas que necesita la aplicación. Un **contenedor** es una imagen en ejecución: un proceso aislado con una capa de escritura propia encima de la imagen. De una imagen se pueden crear muchos contenedores, como objetos de una clase. Lo que se escribe dentro de un contenedor va a su capa de escritura, así que **se pierde al borrarlo**; para conservar datos hay que usar volúmenes.", claves: ["La imagen es una plantilla de solo lectura (por capas)", "El contenedor es una imagen en ejecución", "De una imagen salen muchos contenedores", "Lo escrito en el contenedor se pierde al borrarlo", "Menciona los volúmenes para persistir"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué comparten todos los contenedores de un mismo anfitrión?", o: ["La memoria RAM entera", "El núcleo del sistema operativo", "El mismo sistema de archivos", "La misma IP"], c: 1 },
          { p: "¿Qué es una imagen de Docker?", o: ["Una captura de pantalla del contenedor", "Una plantilla de solo lectura a partir de la que se crean contenedores", "Un contenedor parado", "Un archivo de configuración YAML"], c: 1 },
          { p: "¿Qué ocurre con un archivo escrito dentro de un contenedor (sin volumen) cuando se borra el contenedor?", o: ["Se guarda en la imagen", "Se pierde", "Se sube a Docker Hub", "Pasa al siguiente contenedor"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Un **contenedor** es un proceso normal de Linux con dos tipos de restricciones del núcleo:",
            "- **namespaces**: lo que **ve** (sus procesos, su red, sus archivos).\n- **cgroups**: lo que **consume** (memoria, CPU).",
            "Comparte el **núcleo** del anfitrión, por eso arranca en segundos y pesa megas. Y por eso en Windows hace falta una VM Linux por debajo (WSL 2), que crea Docker Desktop."
          ], otra: "Imagina un piso compartido donde cada inquilino lleva unas gafas que solo le dejan ver su habitación (namespaces) y tiene un límite de enchufes (cgroups). Todos usan la misma estructura del edificio (el núcleo), pero cada uno cree que vive solo.", tema: "cómo funciona un contenedor: namespaces, cgroups y núcleo compartido" },
          { t: "test", p: "¿Qué ventaja tiene una máquina virtual frente a un contenedor?", o: ["Arranca más rápido", "Ocupa menos", "Tiene un aislamiento más fuerte y puede ejecutar otro sistema operativo", "Caben más en un servidor"], c: 2 },
          { t: "explica", md: [
            "Las tres palabras clave:",
            "- **Imagen**: plantilla de solo lectura, por capas (`nginx:alpine`).\n- **Contenedor**: una imagen en ejecución, con su capa de escritura. Clase → objeto.\n- **Registro**: almacén de imágenes (Docker Hub).",
            "Y la arquitectura: el **cliente** `docker` le pide las cosas al **demonio** `dockerd`, que es quien de verdad crea los contenedores."
          ], tema: "la diferencia entre imagen, contenedor y registro en Docker" },
          { t: "test", p: "¿Cuántos contenedores puedes arrancar a partir de la imagen `nginx:alpine`?", o: ["Uno", "Dos", "Tantos como quieras (con nombres y puertos distintos)", "Ninguno: primero hay que convertirla"], c: 2 },
          { t: "explica", md: [
            "Una idea que lo cambia todo: los contenedores son **efímeros**. Se crean y se destruyen sin pena, y lo que escribes dentro **desaparece al borrarlos**.",
            "Por eso nunca se «arregla» un contenedor entrando en él: se cambia la imagen o la configuración y se crea uno nuevo. Y lo que debe sobrevivir va en **volúmenes** (lo verás en la sección de persistencia)."
          ], tema: "por qué los contenedores son efímeros y qué implica" },
          { t: "practica", md: "A tu portátil: comprueba con tus ojos que dos contenedores no comparten lo que escriben y que lo escrito se pierde al borrar.", titulo: "Contenedores efímeros", objetivo: "Comprobar que cada contenedor tiene su propia capa de escritura y que se pierde al borrarlo.",
            pasos: [
              { cmd: "$ docker run -d --name uno alpine sleep 3600\n$ docker run -d --name dos alpine sleep 3600\n$ docker exec uno sh -c \"echo hola > /saludo.txt\"\n$ docker exec dos cat /saludo.txt" },
              { cmd: "$ docker rm -f uno\n$ docker run -d --name uno alpine sleep 3600\n$ docker exec uno cat /saludo.txt\n$ docker rm -f uno dos" }
            ],
            esperado: "Las dos lecturas fallan con *No such file or directory*: `dos` no ve el archivo de `uno`, y el nuevo `uno` tampoco." }
        ],
        reto: {
          titulo: "Explícaselo a tu abuela",
          md: "Escribe un párrafo de no más de 6 líneas que explique a alguien sin conocimientos técnicos qué es un contenedor, en qué se diferencia de una máquina virtual y por qué a las empresas les interesa. Después pide a tu IA que lo critique con el prompt de repaso de esta sección.",
          criterios: ["No usas términos técnicos sin explicarlos", "Queda claro que el contenedor comparte el sistema del ordenador y la VM no", "Mencionas al menos una ventaja para las empresas (arranque, tamaño, repetibilidad)"],
          solucion: "Ejemplo: «Una máquina virtual es como montar un ordenador entero, con su propio Windows o Linux, dentro de otro: pesa mucho y tarda en encenderse. Un contenedor es más bien una caja con un programa y todo lo que necesita, que usa el sistema del ordenador donde está. Por eso arranca en segundos y ocupa poco. A las empresas les interesa porque la caja funciona igual en el ordenador del programador y en el servidor: se acabó el “en mi ordenador funcionaba”.»"
        },
        cierre: "un contenedor es un proceso aislado con namespaces y cgroups que comparte el núcleo; imagen es plantilla, contenedor es instancia y registro es almacén; y los contenedores son efímeros."
      }
    },

    /* =====================================================================
       3. COMANDOS ESENCIALES
       ===================================================================== */
    {
      id: "comandos",
      titulo: "Comandos esenciales de Docker",
      objetivos: [
        "Ejecutar contenedores con las opciones -d, -p, -e, -v y --name.",
        "Gestionar contenedores: listar, parar, arrancar, borrar, ver registros y entrar en ellos.",
        "Gestionar imágenes: descargar, listar, borrar, etiquetar y subir.",
        "Evitar el problema de las rutas en Git Bash."
      ],
      claves: ["docker run con -d, -p host:contenedor, -e, -v, --name, --network", "docker ps, ps -a, stop, start, rm, rm -f, logs, exec -it, inspect", "docker images, pull, rmi, build -t, tag, push", "Puerto publicado host:contenedor", "MSYS_NO_PATHCONV=1 en Git Bash"],
      bloques: [
        { t: "md", md: "Con una docena de comandos harás el 90 % del trabajo diario con Docker. No hace falta memorizarlos de golpe: lo importante es entender **qué hace cada opción**, porque las mismas ideas reaparecen después en Docker Compose." },
        { t: "h", txt: "Crear y ejecutar contenedores" },
        { t: "tabla", cab: ["Comando", "Qué hace"], filas: [
          ["`docker run <imagen>`", "Crea y ejecuta un contenedor a partir de una imagen (si no la tienes, la descarga)."],
          ["`docker run -d …`", "En segundo plano (*detached*): te devuelve la terminal."],
          ["`docker run -p 8090:80 …`", "Publica el puerto **8090 del equipo** en el **80 del contenedor**."],
          ["`docker run -v datos:/ruta …`", "Monta un volumen o una carpeta del equipo dentro del contenedor."],
          ["`docker run -e VAR=valor …`", "Pasa una variable de entorno."],
          ["`docker run --name web …`", "Pone un nombre legible al contenedor."],
          ["`docker run --network red …`", "Conecta el contenedor a una red creada por ti."]
        ] },
        { t: "md", md: [
          "El `-p` merece un momento. Se escribe **`equipo:contenedor`**. El contenedor tiene sus propios puertos aislados (Nginx escucha en su 80); con `-p 8090:80` le dices a Docker «lo que llegue al 8090 de mi portátil, llévalo al 80 de ese contenedor». Por eso puedes tener tres Nginx a la vez, todos escuchando en su 80, publicados en el 8090, el 8091 y el 8092.",
          "En el módulo evitamos el 8080 y el 8081 porque los sueles tener ocupados con otras asignaturas."
        ] },
        { t: "completar", p: "Completa el comando para arrancar Nginx en segundo plano, llamado `web`, y accesible en `http://localhost:8090` (Nginx escucha en el 80 del contenedor):", texto: "docker run ___ --name web -p ___ nginx:alpine", r: [["-d", "--detach"], ["8090:80"]], e: "Primero el puerto del equipo, después el del contenedor." },
        { t: "test", p: "¿Qué hace `-p 8095:3000`?", o: ["Publica el 3000 del equipo en el 8095 del contenedor", "Publica el 8095 del equipo en el 3000 del contenedor", "Limita la memoria a 8095 MB", "Abre los puertos del 3000 al 8095"], c: 1 },
        { t: "h", txt: "Gestionar contenedores" },
        { t: "tabla", cab: ["Comando", "Qué hace"], filas: [
          ["`docker ps`", "Lista los contenedores en ejecución."],
          ["`docker ps -a`", "Lista **todos**, también los parados."],
          ["`docker stop <id>` / `docker start <id>`", "Para / vuelve a arrancar un contenedor."],
          ["`docker rm <id>`", "Elimina un contenedor (debe estar parado)."],
          ["`docker rm -f <id>`", "Para y elimina de una vez."],
          ["`docker logs <id>`", "Muestra lo que ha escrito el contenedor (su salida). Con `-f`, en directo."],
          ["`docker exec -it <id> sh`", "Abre una terminal dentro del contenedor."],
          ["`docker inspect <id>`", "Toda su configuración, en JSON."]
        ] },
        { t: "md", md: "En `<id>` puedes poner el nombre (`web`) o las primeras letras del identificador que muestra `docker ps`." },
        { t: "relacionar", p: "¿Qué comando usarías?", pares: [
          ["La base de datos no arranca y quieres saber por qué", "docker logs"],
          ["Quieres ver los contenedores que se pararon con un error", "docker ps -a"],
          ["Quieres abrir una terminal dentro del contenedor para mirar sus archivos", "docker exec -it"],
          ["Quieres borrar un contenedor que está en marcha", "docker rm -f"],
          ["Quieres averiguar qué volúmenes y variables tiene un contenedor", "docker inspect"]
        ] },
        { t: "h", txt: "Imágenes" },
        { t: "tabla", cab: ["Comando", "Qué hace"], filas: [
          ["`docker images`", "Lista las imágenes descargadas."],
          ["`docker pull nginx:alpine`", "Descarga una imagen del registro."],
          ["`docker rmi nginx:alpine`", "Borra una imagen."],
          ["`docker build -t nautica-web:1.0 .`", "Construye una imagen a partir de un Dockerfile."],
          ["`docker tag app:1.0 usuario/app:1.0`", "Pone otra etiqueta (otro nombre) a una imagen."],
          ["`docker push usuario/app:1.0`", "Sube una imagen a un registro."]
        ] },
        { t: "h", txt: "Las rutas en Git Bash" },
        { t: "cuidado", titulo: "Rutas en Git Bash", md: [
          "Git Bash traduce automáticamente a rutas de Windows los argumentos que empiezan por `/`. Con Docker esto estropea opciones como `-v datos:/var/lib/mysql` y aparecen errores como *invalid mode* o rutas con `C:/Program Files/Git/...`.",
          "Solución: ejecuta al abrir la terminal `export MSYS_NO_PATHCONV=1` (vale para esa terminal), o escribe la ruta del contenedor con doble barra (`//var/lib/mysql`). Y recuerda: en PowerShell la continuación de línea no es `\\` sino el acento grave."
        ] },
        { t: "practica", titulo: "Un Nginx con tu web", objetivo: "Practicar run, ps, logs, exec, stop, start y rm con un contenedor real que sirve tu propia página.",
          antes: "Docker Desktop arrancado. Crea una carpeta de trabajo, por ejemplo `~/Documents/ut2-comandos`, y entra en ella.",
          pasos: [
            { md: "Prepara Git Bash y una página:", cmd: "$ export MSYS_NO_PATHCONV=1\n$ mkdir -p ~/Documents/ut2-comandos/web && cd ~/Documents/ut2-comandos\n$ echo '<h1>Náutica Bahía</h1><p>Servido desde un contenedor</p>' > web/index.html" },
            { md: "Arranca Nginx montando tu carpeta `web` (con `$(pwd)` le das la ruta completa) en la carpeta que sirve Nginx:", cmd: "$ docker run -d --name web -p 8090:80 -v \"$(pwd)/web\":/usr/share/nginx/html:ro nginx:alpine" },
            { md: "Comprueba que está en marcha y ábrelo en el navegador (`http://localhost:8090`):", cmd: "$ docker ps\n$ curl http://localhost:8090" },
            { md: "Cambia la página **en tu carpeta** y recarga el navegador. ¿Has tenido que reiniciar algo?", cmd: "$ echo '<h1>Náutica Bahía</h1><p>Página modificada sin tocar el contenedor</p>' > web/index.html" },
            { md: "Mira los registros y entra en el contenedor para ver la carpeta montada:", cmd: "$ docker logs web\n$ docker exec -it web sh\n# (dentro) ls /usr/share/nginx/html  y después  exit" },
            { md: "Para el contenedor, mira que ya no sale en `docker ps` pero sí en `docker ps -a`, y vuelve a arrancarlo:", cmd: "$ docker stop web\n$ docker ps\n$ docker ps -a\n$ docker start web" },
            { md: "Bórralo:", cmd: "$ docker rm -f web" }
          ],
          esperado: "La página se ve en `http://localhost:8090`; al cambiar el archivo de tu carpeta, el cambio aparece al recargar, porque la carpeta está montada (no copiada). `docker logs` muestra una línea por cada petición.",
          comprobar: ["He publicado un puerto con -p y he abierto la web", "He montado una carpeta con -v y he visto el cambio al instante", "He leído los registros y he entrado en el contenedor", "Sé la diferencia entre docker ps y docker ps -a"],
          problemas: [["La página sale vacía o con el «Welcome to nginx»", "La ruta del `-v` no es correcta. Comprueba que ejecutas el comando desde la carpeta que contiene `web` y que hiciste el `export MSYS_NO_PATHCONV=1`."], ["`docker exec -it` dice *the input device is not a TTY*", "En algunas versiones de Git Bash hay que anteponer `winpty`: `winpty docker exec -it web sh`."], ["`port is already allocated`", "Usa otro puerto: `-p 8095:80`."]]
        },
        { t: "abierta", p: "Tienes tres contenedores de Nginx y los tres escuchan en el puerto 80. ¿Cómo es posible acceder a los tres desde tu navegador a la vez? Explica qué hace la opción -p.", modelo: "Cada contenedor tiene su propia red aislada (namespaces), así que los tres pueden escuchar en **su** puerto 80 sin chocar. La opción `-p equipo:contenedor` publica un puerto del equipo anfitrión y lo redirige al del contenedor. Publicándolos con `-p 8090:80`, `-p 8091:80` y `-p 8092:80`, accedes a cada uno por un puerto distinto de tu portátil (`localhost:8090`, `8091` y `8092`). Lo que no se puede es publicar dos contenedores en el **mismo puerto del equipo**.", claves: ["Cada contenedor tiene su red y sus puertos aislados", "-p es puerto del equipo : puerto del contenedor", "Cada uno se publica en un puerto distinto del equipo", "No se pueden publicar dos en el mismo puerto del equipo"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué hace la opción -d en docker run?", o: ["Borra el contenedor al terminar", "Ejecuta el contenedor en segundo plano", "Descarga la imagen", "Activa la depuración"], c: 1 },
          { p: "En `-p 8090:80`, ¿qué es el 8090?", o: ["El puerto del contenedor", "El puerto del equipo anfitrión", "El número de procesos", "La memoria"], c: 1 },
          { p: "¿Qué comando muestra también los contenedores parados?", o: ["docker ps", "docker ps -a", "docker images", "docker logs"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "`docker run` crea y arranca un contenedor. Sus opciones clave:",
            "- `-d`: en segundo plano.\n- `-p equipo:contenedor`: publicar un puerto.\n- `-e VAR=valor`: variable de entorno (contraseñas, configuración).\n- `-v origen:destino`: montar un volumen o una carpeta.\n- `--name`: un nombre legible."
          ], tema: "las opciones de docker run: -d, -p, -e, -v y --name" },
          { t: "test", p: "Quieres pasarle a un contenedor de MySQL la contraseña de root. ¿Qué opción usas?", o: ["-p", "-v", "-e MYSQL_ROOT_PASSWORD=...", "--name"], c: 2 },
          { t: "explica", md: [
            "El `-p` es el que más se confunde. Recuerda: **primero el equipo, luego el contenedor**.",
            "Cada contenedor tiene sus puertos aislados, así que tres Nginx pueden escuchar todos en su 80. Para llegar a ellos desde el navegador, los publicas en puertos distintos de tu portátil: `-p 8090:80`, `-p 8091:80`, `-p 8092:80`."
          ], otra: "Piensa en un edificio de oficinas (tu portátil) con una centralita. Cada empresa de dentro tiene su extensión 80. La centralita dice: «si llaman al 8090, pásalo a la extensión 80 de la empresa A».", tema: "cómo funciona la publicación de puertos -p en Docker" },
          { t: "test", p: "Ejecutas `docker run -d -p 8090:80 nginx:alpine` dos veces seguidas. ¿Qué pasa la segunda vez?", o: ["Funciona: se crean dos contenedores en el 8090", "Falla porque el puerto 8090 del equipo ya está ocupado (port is already allocated)", "Sustituye al primero", "Falla porque la imagen ya está descargada"], c: 1 },
          { t: "explica", md: [
            "Para el día a día:",
            "- `docker ps` (en marcha) y `docker ps -a` (todos).\n- `docker logs <nombre>`: **lo primero que miras cuando algo no arranca**.\n- `docker exec -it <nombre> sh`: entrar a mirar.\n- `docker stop`, `start`, `rm`, `rm -f`.\n- Imágenes: `images`, `pull`, `rmi`, `build -t`, `tag`, `push`.",
            "Y en Git Bash, antes de usar rutas que empiecen por `/`: `export MSYS_NO_PATHCONV=1`."
          ], tema: "los comandos de gestión de contenedores e imágenes de Docker" },
          { t: "test", p: "Un contenedor de base de datos se para nada más arrancar. ¿Qué comando te dirá probablemente por qué?", o: ["docker images", "docker logs <nombre>", "docker pull", "docker tag"], c: 1 },
          { t: "abierta", p: "Explica qué hace cada parte de este comando: `docker run -d --name db -e MYSQL_ROOT_PASSWORD=clave -v datos:/var/lib/mysql mysql:8.0`", modelo: "Crea y arranca un contenedor a partir de la imagen `mysql:8.0` (`docker run`). `-d` lo ejecuta en segundo plano. `--name db` le pone el nombre `db`. `-e MYSQL_ROOT_PASSWORD=clave` le pasa una variable de entorno con la contraseña de root. `-v datos:/var/lib/mysql` monta el volumen con nombre `datos` en la carpeta donde MySQL guarda sus datos, para que no se pierdan al borrar el contenedor. No publica ningún puerto, así que la base de datos no es accesible desde fuera de Docker.", claves: ["docker run crea y arranca a partir de mysql:8.0", "-d segundo plano", "--name db pone el nombre", "-e pasa la contraseña como variable de entorno", "-v monta un volumen para que los datos persistan", "Observa que no hay -p"] }
        ],
        reto: {
          titulo: "Tres webs a la vez",
          md: [
            "Sin mirar los apuntes, consigue tener en marcha **a la vez** tres contenedores de Nginx con páginas distintas:",
            "- `http://localhost:8090` → «Kayaks»\n- `http://localhost:8091` → «Paddle surf»\n- `http://localhost:8092` → «Vela»",
            "Cada uno con su propia carpeta montada. Después, para el de «Vela», comprueba que los otros dos siguen funcionando y bórralos todos."
          ],
          criterios: ["Los tres responden a la vez en su puerto", "Cada uno sirve su carpeta con -v", "Usas nombres con --name", "Sabes parar uno sin afectar a los demás"],
          pista: "Tres carpetas (`kayaks`, `paddle`, `vela`) con su `index.html`, y tres `docker run` que solo cambian el nombre, el puerto del equipo y la carpeta.",
          solucion: "`export MSYS_NO_PATHCONV=1`; crear las carpetas con su `index.html`; después `docker run -d --name kayaks -p 8090:80 -v \"$(pwd)/kayaks\":/usr/share/nginx/html:ro nginx:alpine` y lo mismo con `paddle` en el 8091 y `vela` en el 8092. `docker stop vela`, comprobar los otros dos con curl y `docker rm -f kayaks paddle vela`."
        },
        cierre: "docker run con -d, -p equipo:contenedor, -e, -v y --name; docker logs es lo primero que miras; y en Git Bash, export MSYS_NO_PATHCONV=1."
      }
    },

    /* =====================================================================
       4. DOCKERFILE
       ===================================================================== */
    {
      id: "dockerfile",
      titulo: "Construir imágenes: el Dockerfile",
      objetivos: [
        "Escribir un Dockerfile con las instrucciones FROM, WORKDIR, COPY, RUN, ENV, EXPOSE, USER y CMD.",
        "Construir y ejecutar una imagen propia.",
        "Aplicar buenas prácticas: imágenes ligeras, .dockerignore, versiones fijas, sin secretos.",
        "Entender un Dockerfile multi-etapa."
      ],
      claves: ["Dockerfile: instrucciones que se ejecutan de arriba abajo; cada una añade una capa", "FROM, WORKDIR, COPY, RUN, ENV, EXPOSE, USER, ENTRYPOINT/CMD", "RUN se ejecuta al construir; CMD al arrancar el contenedor", "EXPOSE documenta, no publica", "docker build -t nombre:etiqueta .", "Buenas prácticas: alpine/slim, .dockerignore, versiones fijas, sin credenciales, usuario no root", "Multi-etapa: construir en una imagen y copiar solo el resultado a otra ligera"],
      bloques: [
        { t: "md", md: "Hasta ahora has usado imágenes de otros (`nginx`, `mysql`). Para desplegar **tu** aplicación necesitas tu propia imagen, y la receta para construirla es un **Dockerfile**: un archivo de texto con instrucciones que Docker ejecuta **de arriba abajo**. Cada instrucción añade una **capa** a la imagen." },
        { t: "h", txt: "Instrucciones clave" },
        { t: "tabla", cab: ["Instrucción", "Qué hace"], filas: [
          ["`FROM`", "Imagen de partida. Toda imagen se construye sobre otra."],
          ["`WORKDIR`", "Carpeta de trabajo dentro de la imagen (las siguientes instrucciones se ejecutan ahí)."],
          ["`COPY`", "Copia archivos desde tu carpeta de proyecto hacia la imagen."],
          ["`RUN`", "Ejecuta un comando **al construir** la imagen (instalar paquetes, compilar)."],
          ["`ENV`", "Define una variable de entorno con un valor por defecto."],
          ["`EXPOSE`", "**Documenta** en qué puerto escucha la aplicación. **No lo publica**: eso lo hace `-p`."],
          ["`USER`", "Usuario con el que se ejecutará el contenedor (mejor que root)."],
          ["`ENTRYPOINT` / `CMD`", "Comando que se ejecuta **al arrancar** el contenedor."]
        ] },
        { t: "cuidado", md: "La confusión más habitual: **`RUN` se ejecuta una vez, al construir la imagen**; **`CMD` se ejecuta cada vez que arranca un contenedor**. Instalar Nginx es `RUN`; arrancar Nginx es `CMD`." },
        { t: "profundiza", titulo: "Entonces, ¿`ENTRYPOINT` y `CMD` son lo mismo?", bloques: [
          { t: "md", md: [
            "Casi, y por eso se confunden tanto. `CMD` indica el comando por defecto, pero **se puede sobrescribir entero** si al hacer `docker run` añades algo al final (`docker run mi-imagen bash` ignora el `CMD` del Dockerfile y ejecuta `bash` en su lugar). `ENTRYPOINT` fija el programa que **siempre** se ejecuta, y lo que pongas al final de `docker run` se le pasa como argumento, no lo sustituye.",
            "Se combinan mucho: `ENTRYPOINT [\"nginx\"]` + `CMD [\"-g\", \"daemon off;\"]` significa «este contenedor siempre ejecuta `nginx`, y por defecto con estos parámetros, pero si quieres puedes cambiarle los parámetros sin tocar el programa que arranca». Para la mayoría de tus prácticas, usar solo `CMD` es suficiente y más sencillo; `ENTRYPOINT` lo verás sobre todo en imágenes oficiales ya hechas."
          ] }
        ] },
        { t: "relacionar", p: "¿Qué instrucción necesitas?", pares: [
          ["Partir de la imagen oficial de PHP con Apache", "FROM"],
          ["Instalar la extensión pdo_mysql durante la construcción", "RUN"],
          ["Meter el código de tu proyecto en la imagen", "COPY"],
          ["Indicar el comando que arranca la aplicación", "CMD"],
          ["Documentar que la aplicación escucha en el puerto 8080", "EXPOSE"]
        ] },
        { t: "h", txt: "Ejemplo: la web estática de Náutica Bahía" },
        { t: "code", titulo: "Dockerfile", code: `FROM nginx:alpine
COPY index.html contacto.html /usr/share/nginx/html/` },
        { t: "md", md: "Dos líneas: «parte de Nginx sobre Alpine y copia dentro mis dos páginas». No hace falta `CMD`: la imagen de Nginx ya trae el suyo. Se construye y se ejecuta así (el punto final es la carpeta del proyecto, el **contexto** de construcción):" },
        { t: "code", titulo: "Git Bash", code: `$ docker build -t nautica-web:1.0 .
$ docker run -d --name web -p 8090:80 nautica-web:1.0` },
        { t: "test", p: "¿Qué diferencia hay entre montar la web con `-v` (como en la sección anterior) y copiarla con `COPY` en un Dockerfile?", o: ["Ninguna", "Con -v los archivos están en tu equipo y los cambios se ven al momento; con COPY quedan dentro de la imagen, que se puede compartir y desplegar en cualquier sitio, pero hay que reconstruirla para cambiarlos", "COPY es más lento al arrancar", "-v solo funciona con bases de datos"], c: 1, e: "Para desarrollar, `-v`; para desplegar o compartir, `COPY` en la imagen. Es exactamente la diferencia entre los entornos local y dev de la P3." },
        { t: "h", txt: "Buenas prácticas" },
        { t: "md", md: [
          "- **Imágenes ligeras** (`alpine`, `slim`): menos megas, menos vulnerabilidades.\n- **Minimizar capas**: cada `RUN`, `COPY` o `ADD` crea una; agrupa comandos relacionados.\n- **`.dockerignore`**: excluye lo que no debe entrar en la imagen (`.git`, `.env`, `node_modules`, `target/`). Funciona como un `.gitignore`.\n- **Fijar versiones**: `postgres:16`, no `postgres:latest`, que puede cambiar cualquier día.\n- **Nunca credenciales en la imagen**: los secretos se pasan al arrancar (`-e`), nunca al construir. Cualquiera que tenga la imagen puede leer lo que va dentro.\n- **Usuario no root** con `USER`."
        ] },
        { t: "test", p: "¿Por qué no se debe poner `ENV DB_PASSWORD=MiClaveReal` en un Dockerfile?", o: ["Porque ENV no admite contraseñas", "Porque la contraseña queda dentro de la imagen y cualquiera que tenga la imagen (o el Dockerfile en Git) puede verla", "Porque ralentiza la construcción", "Porque Docker la borra"], c: 1 },
        { t: "h", txt: "Dockerfile multi-etapa" },
        { t: "md", md: "En la **P4 (Astro)** viste un Dockerfile en dos etapas. La idea: para **compilar** necesitas herramientas pesadas (Node, npm, dependencias de desarrollo), pero para **servir** el resultado solo necesitas los archivos compilados. Así que se compila en una imagen y se copia **solo el resultado** a otra imagen ligera:" },
        { t: "code", titulo: "Dockerfile multi-etapa", code: `FROM node:22 AS build            # etapa 1: compilar
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:22-alpine              # etapa 2: servir
WORKDIR /app
RUN npm install -g serve
COPY --from=build /app/dist ./dist     # solo el resultado
EXPOSE 5000
CMD ["serve", "-s", "dist", "-l", "5000"]` },
        { t: "test", p: "En el Dockerfile anterior, ¿qué contiene la imagen final?", o: ["Node completo, el código fuente y node_modules", "Node Alpine, serve y la carpeta dist compilada", "Solo el código fuente", "Las dos etapas enteras"], c: 1, e: "La etapa `build` se descarta: solo se copia `dist` a la imagen final. Por eso pesa mucho menos." },
        { t: "practica", titulo: "Tu primera imagen", objetivo: "Escribir un Dockerfile, construir la imagen, ejecutarla y comprobar la diferencia con montar una carpeta.",
          antes: "Docker Desktop arrancado. Carpeta de trabajo `~/Documents/ut2-imagen`.",
          pasos: [
            { md: "Prepara el proyecto con dos páginas y un `.dockerignore`:", cmd: "$ mkdir -p ~/Documents/ut2-imagen && cd ~/Documents/ut2-imagen\n$ echo '<h1>Náutica Bahía</h1><a href=\"contacto.html\">Contacto</a>' > index.html\n$ echo '<h1>Contacto</h1><p>Puerto de Mazarrón</p>' > contacto.html\n$ echo 'secreto' > .env\n$ printf '.git\\n.env\\n' > .dockerignore" },
            { md: "Escribe el Dockerfile:", cmd: "$ printf 'FROM nginx:alpine\\nCOPY index.html contacto.html /usr/share/nginx/html/\\n' > Dockerfile\n$ cat Dockerfile" },
            { md: "Construye la imagen y fíjate en los pasos (uno por instrucción). Comprueba que aparece en la lista:", cmd: "$ docker build -t nautica-web:1.0 .\n$ docker images | grep nautica" },
            { md: "Ejecútala y ábrela en el navegador:", cmd: "$ docker run -d --name web -p 8090:80 nautica-web:1.0\n$ curl http://localhost:8090/contacto.html" },
            { md: "Cambia `index.html` en tu carpeta y recarga. ¿Cambia? ¿Por qué no, si con `-v` sí cambiaba?", cmd: "$ echo '<h1>Versión 2</h1>' > index.html\n$ curl http://localhost:8090" },
            { md: "Para ver el cambio hay que construir una **versión nueva** de la imagen y sustituir el contenedor:", cmd: "$ docker build -t nautica-web:2.0 .\n$ docker rm -f web\n$ docker run -d --name web -p 8090:80 nautica-web:2.0\n$ curl http://localhost:8090" },
            { md: "Comprueba que el `.env` no ha entrado en la imagen gracias al `.dockerignore` (aunque no lo copiábamos, es la red de seguridad):", cmd: "$ docker run --rm nautica-web:2.0 ls /usr/share/nginx/html" },
            { md: "Limpia:", cmd: "$ docker rm -f web" }
          ],
          esperado: "La imagen se construye en dos pasos. El cambio en `index.html` **no** aparece hasta reconstruir, porque la página está copiada dentro de la imagen. Tienes dos versiones etiquetadas (`1.0` y `2.0`), así que podrías volver a la anterior en segundos.",
          comprobar: ["He escrito y construido un Dockerfile", "Sé explicar por qué el cambio no aparecía sin reconstruir", "He etiquetado dos versiones de la imagen", "He comprobado qué archivos hay dentro de la imagen"],
          problemas: [["`COPY failed: file not found`", "Ejecuta `docker build` desde la carpeta donde están el Dockerfile y las páginas (el `.` es esa carpeta)."], ["La página sale con tildes raras", "Añade `<meta charset=\"utf-8\">` a las páginas."]]
        },
        { t: "abierta", p: "Explica la diferencia entre RUN y CMD en un Dockerfile, con un ejemplo de cada una.", modelo: "`RUN` ejecuta un comando **durante la construcción** de la imagen, una sola vez, y su resultado queda guardado en una capa: por ejemplo, `RUN apt-get install -y curl` o `RUN npm install`. `CMD` indica el comando que se ejecuta **cada vez que se arranca un contenedor** a partir de la imagen: por ejemplo, `CMD [\"serve\", \"-s\", \"dist\"]` o el comando que arranca Nginx. Instalar es RUN; arrancar es CMD.", claves: ["RUN se ejecuta al construir la imagen", "Su resultado queda en una capa de la imagen", "CMD se ejecuta al arrancar cada contenedor", "Ejemplo correcto de RUN (instalar, compilar)", "Ejemplo correcto de CMD (arrancar la aplicación)"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué instrucción de un Dockerfile indica la imagen de partida?", o: ["COPY", "FROM", "RUN", "CMD"], c: 1 },
          { p: "¿Publica EXPOSE el puerto del contenedor en el equipo?", o: ["Sí", "No: solo lo documenta; se publica con -p", "Solo en Linux", "Solo con Compose"], c: 1 },
          { p: "¿Qué comando construye una imagen a partir del Dockerfile de la carpeta actual?", o: ["docker run -t app .", "docker build -t app:1.0 .", "docker make app", "docker compose up"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Un **Dockerfile** es la receta de una imagen: instrucciones que se ejecutan de arriba abajo, y cada una añade una **capa**.",
            "Las básicas: `FROM` (de qué imagen partes), `WORKDIR` (carpeta de trabajo), `COPY` (meter tus archivos), `RUN` (ejecutar algo al construir), `ENV` (variables), `EXPOSE` (documentar el puerto), `USER` (usuario) y `CMD` (qué se ejecuta al arrancar)."
          ], otra: "Es como la receta de un bizcocho con capas: FROM es la base que compras hecha, COPY añade tus ingredientes, RUN es hornear (una vez, en la cocina) y CMD es servirlo (cada vez que alguien pide una ración).", tema: "qué es un Dockerfile y sus instrucciones principales" },
          { t: "test", p: "¿Cuándo se ejecuta un `RUN npm install`?", o: ["Cada vez que arranca un contenedor", "Una vez, al construir la imagen", "Al hacer docker push", "Nunca: es un comentario"], c: 1 },
          { t: "explica", md: "El ejemplo más pequeño posible: la web estática de Náutica Bahía.", bloques: [{ t: "code", titulo: "Dockerfile", code: "FROM nginx:alpine\nCOPY index.html contacto.html /usr/share/nginx/html/" }, { t: "code", titulo: "Git Bash", code: "$ docker build -t nautica-web:1.0 .\n$ docker run -d --name web -p 8090:80 nautica-web:1.0" }, { t: "md", md: "El `.` del final es el **contexto**: la carpeta cuyos archivos puede usar `COPY`. Y `-t` pone nombre y etiqueta a la imagen." }], tema: "cómo construir y ejecutar una imagen con docker build y docker run" },
          { t: "test", p: "Has cambiado `index.html` en tu carpeta, pero el contenedor creado con la imagen `nautica-web:1.0` sigue mostrando la versión antigua. ¿Por qué?", o: ["Por la caché del navegador, siempre", "Porque la página se copió dentro de la imagen al construirla; hay que reconstruir la imagen y crear un contenedor nuevo", "Porque Nginx está parado", "Porque falta EXPOSE"], c: 1 },
          { t: "explica", md: [
            "Buenas prácticas que se evalúan:",
            "- Imágenes **ligeras** (`alpine`, `slim`).\n- **`.dockerignore`** para no meter `.git`, `.env`, `node_modules`…\n- **Versiones fijas** (`postgres:16`), nunca `latest` en producción.\n- **Sin secretos** en la imagen: se pasan al arrancar con `-e`.\n- **Usuario no root**.",
            "Y el **multi-etapa**: compilar en una imagen pesada y copiar solo el resultado (`COPY --from=build`) a una ligera."
          ], tema: "buenas prácticas en Dockerfile y construcciones multi-etapa" },
          { t: "test", p: "¿Para qué sirve `.dockerignore`?", o: ["Para que Docker ignore los errores de construcción", "Para excluir archivos del contexto de construcción, de modo que no entren en la imagen", "Para ocultar el contenedor en docker ps", "Para no subir la imagen a Docker Hub"], c: 1 },
          { t: "abierta", p: "¿Por qué un Dockerfile multi-etapa produce imágenes más pequeñas?", modelo: "Porque separa la construcción de la ejecución: en la primera etapa se usa una imagen grande con todas las herramientas para compilar (Node completo, dependencias de desarrollo, código fuente) y en la segunda, una imagen ligera a la que solo se copia el resultado compilado con COPY --from. Todo lo de la primera etapa se descarta y no llega a la imagen final.", claves: ["Hay una etapa para compilar con herramientas pesadas", "La etapa final parte de una imagen ligera", "Solo se copia el resultado (COPY --from)", "Lo de la primera etapa no llega a la imagen final"] }
        ],
        reto: {
          titulo: "Dockeriza una página con cabecera propia",
          md: [
            "Crea una imagen `nautica-web:3.0` que:",
            "1. Parta de `nginx:alpine`.\n2. Copie tus páginas **y** un archivo de configuración `default.conf` propio que incluya `server_tokens off;` y una página 404 personalizada.\n3. Tenga un `.dockerignore`.",
            "Ejecútala en el 8090 y comprueba con `curl -I` que la cabecera `Server` ya no muestra la versión, y que `/no-existe` muestra tu 404."
          ],
          criterios: ["La imagen se construye sin errores", "`curl -I` muestra `Server: nginx` sin versión", "La 404 es la tuya", "El .dockerignore excluye al menos .git y .env"],
          pista: "La configuración de Nginx va en `/etc/nginx/conf.d/default.conf`. Mira la configuración mínima de Nginx en la UT3.",
          solucion: "Dockerfile: `FROM nginx:alpine`, `COPY default.conf /etc/nginx/conf.d/default.conf`, `COPY index.html contacto.html 404.html /usr/share/nginx/html/`. `default.conf`: `server { listen 80; root /usr/share/nginx/html; index index.html; server_tokens off; error_page 404 /404.html; }`. Construir con `docker build -t nautica-web:3.0 .`."
        },
        cierre: "el Dockerfile es la receta de una imagen; RUN al construir y CMD al arrancar; EXPOSE solo documenta; imágenes ligeras, .dockerignore, versiones fijas y nada de secretos; y el multi-etapa deja solo el resultado."
      }
    },

    /* =====================================================================
       5. PERSISTENCIA Y REDES
       ===================================================================== */
    {
      id: "persistencia",
      titulo: "Persistencia y redes",
      objetivos: [
        "Distinguir bind mounts y volúmenes con nombre, y saber cuándo usar cada uno.",
        "Comprobar que los datos sobreviven al contenedor gracias a un volumen.",
        "Conectar contenedores en una red propia y usar el nombre del contenedor como dirección.",
        "Evitar el error de usar localhost entre contenedores."
      ],
      claves: ["Bind mount: carpeta concreta del equipo; volumen con nombre: gestionado por Docker", "Bind mounts para lo que editas tú; volúmenes para lo que escribe la aplicación", "Sin volumen, los datos se pierden al borrar el contenedor", "Redes creadas por el usuario: DNS por nombre", "localhost dentro de un contenedor es el propio contenedor", "--link está obsoleto"],
      bloques: [
        { t: "md", md: "Los contenedores son efímeros, pero una base de datos que pierde los datos cada vez que actualizas el contenedor no sirve para nada. Esta sección resuelve dos problemas: **cómo conservar datos** y **cómo se encuentran los contenedores entre sí**." },
        { t: "h", txt: "Volúmenes y bind mounts" },
        { t: "tabla", cab: ["", "Bind mount", "Volumen con nombre"], filas: [
          ["**Qué es**", "Una carpeta concreta del equipo montada dentro del contenedor.", "Un espacio de almacenamiento que gestiona Docker."],
          ["**Se escribe**", "`-v ~/web:/usr/share/nginx/html`", "`-v datos-nautica:/var/lib/mysql`"],
          ["**Úsalo para**", "Archivos que **editas tú** (la web, la configuración).", "Datos que **escribe la aplicación** (bases de datos)."]
        ] },
        { t: "md", md: "La diferencia en el comando es sutil: si la parte izquierda del `-v` es una **ruta** (`~/web`, `./web`, `$(pwd)/web`), es un bind mount; si es un **nombre** (`datos-nautica`), es un volumen. Los volúmenes se listan con `docker volume ls` y sobreviven aunque borres todos los contenedores." },
        { t: "relacionar", p: "¿Bind mount o volumen con nombre?", pares: [
          ["Los datos de MariaDB en producción", "Volumen con nombre"],
          ["La carpeta del proyecto PHP mientras la programas, para ver los cambios al recargar", "Bind mount"],
          ["El archivo default.conf de Nginx que estás ajustando", "Bind mount"],
          ["Las fotos que suben los usuarios a WordPress", "Volumen con nombre"]
        ] },
        { t: "h", txt: "Redes: los contenedores se llaman por su nombre" },
        { t: "md", md: "Docker crea redes virtuales y conecta los contenedores a ellas. En una red **creada por ti**, Docker incluye un pequeño **servidor DNS** y los contenedores se encuentran **por su nombre**:" },
        { t: "code", titulo: "Git Bash", code: `$ docker network create nautica-net
$ docker run -d --name db --network nautica-net -e POSTGRES_PASSWORD=XXXX postgres:16
$ docker run --rm -it --network nautica-net postgres:16 psql -h db -U postgres   # -h db: el nombre del contenedor` },
        { t: "idea", md: "En la red por defecto de Docker los contenedores **no** se resuelven por nombre; en una red creada por ti, sí. (La opción antigua `--link` está obsoleta: no la uses.) Docker Compose crea una red así automáticamente, por eso allí todo se conecta por el nombre del servicio." },
        { t: "cuidado", titulo: "localhost entre contenedores", md: "**Dentro de un contenedor, `localhost` es el propio contenedor.** Si tu aplicación PHP intenta conectarse a la base de datos en `localhost`, la buscará dentro de su propio contenedor y no la encontrará. Hay que usar el **nombre** del contenedor o del servicio (`db`). Es el error número uno de la unidad." },
        { t: "test", p: "La aplicación PHP (en el contenedor `app`) tiene configurado `DB_HOST=localhost` y da «Connection refused» al conectar con MySQL (contenedor `db`, en la misma red). ¿Qué cambias?", o: ["Publicar el puerto 3306 de db", "Poner DB_HOST=db", "Reiniciar Docker Desktop", "Usar la imagen latest de MySQL"], c: 1, e: "`localhost` apunta al propio contenedor `app`. El nombre `db` lo resuelve el DNS de la red de Docker.", fb: ["Publicar el puerto sirve para entrar desde tu portátil, no arregla que la aplicación busque en sí misma. Y en un servidor real no se debe publicar la base de datos.", "", "No es un problema de Docker, sino de configuración.", "La versión no tiene nada que ver."] },
        { t: "practica", titulo: "Datos que sobreviven y contenedores que se encuentran", objetivo: "Comprobar que un volumen conserva los datos de MariaDB al borrar el contenedor, y que dos contenedores se encuentran por nombre en una red propia.",
          antes: "Docker Desktop arrancado. MariaDB tarda unos 20-30 segundos en estar lista la primera vez: si un comando falla con *Can't connect*, espera y repite.",
          pasos: [
            { md: "Prepara Git Bash, crea una red y arranca MariaDB con un **volumen con nombre**:", cmd: "$ export MSYS_NO_PATHCONV=1\n$ docker network create nautica-net\n$ docker run -d --name db --network nautica-net -e MARIADB_ROOT_PASSWORD=clave -e MARIADB_DATABASE=nautica -v datos-nautica:/var/lib/mysql mariadb:10.11" },
            { md: "Espera unos segundos (mira `docker logs db` hasta que diga *ready for connections*) y crea una tabla con un dato:", cmd: "$ docker logs db 2>&1 | tail -n 3\n$ docker exec db mariadb -uroot -pclave nautica -e \"CREATE TABLE kayaks(nombre VARCHAR(30)); INSERT INTO kayaks VALUES ('Kayak doble');\"" },
            { md: "Ahora, desde **otro contenedor** de la misma red, conéctate usando el **nombre** `db`:", cmd: "$ docker run --rm --network nautica-net mariadb:10.11 mariadb -h db -uroot -pclave nautica -e \"SELECT * FROM kayaks;\"" },
            { md: "Prueba lo mismo con `localhost` en lugar de `db`. ¿Qué pasa y por qué?", cmd: "$ docker run --rm --network nautica-net mariadb:10.11 mariadb -h localhost -uroot -pclave nautica -e \"SELECT 1;\"" },
            { md: "El momento de la verdad: **borra el contenedor** de la base de datos y crea uno nuevo con el **mismo volumen**. ¿Sigue el kayak?", cmd: "$ docker rm -f db\n$ docker run -d --name db --network nautica-net -e MARIADB_ROOT_PASSWORD=clave -v datos-nautica:/var/lib/mysql mariadb:10.11\n$ sleep 15\n$ docker exec db mariadb -uroot -pclave nautica -e \"SELECT * FROM kayaks;\"" },
            { md: "Mira el volumen y limpia todo (el último comando sí borra los datos):", cmd: "$ docker volume ls\n$ docker rm -f db\n$ docker network rm nautica-net\n$ docker volume rm datos-nautica" }
          ],
          esperado: "Desde el segundo contenedor, `-h db` funciona y muestra «Kayak doble». Con `-h localhost` falla (*Can't connect*): `localhost` es el propio contenedor, donde no hay ninguna base de datos. Tras borrar y recrear `db` con el mismo volumen, **el kayak sigue ahí**.",
          comprobar: ["He creado un volumen con nombre y lo he visto con docker volume ls", "He comprobado que los datos sobreviven al contenedor", "He conectado dos contenedores por nombre en una red propia", "Sé explicar por qué localhost no funciona entre contenedores"],
          problemas: [["`Can't connect to server on 'db'`", "MariaDB aún no ha terminado de arrancar: espera y repite. Comprueba con `docker logs db`."], ["`invalid mode: /var/lib/mysql`", "Falta el `export MSYS_NO_PATHCONV=1` en esta terminal."], ["`Unknown database 'nautica'` tras recrear", "En el segundo `docker run` no hace falta `MARIADB_DATABASE`: la base de datos ya está en el volumen. Si no aparece, revisa que usaste exactamente el mismo nombre de volumen."]]
        },
        { t: "abierta", p: "Explica por qué, en Docker, una aplicación no puede conectarse a la base de datos usando localhost, y qué hay que usar en su lugar.", modelo: "Porque cada contenedor tiene su propia red aislada: dentro de un contenedor, `localhost` (127.0.0.1) se refiere al propio contenedor, no al equipo ni a otros contenedores. Si la aplicación busca la base de datos en `localhost`, la busca dentro de su propio contenedor, donde no hay ninguna. Hay que usar el **nombre del contenedor o del servicio** (por ejemplo, `db`), que el DNS interno de la red de Docker (una red creada por el usuario o la que crea Compose) traduce a la IP del contenedor de la base de datos.", claves: ["Cada contenedor tiene su propia red", "localhost es el propio contenedor", "Hay que usar el nombre del contenedor o servicio", "Lo resuelve el DNS de la red de Docker (red propia o Compose)"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué tipo de montaje usarías para los datos de una base de datos?", o: ["Bind mount", "Volumen con nombre", "Ninguno: se guardan en la imagen", "Un COPY en el Dockerfile"], c: 1 },
          { p: "Dentro de un contenedor, ¿a qué apunta localhost?", o: ["A tu portátil", "Al propio contenedor", "Al contenedor de la base de datos", "A internet"], c: 1 },
          { p: "¿En qué redes de Docker se resuelven los contenedores por su nombre?", o: ["En la red por defecto", "En las redes creadas por el usuario (y en las de Compose)", "En ninguna", "Solo en Docker Hub"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Dos formas de montar almacenamiento con `-v`:",
            "- **Bind mount**: una carpeta concreta de tu equipo (`-v ./web:/usr/share/nginx/html`). Para lo que **editas tú**: código, configuración.\n- **Volumen con nombre**: un almacenamiento que gestiona Docker (`-v datos:/var/lib/mysql`). Para lo que **escribe la aplicación**: bases de datos, subidas.",
            "Se distinguen por la parte izquierda: ruta → bind mount; nombre → volumen."
          ], otra: "Un bind mount es como compartir una carpeta de tu escritorio con otra persona: los dos veis lo mismo al instante. Un volumen es un trastero alquilado: Docker lo gestiona, tú solo sabes su nombre, y sigue ahí aunque te mudes de piso (contenedor).", tema: "la diferencia entre bind mount y volumen con nombre" },
          { t: "test", p: "En `-v ./config:/etc/nginx/conf.d`, ¿qué tipo de montaje es?", o: ["Volumen con nombre", "Bind mount", "Red", "Imagen"], c: 1, e: "La parte izquierda es una ruta (`./config`)." },
          { t: "test", p: "Borras el contenedor de MariaDB, que usaba `-v datos:/var/lib/mysql`, y creas otro con el mismo `-v`. ¿Qué pasa con los datos?", o: ["Se han perdido", "Siguen ahí, porque están en el volumen, no en el contenedor", "Están en la imagen", "Hay que restaurarlos de Docker Hub"], c: 1 },
          { t: "explica", md: [
            "Redes: en una red **creada por ti** (`docker network create`), Docker trae un **DNS** y los contenedores se encuentran **por su nombre**. Compose crea una red así automáticamente.",
            "La trampa: **localhost dentro de un contenedor es el propio contenedor**. Para conectarse a la base de datos, la aplicación debe usar el nombre: `db`."
          ], otra: "Cada contenedor es una casa con su propio buzón. Si la aplicación escribe una carta a «mi casa» (localhost), le llega a ella misma. Para escribir a la casa de la base de datos hay que poner su dirección (su nombre), y el cartero (el DNS de Docker) sabe dónde está.", tema: "las redes de Docker y por qué no se usa localhost entre contenedores" },
          { t: "test", p: "¿Qué valor debe tener WORDPRESS_DB_HOST si el servicio de la base de datos en Compose se llama `basedatos`?", o: ["localhost", "127.0.0.1", "basedatos", "wordpress"], c: 2 },
          { t: "abierta", p: "Explica por qué no se usa localhost para conectar la aplicación con la base de datos en Docker.", modelo: "Porque dentro de un contenedor localhost es el propio contenedor. La base de datos está en otro contenedor, así que hay que usar su nombre (o el del servicio en Compose), que resuelve el DNS de la red de Docker.", claves: ["localhost es el propio contenedor", "La base de datos está en otro contenedor", "Se usa el nombre del contenedor o servicio", "Lo resuelve el DNS de la red de Docker"] }
        ],
        reto: {
          titulo: "phpMyAdmin contra tu base de datos",
          md: [
            "Sin mirar la P1, monta con `docker run` (sin Compose):",
            "- una red `nautica-net`;\n- MariaDB con un volumen con nombre, **sin publicar su puerto**;\n- phpMyAdmin (imagen `phpmyadmin`) en el puerto 8090, conectado a la base de datos por nombre.",
            "Entra en `http://localhost:8090`, crea una tabla, borra y recrea el contenedor de MariaDB y comprueba que la tabla sigue."
          ],
          criterios: ["MariaDB no publica ningún puerto", "phpMyAdmin se conecta por el nombre del contenedor", "Los datos sobreviven a recrear MariaDB", "Ambos están en tu red"],
          pista: "La imagen de phpMyAdmin usa la variable `PMA_HOST` para saber a qué servidor conectarse.",
          solucion: "`docker network create nautica-net` · `docker run -d --name db --network nautica-net -e MARIADB_ROOT_PASSWORD=clave -v datos-nautica:/var/lib/mysql mariadb:10.11` · `docker run -d --name pma --network nautica-net -e PMA_HOST=db -p 8090:80 phpmyadmin`. Entrar con root / clave."
        },
        cierre: "bind mount para lo que editas, volumen para lo que escribe la aplicación; los datos en un volumen sobreviven al contenedor; en una red propia los contenedores se llaman por su nombre; y localhost es el propio contenedor."
      }
    },

    /* =====================================================================
       6. DOCKER COMPOSE
       ===================================================================== */
    {
      id: "compose",
      titulo: "Docker Compose",
      objetivos: [
        "Leer y escribir un docker-compose.yml con varios servicios, volúmenes, puertos y variables.",
        "Usar los comandos de Compose y distinguir down de down -v.",
        "Entender por qué depends_on no basta y para qué sirve un healthcheck.",
        "Combinar varios archivos de Compose para distintos entornos."
      ],
      claves: ["docker-compose.yml: services, image/build, ports, environment, volumes, depends_on", "El nombre del servicio es su nombre en la red", "up -d, down, down -v, logs -f, ps, exec", "down conserva volúmenes; down -v los borra", "depends_on solo ordena el arranque; healthcheck comprueba que está lista", "Varios archivos con -f base -f entorno; Makefile", "Contraseñas en .env fuera de Git"],
      bloques: [
        { t: "md", md: [
          "En la sección anterior arrancaste una base de datos y otro contenedor con comandos `docker run` larguísimos. Imagina hacerlo cada día con cuatro servicios, y que un compañero tenga que repetirlo. **Docker Compose** permite **describir varios servicios en un archivo YAML** y arrancarlos con **un solo comando**.",
          "Es la misma idea de la UT1: **lo que importa debe estar en un archivo versionado en Git**, no en tu memoria ni en tu historial de terminal."
        ] },
        { t: "h", txt: "Ejemplo: WordPress y MariaDB" },
        { t: "code", titulo: "docker-compose.yml", code: `services:
  db:                                  # nombre del servicio = nombre en la red
    image: mariadb:10.11
    environment:
      MYSQL_ROOT_PASSWORD: clave
      MYSQL_DATABASE: wordpress
    volumes:
      - datosdb:/var/lib/mysql         # volumen con nombre para los datos

  web:
    image: wordpress:6-apache
    depends_on:
      - db                             # arranca después de db
    ports:
      - "8090:80"                      # equipo:contenedor
    environment:
      WORDPRESS_DB_HOST: db            # ¡el nombre del servicio, no localhost!
      WORDPRESS_DB_USER: root
      WORDPRESS_DB_PASSWORD: clave
      WORDPRESS_DB_NAME: wordpress

volumes:
  datosdb:                             # declaración del volumen` },
        { t: "md", md: [
          "Compara cada línea con el `docker run` equivalente: `image` es la imagen, `ports` es `-p`, `environment` es `-e`, `volumes` es `-v`. Lo que Compose añade gratis es una **red propia** donde cada servicio se llama por su nombre: por eso `WORDPRESS_DB_HOST: db`.",
          "Las contraseñas están en el archivo solo porque es un ejemplo de laboratorio. En un proyecto real irían en un archivo **`.env`** que **no se sube a Git** (está en el `.gitignore`)."
        ] },
        { t: "cuidado", md: "En YAML **la sangría es parte de la sintaxis**: se usan **espacios, nunca tabuladores**, y cada nivel debe estar alineado. Un `web:` con un espacio de más o de menos es la causa número uno de errores en Compose (igual que en los workflows de GitHub Actions)." },
        { t: "relacionar", p: "¿Qué opción de `docker run` equivale a cada clave de Compose?", pares: [
          ["ports", "-p"],
          ["environment", "-e"],
          ["volumes", "-v"],
          ["container_name", "--name"]
        ] },
        { t: "h", txt: "Comandos útiles" },
        { t: "tabla", cab: ["Comando", "Qué hace"], filas: [
          ["`docker compose up -d`", "Levanta todos los servicios en segundo plano."],
          ["`docker compose down`", "Para y elimina contenedores y red, pero **conserva los volúmenes**."],
          ["`docker compose down -v`", "Además **borra los volúmenes** (pierdes los datos)."],
          ["`docker compose logs -f`", "Registros de todos los servicios, en directo."],
          ["`docker compose ps`", "Estado de los servicios de este archivo."],
          ["`docker compose exec web bash`", "Entra en el contenedor del servicio `web`."]
        ] },
        { t: "cuidado", md: "`docker compose down` conserva los datos; **`docker compose down -v` los destruye**. Es útil en el laboratorio para empezar de cero, y desastroso en producción." },
        { t: "test", p: "Has instalado WordPress, has publicado tres entradas y quieres apagarlo todo hasta mañana sin perderlas. ¿Qué ejecutas?", o: ["docker compose down -v", "docker compose down", "docker rm -f $(docker ps -aq) y docker volume prune", "docker system prune -a --volumes"], c: 1 },
        { t: "h", txt: "depends_on no es suficiente" },
        { t: "md", md: [
          "`depends_on` solo controla el **orden de arranque**: Docker arranca `db` y después `web`. Pero **arrancado no es lo mismo que listo**: MySQL tarda de 30 a 60 segundos en aceptar conexiones la primera vez, y WordPress intenta conectarse antes. Resultado: *Error establishing a database connection* durante un rato.",
          "La solución profesional es un **healthcheck**: una comprobación periódica que dice si el servicio está realmente operativo, combinada con `condition: service_healthy`. Lo viste en la P2:"
        ] },
        { t: "code", titulo: "docker-compose.yml (fragmento)", code: `  db:
    image: mariadb:10.11
    healthcheck:
      test: ["CMD", "healthcheck.sh", "--connect", "--innodb_initialized"]
      interval: 10s
      retries: 5
  web:
    depends_on:
      db:
        condition: service_healthy     # espera a que db esté sana, no solo arrancada` },
        { t: "test", p: "Tras `docker compose up -d`, WordPress muestra «Error establishing a database connection» durante 40 segundos y luego funciona. ¿Qué pasa?", o: ["La contraseña está mal", "depends_on arrancó db antes, pero MariaDB aún no aceptaba conexiones; un healthcheck lo evitaría", "Falta publicar el puerto 3306", "WordPress no es compatible con MariaDB"], c: 1 },
        { t: "h", txt: "Varios archivos para varios entornos" },
        { t: "md", md: "En la **P3** separaste la configuración en un archivo **base** común y uno por entorno. Se pasan dos archivos con `-f` y Compose los **fusiona**: lo del segundo completa o sustituye lo del primero. Para no escribir comandos largos, un **Makefile** les da nombre:" },
        { t: "code", titulo: "Git Bash", code: `$ docker compose -f docker-compose.yml -f docker-compose.local.yml up -d --build
$ make up-local      # lo mismo, con el Makefile de la P3` },
        { t: "practica", titulo: "WordPress con Compose y la prueba de la persistencia", objetivo: "Levantar WordPress y MariaDB con un archivo, comprobar que los datos sobreviven a down y up, y que down -v los borra.",
          antes: "Docker Desktop arrancado. Carpeta `~/Documents/ut2-compose`. Usamos el puerto 8090; si lo tienes ocupado, cambia el número en `ports`.",
          pasos: [
            { md: "Crea la carpeta y el archivo:", cmd: "$ mkdir -p ~/Documents/ut2-compose && cd ~/Documents/ut2-compose\n$ cat > docker-compose.yml <<'EOF'\nservices:\n  db:\n    image: mariadb:10.11\n    environment:\n      MYSQL_ROOT_PASSWORD: clave\n      MYSQL_DATABASE: wordpress\n    volumes:\n      - datosdb:/var/lib/mysql\n  web:\n    image: wordpress:6-apache\n    depends_on:\n      - db\n    ports:\n      - \"8090:80\"\n    environment:\n      WORDPRESS_DB_HOST: db\n      WORDPRESS_DB_USER: root\n      WORDPRESS_DB_PASSWORD: clave\n      WORDPRESS_DB_NAME: wordpress\nvolumes:\n  datosdb:\nEOF" },
            { md: "Comprueba que el YAML es válido (si hay un error de sangría, aquí lo verás) y levántalo:", cmd: "$ docker compose config --quiet && echo \"YAML correcto\"\n$ docker compose up -d\n$ docker compose ps" },
            { md: "Abre `http://localhost:8090`, completa la instalación de WordPress y **publica una entrada** con tu nombre. (Si sale el error de conexión, espera medio minuto y recarga.)" },
            { md: "Fíjate en lo que ha creado Compose: una red y un volumen con el nombre de la carpeta delante.", cmd: "$ docker network ls | grep ut2\n$ docker volume ls | grep ut2" },
            { md: "Prueba de persistencia: apaga con `down` y vuelve a levantar. ¿Sigue tu entrada?", cmd: "$ docker compose down\n$ docker compose up -d" },
            { md: "Prueba de destrucción: apaga con `down -v` y vuelve a levantar. ¿Qué te pide WordPress ahora?", cmd: "$ docker compose down -v\n$ docker compose up -d" },
            { md: "Limpia:", cmd: "$ docker compose down -v" }
          ],
          esperado: "Tras `down` y `up`, WordPress sigue instalado y tu entrada sigue ahí: los datos estaban en el volumen. Tras `down -v` y `up`, WordPress te pide instalarlo de nuevo: el volumen se ha borrado.",
          comprobar: ["He levantado dos servicios con un solo comando", "He validado el YAML con docker compose config", "He comprobado que down conserva los datos", "He comprobado que down -v los borra", "Sé explicar por qué WORDPRESS_DB_HOST vale db"],
          problemas: [["`yaml: line X: did not find expected key`", "Error de sangría: revisa que usas espacios y que cada nivel está alineado."], ["*Error establishing a database connection* que no se va", "Mira `docker compose logs db`. Si la contraseña de `db` y la de `web` no coinciden, corrígelas y haz `docker compose down -v` (la contraseña se fija la primera vez que se crea el volumen)."], ["`port is already allocated`", "Cambia `\"8090:80\"` por otro puerto libre."]]
        },
        { t: "abierta", p: "Explica la diferencia entre docker compose down y docker compose down -v, y cuándo usarías cada uno.", modelo: "`docker compose down` para y **elimina los contenedores y la red** del proyecto, pero **conserva los volúmenes**, así que los datos (la base de datos de WordPress, las subidas) siguen ahí y al hacer `up` todo vuelve como estaba. `docker compose down -v` hace lo mismo y **además borra los volúmenes**, con lo que se pierden los datos. El primero es el que se usa normalmente (apagar hasta mañana, actualizar una imagen); el segundo solo cuando se quiere empezar de cero en el laboratorio, y nunca en producción sin copia de seguridad.", claves: ["down elimina contenedores y red", "down conserva los volúmenes (y los datos)", "down -v borra también los volúmenes", "down para el uso normal", "down -v solo para empezar de cero, nunca en producción"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué comando de Compose para los servicios conservando los datos de los volúmenes?", o: ["docker compose down -v", "docker compose down", "docker compose rm -v", "docker compose prune"], c: 1 },
          { p: "En un docker-compose.yml, ¿qué nombre debe usar WordPress para conectar con el servicio `db`?", o: ["localhost", "db", "127.0.0.1", "mariadb.local"], c: 1 },
          { p: "¿Garantiza depends_on que la base de datos ya acepta conexiones cuando arranca la aplicación?", o: ["Sí", "No: solo controla el orden de arranque", "Solo con MySQL", "Solo si se publica el puerto"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "**Docker Compose** describe varios servicios en un archivo YAML y los levanta con `docker compose up -d`.",
            "Cada clave equivale a una opción de `docker run`: `image`, `ports` (-p), `environment` (-e), `volumes` (-v). Y Compose crea **una red propia** donde **cada servicio se llama por su nombre**.",
            "Y ojo con el YAML: la sangría es sintaxis, **solo espacios**."
          ], otra: "Si cada `docker run` es una receta suelta escrita en un pósit, Compose es el menú completo del restaurante en una hoja: todos los platos, cómo se preparan y en qué orden, para que cualquier cocinero lo repita igual.", tema: "qué es Docker Compose y la estructura de un docker-compose.yml" },
          { t: "test", p: "¿Por qué en el docker-compose.yml de WordPress se pone `WORDPRESS_DB_HOST: db`?", o: ["Porque db es la IP fija de MariaDB", "Porque Compose crea una red donde cada servicio se resuelve por su nombre, y el servicio de la base de datos se llama db", "Porque db es una palabra reservada de Docker", "Por costumbre: funcionaría igual con localhost"], c: 1 },
          { t: "explica", md: [
            "Comandos: `up -d`, `ps`, `logs -f`, `exec`, y los dos que más se confunden:",
            "- `down`: elimina contenedores y red, **conserva volúmenes** (los datos siguen).\n- `down -v`: además **borra los volúmenes** (adiós datos).",
            "Laboratorio: `down -v` para empezar de cero. Producción: nunca sin copia."
          ], tema: "la diferencia entre docker compose down y down -v" },
          { t: "test", p: "Un compañero quiere actualizar la imagen de WordPress de su web real sin perder las entradas. ¿Qué secuencia es segura?", o: ["docker compose down -v && docker compose up -d", "Cambiar la etiqueta de la imagen, docker compose pull y docker compose up -d (los volúmenes se mantienen)", "Borrar el volumen y restaurar después", "docker system prune -a --volumes"], c: 1 },
          { t: "explica", md: [
            "Un último matiz: `depends_on` **ordena** el arranque, pero no espera a que la base de datos esté **lista**. MySQL tarda en aceptar conexiones y la aplicación falla al principio.",
            "Solución: un **healthcheck** en la base de datos y `condition: service_healthy` en el `depends_on` de la aplicación.",
            "Y para varios entornos (P3): un archivo base y uno por entorno, combinados con `-f base -f entorno`, y un Makefile para no escribirlo."
          ], tema: "depends_on frente a healthcheck y el uso de varios archivos de Compose" },
          { t: "test", p: "¿Qué hace `docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d`?", o: ["Levanta dos proyectos distintos", "Fusiona los dos archivos (el segundo completa o sustituye al primero) y levanta el resultado", "Solo usa el segundo archivo", "Da error: solo se admite un archivo"], c: 1 },
          { t: "abierta", p: "¿Por qué depends_on no basta para que la aplicación no falle al conectar con la base de datos, y cómo se soluciona?", modelo: "Porque depends_on solo garantiza el orden de arranque: el contenedor de la base de datos arranca antes, pero el motor (MySQL o MariaDB) tarda un rato en inicializarse y aceptar conexiones, y la aplicación intenta conectar antes. Se soluciona con un healthcheck en el servicio de la base de datos, que comprueba periódicamente si acepta conexiones, y con depends_on con condition: service_healthy en la aplicación, para que espere a que la base de datos esté sana.", claves: ["depends_on solo ordena el arranque", "Arrancado no es listo: la base de datos tarda en aceptar conexiones", "Se usa un healthcheck", "condition: service_healthy"] }
        ],
        reto: {
          titulo: "Tu propio stack",
          md: [
            "Escribe desde cero un `docker-compose.yml` con:",
            "- MariaDB con volumen con nombre y **healthcheck**;\n- phpMyAdmin en el puerto 8090, que espere a que la base de datos esté sana;\n- las contraseñas en un archivo `.env` (y un `.gitignore` que lo excluya).",
            "Valídalo con `docker compose config`, levántalo y comprueba que entras en phpMyAdmin."
          ],
          criterios: ["docker compose config no da errores", "Las contraseñas no aparecen en el docker-compose.yml", "phpMyAdmin espera a que MariaDB esté sana", "La base de datos no publica su puerto"],
          pista: "Compose lee automáticamente un archivo `.env` de la misma carpeta, y en el YAML se usan con `${NOMBRE_VARIABLE}`.",
          solucion: "`.env`: `DB_ROOT_PASSWORD=clave`. En el compose: `db` con `environment: MARIADB_ROOT_PASSWORD: ${DB_ROOT_PASSWORD}`, volumen y el healthcheck de los apuntes; `pma` con `image: phpmyadmin`, `ports: [\"8090:80\"]`, `environment: PMA_HOST: db` y `depends_on: db: condition: service_healthy`. `.gitignore` con la línea `.env`."
        },
        cierre: "Compose describe los servicios en YAML (sangría con espacios); cada servicio se llama por su nombre; down conserva los datos y down -v los borra; depends_on ordena pero no espera: para eso está el healthcheck."
      }
    },

    /* =====================================================================
       7. DOCKER HUB Y SEGURIDAD
       ===================================================================== */
    {
      id: "hub",
      titulo: "Docker Hub, seguridad y buenas prácticas",
      objetivos: [
        "Publicar una imagen en Docker Hub con login, tag y push.",
        "Aplicar las buenas prácticas de seguridad con contenedores.",
        "Conocer Podman como alternativa."
      ],
      claves: ["docker login, docker tag local usuario/imagen:versión, docker push", "Nombre completo de una imagen en Docker Hub: usuario/imagen:etiqueta", "Usuario no root, imágenes actualizadas, sin credenciales, mínimo de puertos, análisis de vulnerabilidades (Trivy, Docker Scout)", "No publicar el puerto de la base de datos; no usar latest en producción", "Podman: sin demonio y sin root"],
      bloques: [
        { t: "h", txt: "Compartir imágenes en Docker Hub" },
        { t: "md", md: "**Docker Hub** es el registro público más conocido. Para compartir una imagen necesitas una cuenta gratuita, y la imagen tiene que llamarse **`tuusuario/nombre:etiqueta`**: el prefijo con tu usuario indica en qué cuenta se guarda." },
        { t: "code", titulo: "Git Bash", code: `$ docker login
$ docker tag nautica-web:1.0 tuusuario/nautica-web:1.0
$ docker push tuusuario/nautica-web:1.0` },
        { t: "md", md: "A partir de ahí, cualquiera puede ejecutarla con `docker run tuusuario/nautica-web:1.0`: Docker la descarga sola. Es lo que hiciste en la **P4** con Astro, probándola en el equipo de un compañero. Las empresas usan además **registros privados** (GitHub Container Registry, el de su proveedor de nube…)." },
        { t: "ordenar", p: "Ordena los pasos para que un compañero pueda ejecutar tu aplicación desde su portátil:", items: ["Escribir el Dockerfile", "`docker build -t nautica-web:1.0 .`", "`docker login`", "`docker tag nautica-web:1.0 tuusuario/nautica-web:1.0`", "`docker push tuusuario/nautica-web:1.0`", "El compañero ejecuta `docker run -d -p 8090:80 tuusuario/nautica-web:1.0`"] },
        { t: "test", p: "Ejecutas `docker push nautica-web:1.0` y Docker responde *denied: requested access to the resource is denied*. ¿Qué falta?", o: ["Reconstruir la imagen", "Que la imagen lleve tu usuario delante (tuusuario/nautica-web:1.0), con docker tag, y haber hecho docker login", "Publicar el puerto", "Usar la etiqueta latest"], c: 1 },
        { t: "h", txt: "Seguridad y buenas prácticas" },
        { t: "md", md: [
          "- **Usuario no root** en el Dockerfile (`USER appuser`): si alguien compromete la aplicación, tendrá menos poder.\n- **Imágenes actualizadas**: las imágenes antiguas tienen vulnerabilidades conocidas.\n- **Sin credenciales** en el Dockerfile ni en la imagen: se pasan al arrancar.\n- **Mínimo de puertos y capacidades**: no expongas más de lo necesario. **El puerto de la base de datos no se publica** en un servidor real: solo debe ser accesible desde la red interna de Docker.\n- **Versiones fijas**, no `latest`, en producción.\n- **Analizar vulnerabilidades** con herramientas como **Trivy** o **Docker Scout**."
        ] },
        { t: "relacionar", p: "¿Qué riesgo evita cada práctica?", pares: [
          ["No publicar el puerto 3306 de MySQL", "Que cualquiera desde internet intente entrar en la base de datos"],
          ["Fijar la versión (mariadb:10.11) en lugar de latest", "Que una actualización inesperada rompa la aplicación al recrear el contenedor"],
          ["USER appuser en el Dockerfile", "Que un atacante que comprometa la aplicación sea root en el contenedor"],
          ["Analizar la imagen con Trivy", "Desplegar librerías con vulnerabilidades conocidas"]
        ] },
        { t: "h", txt: "Alternativa: Podman" },
        { t: "md", md: "**Podman** es compatible con Docker (los mismos comandos e imágenes) pero **sin demonio y sin necesidad de root**, lo que lo hace más seguro en algunos entornos. Sobre licencias: Docker Desktop es gratuito para docencia, uso personal y pequeñas empresas; Docker Engine (la línea de comandos en Linux) es libre y sin restricciones." },
        { t: "practica", titulo: "Publica tu imagen y pruébala desde cero", objetivo: "Subir una imagen propia a Docker Hub y comprobar que se puede ejecutar descargándola, como haría otra persona.",
          antes: "Cuenta gratuita en hub.docker.com y la imagen `nautica-web` de la sección del Dockerfile (si no la tienes, constrúyela antes). Nunca escribas tu contraseña o tu token de Docker Hub en un documento ni se los pegues a una IA.",
          pasos: [
            { md: "Inicia sesión (te pedirá usuario y contraseña o token):", cmd: "$ docker login" },
            { md: "Etiqueta la imagen con tu usuario y súbela (cambia `tuusuario`):", cmd: "$ docker tag nautica-web:2.0 tuusuario/nautica-web:2.0\n$ docker push tuusuario/nautica-web:2.0" },
            { md: "Para simular otro equipo, **borra las imágenes locales** y ejecútala por su nombre de Docker Hub. Fíjate en que primero la descarga:", cmd: "$ docker rmi tuusuario/nautica-web:2.0 nautica-web:2.0\n$ docker run -d --name prueba -p 8090:80 tuusuario/nautica-web:2.0\n$ curl http://localhost:8090" },
            { md: "Busca tu repositorio en `https://hub.docker.com/r/tuusuario/nautica-web` y pásale el nombre a un compañero para que lo pruebe.", cmd: "$ docker rm -f prueba" }
          ],
          esperado: "El `push` muestra las capas subiendo (*Pushed*) y termina con un *digest*. Al ejecutar tras borrar la imagen local, Docker muestra *Unable to find image … locally* y la descarga de Docker Hub.",
          comprobar: ["He subido una imagen con mi usuario delante", "La he ejecutado descargándola de Docker Hub", "Un compañero ha podido ejecutarla"],
          problemas: [["`denied: requested access to the resource is denied`", "El nombre no empieza por tu usuario o no has hecho `docker login`."], ["`Error response from daemon: conflict: unable to remove`", "Hay un contenedor usando la imagen: bórralo antes con `docker rm -f`."]]
        },
        { t: "abierta", p: "Enumera y justifica tres buenas prácticas de seguridad al desplegar una aplicación con contenedores.", modelo: "1) **No publicar el puerto de la base de datos**: la base de datos solo debe ser accesible desde la red interna de Docker; publicarla permite que cualquiera intente entrar. 2) **No incluir credenciales en la imagen ni en el Dockerfile**: la imagen circula (Docker Hub, compañeros) y cualquiera podría leerlas; se pasan al arrancar con variables de entorno o un `.env` fuera de Git. 3) **Usar versiones fijas y actualizadas** de las imágenes (no `latest`) y analizarlas con Trivy o Docker Scout: así se evitan cambios inesperados y vulnerabilidades conocidas. Otras válidas: ejecutar con un usuario no root, exponer el mínimo de puertos.", claves: ["Tres prácticas correctas", "Cada una con su justificación (qué riesgo evita)", "Menciona credenciales fuera de la imagen", "Menciona no exponer la base de datos o el mínimo de puertos"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué nombre debe tener una imagen para subirla a tu cuenta de Docker Hub?", o: ["nombre:etiqueta", "tuusuario/nombre:etiqueta", "hub/nombre", "docker.io:nombre"], c: 1 },
          { p: "¿Debe publicarse el puerto de la base de datos en un servidor real?", o: ["Sí, siempre", "No: solo debe ser accesible desde la red interna", "Solo el 3306", "Solo si tiene contraseña"], c: 1 },
          { p: "¿Qué ventaja tiene Podman?", o: ["Es más rápido que cualquier otro", "Funciona sin demonio y sin root", "No usa imágenes", "Solo funciona en Windows"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Para compartir una imagen en **Docker Hub**:",
            "1. `docker login`\n2. `docker tag local:1.0 tuusuario/local:1.0` (el nombre debe empezar por tu usuario)\n3. `docker push tuusuario/local:1.0`",
            "Y cualquiera la ejecuta con `docker run tuusuario/local:1.0`."
          ], tema: "cómo publicar una imagen en Docker Hub con login, tag y push" },
          { t: "test", p: "¿Para qué sirve `docker tag` antes de `docker push`?", o: ["Para comprimir la imagen", "Para darle el nombre con tu usuario, que indica en qué cuenta de Docker Hub se guarda", "Para borrar la versión anterior", "Para firmar la imagen"], c: 1 },
          { t: "explica", md: [
            "Seguridad con contenedores, la lista que hay que saberse:",
            "- Usuario **no root**.\n- Imágenes **actualizadas** y con **versión fija** (no `latest`).\n- **Sin credenciales** en la imagen.\n- **Mínimo de puertos**: la base de datos no se publica.\n- **Analizar** con Trivy o Docker Scout.",
            "Y **Podman**: compatible con Docker, sin demonio y sin root."
          ], tema: "buenas prácticas de seguridad con contenedores Docker" },
          { t: "test", p: "¿Por qué no se usa `latest` en producción?", o: ["Porque es más pesada", "Porque no fija versión: al recrear el contenedor podría bajar una versión distinta que rompa la aplicación", "Porque latest no existe en Docker Hub", "Porque es ilegal"], c: 1 },
          { t: "abierta", p: "Enumera y justifica tres buenas prácticas de seguridad con contenedores.", modelo: "No publicar el puerto de la base de datos (solo accesible desde la red interna); no meter credenciales en la imagen (circula y se pueden leer; se pasan al arrancar); usar versiones fijas y actualizadas y analizarlas (evitar cambios inesperados y vulnerabilidades); usuario no root.", claves: ["Tres prácticas correctas", "Cada una justificada", "Credenciales fuera de la imagen", "No exponer la base de datos"] }
        ],
        reto: {
          titulo: "Auditoría de un compose",
          md: [
            "Este `docker-compose.yml` funciona, pero tiene al menos **cinco** malas prácticas. Encuéntralas y reescríbelo bien:",
            "```",
            "services:\n  db:\n    image: mysql:latest\n    ports:\n      - \"3306:3306\"\n    environment:\n      MYSQL_ROOT_PASSWORD: Nautica2026!\n  web:\n    image: wordpress\n    ports:\n      - \"8090:80\"\n    environment:\n      WORDPRESS_DB_HOST: localhost\n      WORDPRESS_DB_PASSWORD: Nautica2026!",
            "```",
            "Si quieres, pásaselo a tu IA para que lo audite (con la contraseña sustituida por XXXX) y compara."
          ],
          criterios: ["Detectas latest y la imagen sin versión", "Detectas el puerto de la base de datos publicado", "Detectas la contraseña en el archivo", "Detectas localhost como host de la base de datos", "Detectas que no hay volumen para los datos"],
          solucion: "1) `mysql:latest` y `wordpress` sin versión → `mariadb:10.11` / `wordpress:6-apache`. 2) `3306:3306` publicado → quitarlo. 3) Contraseñas en claro → `.env` fuera de Git y `${DB_PASSWORD}`. 4) `WORDPRESS_DB_HOST: localhost` → `db` (además, así WordPress ni siquiera funcionaría). 5) Sin volúmenes → perderías los datos: añadir `datosdb:/var/lib/mysql` y otro para `/var/www/html`. Extra: falta `MYSQL_DATABASE`/`WORDPRESS_DB_NAME`, `depends_on` y un healthcheck."
        },
        cierre: "para compartir: login, tag con tu usuario y push; seguridad: no root, versiones fijas y actualizadas, nada de secretos en la imagen y la base de datos sin publicar."
      }
    }
  ],

  cuestionario: [
    /* p: pregunta · o: opciones · c: índice de la correcta (empieza en 0) · e: explicación · s: sección para repasar */
    { s: "servidores", p: "¿Qué es un hipervisor?", o: ["Un contenedor con permisos de administrador", "Un programa que crea y gestiona máquinas virtuales", "Un servidor web muy rápido", "La parte del núcleo que limita la memoria"], c: 1 },
    { s: "servidores", p: "¿Qué recurso suele limitar más el número de máquinas virtuales que puedes tener encendidas a la vez en un portátil?", o: ["El disco", "La memoria RAM", "La tarjeta gráfica", "La ISO"], c: 1 },
    { s: "servidores", p: "¿Qué es la ISO en una máquina virtual?", o: ["El disco duro virtual", "La imagen del disco de instalación del sistema operativo", "La tarjeta de red", "El número de procesadores"], c: 1 },
    { s: "servidores", p: "¿Por qué se usa Ubuntu Server sin entorno gráfico en los servidores?", o: ["Porque es de pago", "Porque consume menos recursos y tiene menos superficie de ataque", "Porque no se puede instalar con gráficos", "Porque Docker no funciona con entorno gráfico"], c: 1 },
    { s: "servidores", p: "¿Qué combinación es la más habitual en un despliegue real?", o: ["Comprar un servidor físico por aplicación", "Una máquina virtual alquilada en la nube que ejecuta los servicios en contenedores", "Contenedores sin ningún servidor", "Solo máquinas virtuales locales"], c: 1 },
    { s: "contenedores", p: "¿Qué mecanismo del núcleo limita la memoria y la CPU que puede usar un contenedor?", o: ["namespaces", "cgroups", "WSL 2", "el hipervisor"], c: 1 },
    { s: "contenedores", p: "¿Qué mecanismo del núcleo hace que un contenedor solo vea sus propios procesos?", o: ["cgroups", "namespaces", "volúmenes", "redes"], c: 1 },
    { s: "contenedores", p: "¿Por qué Docker Desktop necesita WSL 2 o Hyper-V en Windows?", o: ["Para tener interfaz gráfica", "Porque los contenedores Linux comparten núcleo Linux, y Windows no lo tiene: se crea una VM Linux por debajo", "Para descargar imágenes más rápido", "No lo necesita"], c: 1 },
    { s: "contenedores", p: "La relación entre una imagen y sus contenedores es como la que hay entre…", o: ["un archivo y su copia de seguridad", "una clase y sus objetos", "un servidor y su cliente", "una red y sus IP"], c: 1 },
    { s: "contenedores", p: "¿Qué parte de Docker crea realmente los contenedores?", o: ["El cliente docker", "El demonio dockerd", "Docker Hub", "El Dockerfile"], c: 1 },
    { s: "contenedores", p: "¿Cuál es una ventaja de las máquinas virtuales frente a los contenedores?", o: ["Arrancan más rápido", "Ocupan menos", "Aíslan más y pueden ejecutar otro sistema operativo", "Caben más en un servidor"], c: 2 },
    { s: "comandos", p: "¿Qué hace `docker run -d -p 8095:80 nginx:alpine`?", o: ["Arranca Nginx en primer plano en el puerto 80 del equipo", "Arranca Nginx en segundo plano y publica el puerto 8095 del equipo en el 80 del contenedor", "Descarga Nginx sin arrancarlo", "Publica el 8095 del contenedor en el 80 del equipo"], c: 1 },
    { s: "comandos", p: "¿Qué comando lista también los contenedores que están parados?", o: ["docker ps", "docker ps -a", "docker images -a", "docker logs -a"], c: 1 },
    { s: "comandos", p: "Un contenedor se para nada más arrancar. ¿Qué es lo primero que miras?", o: ["docker images", "docker logs <nombre>", "docker push", "docker network ls"], c: 1 },
    { s: "comandos", p: "¿Qué hace `docker exec -it web sh`?", o: ["Crea un contenedor nuevo llamado web", "Abre una terminal dentro del contenedor web, que ya está en marcha", "Borra el contenedor web", "Muestra la configuración de web"], c: 1 },
    { s: "comandos", p: "¿Qué opción de docker run pasa una variable de entorno?", o: ["-v", "-p", "-e", "-d"], c: 2 },
    { s: "comandos", p: "En Git Bash, un `-v datos:/var/lib/mysql` da un error de ruta extraño con «C:/Program Files/Git». ¿Qué haces?", o: ["Reinstalar Docker", "export MSYS_NO_PATHCONV=1 (o escribir //var/lib/mysql)", "Usar latest", "Cambiar de puerto"], c: 1 },
    { s: "comandos", p: "¿Qué diferencia hay entre `docker rm` y `docker rm -f`?", o: ["Ninguna", "rm solo borra contenedores parados; rm -f para y borra uno en marcha", "rm -f borra también la imagen", "rm -f borra los volúmenes"], c: 1 },
    { s: "dockerfile", p: "¿Cuándo se ejecuta la instrucción RUN de un Dockerfile?", o: ["Cada vez que arranca un contenedor", "Al construir la imagen", "Al subir la imagen", "Al borrar el contenedor"], c: 1 },
    { s: "dockerfile", p: "¿Qué hace la instrucción EXPOSE?", o: ["Publica el puerto en el equipo", "Documenta en qué puerto escucha la aplicación, sin publicarlo", "Abre el cortafuegos", "Expone las variables de entorno"], c: 1 },
    { s: "dockerfile", p: "¿Qué indica el punto final en `docker build -t app:1.0 .`?", o: ["Que es la última versión", "La carpeta de contexto de la construcción (donde están el Dockerfile y los archivos a copiar)", "Que se construya en segundo plano", "Nada, es opcional"], c: 1 },
    { s: "dockerfile", p: "¿Para qué sirve el archivo .dockerignore?", o: ["Para ignorar errores al construir", "Para excluir archivos del contexto de construcción, de modo que no entren en la imagen", "Para no subir la imagen", "Para ocultar contenedores"], c: 1 },
    { s: "dockerfile", p: "¿Qué ventaja tiene un Dockerfile multi-etapa?", o: ["Construye más rápido siempre", "La imagen final solo contiene el resultado, sin las herramientas de compilación, y pesa menos", "Permite usar varios puertos", "Evita usar FROM"], c: 1 },
    { s: "dockerfile", p: "¿Qué instrucción define el usuario con el que se ejecutará el contenedor?", o: ["WORKDIR", "USER", "ENV", "RUN"], c: 1 },
    { s: "dockerfile", p: "Has cambiado un archivo que tu Dockerfile copia con COPY. ¿Qué hay que hacer para que el contenedor lo muestre?", o: ["Nada, se actualiza solo", "Reconstruir la imagen y crear un contenedor nuevo a partir de ella", "docker restart", "docker logs"], c: 1 },
    { s: "persistencia", p: "¿Qué tipo de montaje es `-v datos-nautica:/var/lib/mysql`?", o: ["Bind mount", "Volumen con nombre", "Red", "Capa de la imagen"], c: 1 },
    { s: "persistencia", p: "¿Para qué es más adecuado un bind mount?", o: ["Para los datos de la base de datos en producción", "Para archivos que editas tú, como el código mientras desarrollas o la configuración", "Para las subidas de los usuarios", "Para nada: está obsoleto"], c: 1 },
    { s: "persistencia", p: "Dentro de un contenedor, `localhost` apunta a…", o: ["el equipo anfitrión", "el propio contenedor", "el contenedor de la base de datos", "Docker Hub"], c: 1 },
    { s: "persistencia", p: "¿En qué tipo de red se pueden encontrar los contenedores por su nombre?", o: ["En la red bridge por defecto", "En una red creada por el usuario (o la que crea Compose)", "En la red host", "En ninguna"], c: 1 },
    { s: "persistencia", p: "Borras un contenedor de MariaDB que guardaba sus datos en un volumen con nombre. ¿Qué pasa con los datos?", o: ["Se pierden", "Siguen en el volumen y se recuperan al crear otro contenedor con el mismo volumen", "Pasan a la imagen", "Se suben a Docker Hub"], c: 1 },
    { s: "persistencia", p: "¿Qué opción antigua para conectar contenedores está obsoleta?", o: ["--network", "--link", "-p", "-v"], c: 1 },
    { s: "compose", p: "¿Qué hace `docker compose down -v`?", o: ["Para los contenedores y conserva los datos", "Para y elimina contenedores y red, y además borra los volúmenes", "Solo muestra los volúmenes", "Actualiza las imágenes"], c: 1 },
    { s: "compose", p: "¿Qué carácter NO se puede usar para sangrar un archivo YAML?", o: ["El espacio", "El tabulador", "Ninguno: valen los dos", "El guion"], c: 1 },
    { s: "compose", p: "¿Qué garantiza `depends_on` en Compose?", o: ["Que el servicio del que depende está listo para recibir conexiones", "Solo el orden de arranque de los servicios", "Que se reinicie si falla", "Que los dos servicios usen el mismo volumen"], c: 1 },
    { s: "compose", p: "¿Dónde deberían ir las contraseñas de un proyecto real con Compose?", o: ["En el docker-compose.yml, que se sube a Git", "En un archivo .env excluido de Git", "En el Dockerfile", "En el README"], c: 1 },
    { s: "compose", p: "¿Qué comando de Compose muestra los registros de todos los servicios en directo?", o: ["docker compose ps", "docker compose logs -f", "docker compose top", "docker compose events"], c: 1 },
    { s: "compose", p: "¿Qué hace `docker compose -f docker-compose.yml -f docker-compose.local.yml up -d`?", o: ["Levanta dos proyectos separados", "Fusiona los dos archivos y levanta el resultado", "Ignora el segundo archivo", "Da error"], c: 1 },
    { s: "compose", p: "¿Qué comando comprueba si un docker-compose.yml es válido sin levantar nada?", o: ["docker compose check", "docker compose config", "docker compose test", "docker compose lint"], c: 1 },
    { s: "hub", p: "¿Qué comando pone a una imagen local el nombre con tu usuario de Docker Hub?", o: ["docker rename", "docker tag", "docker push", "docker label"], c: 1 },
    { s: "hub", p: "¿Qué orden de comandos sirve para publicar una imagen en Docker Hub?", o: ["push, tag, login", "login, tag, push", "tag, push, login", "build, push, tag"], c: 1 },
    { s: "hub", p: "¿Por qué no debe publicarse el puerto de la base de datos en un servidor real?", o: ["Porque consume memoria", "Porque permitiría que cualquiera desde fuera intentara conectarse; solo debe ser accesible desde la red interna", "Porque Docker no lo permite", "Porque ralentiza la web"], c: 1 },
    { s: "hub", p: "¿Qué herramientas analizan vulnerabilidades en imágenes Docker?", o: ["Trivy y Docker Scout", "Git y GitHub", "Nginx y Apache", "Compose y Makefile"], c: 0 },
    { s: "hub", p: "¿Qué es Podman?", o: ["Un registro de imágenes", "Una alternativa compatible con Docker, sin demonio y sin necesidad de root", "Un orquestador como Kubernetes", "Un sistema operativo"], c: 1 }
  ]
});
