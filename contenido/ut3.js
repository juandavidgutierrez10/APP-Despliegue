/*
 * UT3 · Arquitectura web y fundamentos del despliegue
 * Contenido de la unidad. Cómo editarlo: ver GUIA_PROFESOR.md
 */
DAW.unidad({
  id: "ut3",
  secciones: [

    /* =====================================================================
       1. DEL DESARROLLO A PRODUCCIÓN
       ===================================================================== */
    {
      id: "desplegar",
      titulo: "Del desarrollo a producción",
      objetivos: [
        "Explicar qué es desplegar una aplicación y qué se persigue al hacerlo.",
        "Distinguir los entornos de desarrollo, pruebas y producción, y saber para qué sirve cada uno.",
        "Diferenciar front-end y back-end, y página web y aplicación web."
      ],
      claves: ["Despliegue y sus objetivos: accesible, estable, escalable y segura", "Entornos de desarrollo, pruebas (staging) y producción", "Front-end frente a back-end; el back-end expone una API", "Página web estática, página dinámica y aplicación web"],
      bloques: [
        { t: "md", md: [
          "En la UT1 guardaste el código en GitHub y en la UT2 aprendiste a empaquetarlo en contenedores. Hasta ahora las aplicaciones eran sencillas y las tratabas como una «caja»: no hacía falta saber qué había dentro.",
          "Náutica Bahía quiere ahora algo más ambicioso: una **tienda con catálogo, reservas de kayaks y un panel de gestión**. Antes de instalar nada, hay que entender cómo se organiza una aplicación web y qué software la sirve. Si no, acabarás copiando comandos sin saber por qué funcionan… ni por qué fallan."
        ] },
        { t: "h", txt: "Qué es desplegar" },
        { t: "md", md: [
          "**Desplegar** es llevar una aplicación desde el entorno donde se programa hasta el entorno de **producción**, donde la usan los clientes reales. Programar la tienda es como cocinar un plato en tu casa; desplegarla es abrir el restaurante.",
          "Un buen despliegue persigue cuatro objetivos. Piensa en cada uno con la tienda de Náutica Bahía:"
        ] },
        { t: "tabla", cab: ["Objetivo", "Qué significa", "En Náutica Bahía"], filas: [
          ["**Accesible**", "Se puede usar desde cualquier sitio, a cualquier hora.", "Un cliente reserva un kayak desde el móvil, en la playa, a las 11 de la noche."],
          ["**Estable**", "No se cae y se comporta igual cada día.", "La web no se rompe el sábado de agosto con más reservas."],
          ["**Escalable**", "Aguanta más carga sin perder rendimiento.", "En verano hay 200 usuarios a la vez; en enero, 5."],
          ["**Segura**", "Protege los datos y resiste ataques.", "Los datos de los clientes no se filtran (RGPD) y nadie entra en el panel de gestión."]
        ] },
        { t: "md", md: [
          "Además, el proceso de despliegue tiene que ser **ágil** (publicar mejoras rápido: lo que en las empresas llaman *time-to-market*), **automatizado** (cada paso manual es una oportunidad de equivocarse) y **documentado** (para poder repetirlo, arreglar problemas y formar a quien llegue nuevo)."
        ] },
        { t: "idea", md: "Desplegar bien es **tomar decisiones con criterio**, no seguir recetas. Para elegir qué instalar y cómo conectarlo hay que entender primero cómo se organiza la aplicación y en qué idioma se hablan sus piezas. De eso trata esta unidad." },

        { t: "h", txt: "Entornos: nunca se prueba en producción" },
        { t: "md", md: [
          "Imagina que cambias el cálculo del precio del alquiler y lo subes directamente a la web real. Si te has equivocado, el primero en notarlo será un cliente al que le cobras 0 € o 4.000 €. Por eso una aplicación pasa por **varios entornos**, cada uno con un propósito:"
        ] },
        { t: "tabla", cab: ["Entorno", "Para qué sirve", "Características habituales"], filas: [
          ["**Desarrollo**", "Programar y probar rápido en tu equipo.", "Datos de prueba, depuración activada, sin HTTPS."],
          ["**Pruebas / staging**", "Verificar la versión completa antes de publicarla.", "Lo más parecido posible a producción, con datos realistas."],
          ["**Producción**", "Servir a los clientes reales.", "Datos reales, HTTPS, copias de seguridad, seguridad reforzada."]
        ] },
        { t: "md", md: "Ya lo practicaste en la **P3 de la UT2**: un mismo proyecto con un `docker-compose.local.yml` (MariaDB, código montado, puerto de la base de datos abierto) y un `docker-compose.dev.yml` (MySQL 8, sin código montado). Eran dos entornos de la misma aplicación." },
        { t: "test", p: "Un compañero ha cambiado el cálculo del precio del alquiler. Ya funciona en su portátil. ¿Qué debería hacer antes de que lo vean los clientes?", o: [
          "Subirlo directamente a producción: si funciona en su portátil, funcionará en el servidor.",
          "Desplegarlo en el entorno de pruebas (staging), que imita a producción, y verificarlo allí.",
          "Probarlo en producción de madrugada, cuando hay pocos clientes.",
          "Nada más: las pruebas en desarrollo ya son suficientes."
        ], c: 1, e: "Su portátil no es igual que el servidor (otras versiones, otros datos, otra configuración). El entorno de pruebas existe para detectar esas diferencias **antes** de que afecten a clientes reales.", fb: ["«En mi máquina funciona» es justo el problema que resuelven los entornos de pruebas (y los contenedores).", "", "Aunque haya pocos clientes, los hay: y si algo se rompe, se rompe con datos reales.", "Desarrollo usa datos de prueba y una configuración distinta; no garantiza nada en producción."] },
        { t: "relacionar", p: "¿A qué entorno corresponde cada característica?", pares: [
          ["Depuración activada y datos inventados", "Desarrollo"],
          ["Copia casi idéntica de producción, con datos realistas", "Pruebas / staging"],
          ["HTTPS, copias de seguridad y datos de clientes reales", "Producción"]
        ] },

        { t: "h", txt: "Front-end y back-end" },
        { t: "md", md: [
          "La pregunta que lo aclara todo es: **¿dónde se ejecuta este código?**",
          "- **Front-end** es lo que se ejecuta en el **navegador** del usuario: lo que ve y toca. Se construye con HTML, CSS y JavaScript, a menudo con frameworks como React, Vue, Angular o Svelte.\n- **Back-end** es lo que se ejecuta en el **servidor**: recibe las peticiones, aplica la lógica de negocio, consulta la base de datos y gestiona la seguridad. Se programa en PHP, Java, Python, C#, Ruby o Node.js.",
          "En la tienda, el calendario donde eliges el día es front-end; comprobar que quedan kayaks libres ese día y guardar la reserva es back-end."
        ] },
        { t: "flujo", nodos: [{ b: "Navegador o app móvil", s: "front-end" }, { b: "API", s: "JSON sobre HTTP" }, { b: "Back-end", s: "lógica de negocio", hl: true }, { b: "Base de datos", s: "los datos" }], pie: "Un mismo back-end puede atender a la web, a una app móvil o a otro sistema a través de su API." },
        { t: "md", md: "Hoy el back-end suele ser **independiente del tipo de cliente**: expone una **API** que devuelve datos en formatos estándar (normalmente **JSON**). Así, el mismo back-end sirve a la web, a una app móvil, a una aplicación de escritorio o a otra empresa. La API del almacén que versionaste en la UT1 es un back-end de este tipo." },
        { t: "relacionar", p: "¿Front-end o back-end? Piensa dónde se ejecuta cada cosa.", pares: [
          ["El botón «Reservar» cambia de color al pasar el ratón", "Front-end (navegador)"],
          ["Comprobar que quedan kayaks libres para esa fecha", "Back-end (servidor)"],
          ["Guardar la reserva en la base de datos", "Back-end (servidor)"],
          ["Mostrar un aviso si dejas vacío el campo del teléfono", "Front-end (navegador)"],
          ["Comprobar que el usuario y la contraseña son correctos", "Back-end (servidor)"]
        ] },
        { t: "cuidado", md: "La validación en el navegador (JavaScript) es **comodidad, no seguridad**. Cualquiera puede saltársela enviando la petición directamente con `curl`. Lo que importa de verdad (precios, disponibilidad, permisos) se comprueba **siempre en el back-end**." },

        { t: "h", txt: "Página web y aplicación web" },
        { t: "tabla", cab: ["", "Página web", "Aplicación web"], filas: [
          ["**Finalidad**", "Informar.", "Ofrecer servicios interactivos: registrarse, gestionar datos, realizar tareas."],
          ["**Tipos**", "**Estática** (contenido fijo, se puede ver sin servidor) o **dinámica** (se genera según el usuario o los datos).", "Siempre dinámica."],
          ["**Necesita**", "Un servidor web (las dinámicas, además, código en el servidor).", "Un servidor web, código en el servidor y, normalmente, una base de datos."],
          ["**Ejemplo**", "`contacto.html` de Náutica Bahía.", "La tienda con reservas y pagos."]
        ] },
        { t: "md", md: [
          "Ojo con una confusión frecuente: **interactiva no es lo mismo que dinámica**. Una página puede tener muchísimo JavaScript (menús, animaciones, cuestionarios…) y seguir siendo **estática**: el servidor entrega siempre los mismos archivos y todo ocurre en tu navegador.",
          "Lo que la hace **dinámica** es que el **servidor genere** la respuesta según quién la pide o según los datos (por ejemplo, el stock de kayaks de hoy)."
        ] },
        { t: "test", p: "Estos apuntes que estás usando tienen ejercicios, un tutor y guardan tu progreso. Están publicados en GitHub Pages y también funcionan abriendo `index.html` desde tu disco. ¿Qué son?", o: [
          "Una aplicación web dinámica: guardan datos del usuario.",
          "Una página estática: el servidor entrega siempre los mismos archivos y todo se ejecuta en tu navegador.",
          "Una aplicación con back-end en Java.",
          "Una página dinámica, porque tiene JavaScript."
        ], c: 1, e: "Tu progreso se guarda en el **almacenamiento local de tu navegador**, no en un servidor. Por eso, si cambias de ordenador, no aparece. No hay back-end: es una web estática muy interactiva.", fb: ["Guarda datos, sí, pero en tu propio navegador (localStorage), no en un servidor.", "", "No hay ningún servidor de aplicaciones: GitHub Pages solo entrega archivos.", "Tener JavaScript la hace interactiva, no dinámica."] },
        { t: "abierta", p: "Náutica Bahía tiene `contacto.html` (dirección y horario) y quiere publicar la tienda con reservas. Explica qué necesita cada una para funcionar en internet y por qué son diferentes.", modelo: "`contacto.html` es una **página estática**: siempre muestra lo mismo, así que basta con un **servidor web** (Nginx o Apache) que entregue el archivo; incluso se podría abrir sin servidor. La tienda es una **aplicación web**: la respuesta depende de los datos (qué kayaks quedan libres, qué ha reservado cada cliente), así que necesita **código ejecutándose en el servidor** (back-end, en un servidor de aplicaciones o un intérprete como PHP), una **base de datos** donde guardar productos y reservas y, además, un servidor web delante. También necesita más seguridad (HTTPS, protección de datos personales).", claves: ["Identifica contacto.html como página estática", "Dice que a la estática le basta un servidor web", "Identifica la tienda como aplicación web (dinámica)", "Menciona que la tienda necesita código en el servidor (back-end)", "Menciona la base de datos", "Explica la diferencia: el contenido depende de los datos o del usuario"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué significa «desplegar» una aplicación web?", o: ["Programarla y probarla en tu ordenador.", "Llevarla del entorno de desarrollo a producción, donde la usan los clientes reales.", "Subir el código a GitHub.", "Diseñar la interfaz de usuario."], c: 1, e: "Subir el código a GitHub es guardarlo y compartirlo; desplegar es **ponerlo en marcha** para los usuarios reales." },
          { p: "¿Dónde se ejecuta el código de back-end?", o: ["En el navegador del usuario.", "En el servidor.", "En GitHub.", "En la base de datos."], c: 1 },
          { p: "¿Qué entorno trabaja con los datos reales de los clientes?", o: ["Desarrollo", "Pruebas (staging)", "Producción", "Todos"], c: 2 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Empecemos por lo básico. **Desplegar** es llevar una aplicación desde donde se programa (tu portátil) hasta **producción**, el entorno donde la usan los clientes reales.",
            "Piensa en un restaurante: cocinar un plato en tu casa es *programar*; abrir el restaurante con local, dirección, puerta segura y proveedores es *desplegar*.",
            "Un buen despliegue persigue que la aplicación sea **accesible** (se puede usar desde cualquier sitio), **estable** (no se cae), **escalable** (aguanta más usuarios) y **segura** (protege los datos)."
          ], otra: "Dicho de otra forma: tu aplicación en tu portátil solo la puedes usar tú. Desplegarla es conseguir que un cliente de Náutica Bahía la abra desde su móvil, a cualquier hora, sin que se caiga y sin que nadie robe sus datos.", tema: "qué es desplegar una aplicación web y sus objetivos" },
          { t: "test", p: "La web de Náutica Bahía va perfecta en invierno, pero en agosto, con 200 personas reservando a la vez, tarda 40 segundos en cargar. ¿Qué objetivo del despliegue está fallando?", o: ["Accesible", "Estable", "Escalable", "Segura"], c: 2, e: "**Escalable**: capacidad de absorber más carga sin perder rendimiento.", fb: ["Se puede acceder; el problema es que va lentísima con mucha gente.", "No se cae: funciona, pero no aguanta la carga.", "", "No hay ningún problema de seguridad en el enunciado."] },
          { t: "explica", md: [
            "Ahora, los **entornos**. Nunca se prueba un cambio directamente en la web real: si falla, lo sufren los clientes.",
            "- **Desarrollo**: tu portátil. Datos inventados, errores visibles para depurar.\n- **Pruebas o staging**: una copia lo más parecida posible a producción. Aquí se comprueba la versión completa.\n- **Producción**: la de verdad. Datos reales, HTTPS, copias de seguridad.",
            "¿Por qué no basta con probar en tu portátil? Porque tu portátil no es igual que el servidor: otras versiones, otra configuración, otros datos. El famoso «en mi máquina funciona»."
          ], otra: "Es como un ensayo general de una obra de teatro: se hace en el mismo escenario, con vestuario y luces, antes del estreno con público. Ensayar en el salón de casa (desarrollo) no basta.", tema: "los entornos de desarrollo, pruebas (staging) y producción" },
          { t: "test", p: "¿Qué característica tiene el entorno de pruebas (staging)?", o: ["Tiene la depuración activada y datos inventados.", "Es lo más parecido posible a producción, con datos realistas.", "Lo usan los clientes reales.", "No necesita base de datos."], c: 1 },
          { t: "explica", md: [
            "Siguiente idea: **front-end y back-end**. La pregunta clave es *¿dónde se ejecuta este código?*",
            "- En el **navegador** del usuario → **front-end** (HTML, CSS, JavaScript).\n- En el **servidor** → **back-end** (PHP, Java, Python…), que aplica la lógica, consulta la base de datos y gestiona la seguridad.",
            "Hoy el back-end suele exponer una **API** que devuelve JSON, de modo que la misma lógica sirve a la web, a una app móvil o a otro sistema."
          ], otra: "Front-end es el escaparate y el mostrador de la tienda; back-end es el almacén y la oficina, donde se comprueba el stock y se registran las ventas. El cliente solo ve lo primero.", tema: "la diferencia entre front-end y back-end" },
          { t: "test", p: "El formulario de reserva comprueba con JavaScript que la fecha de devolución es posterior a la de recogida. ¿Basta con eso para impedir reservas con fechas imposibles?", o: [
            "Sí: si el JavaScript lo bloquea, la petición nunca llega al servidor.",
            "No: el JavaScript se ejecuta en el navegador y se puede saltar (por ejemplo, enviando la petición con curl). Hay que comprobarlo también en el back-end.",
            "Sí, siempre que la web use HTTPS.",
            "No, porque JavaScript no puede comparar fechas."
          ], c: 1, e: "La validación en el front-end es para la comodidad del usuario. La que **protege** es la del back-end, porque el servidor no puede fiarse de lo que le llega." },
          { t: "explica", md: [
            "Última idea: **página web frente a aplicación web**.",
            "- Una **página estática** muestra siempre lo mismo (`contacto.html`). Basta un servidor web que entregue el archivo.\n- Una **página dinámica** se genera en el servidor según el usuario o los datos.\n- Una **aplicación web** ofrece servicios (reservar, registrarse, gestionar): siempre es dinámica y casi siempre necesita base de datos.",
            "Trampa típica: **interactiva no es dinámica**. Estos mismos apuntes tienen mucho JavaScript, pero son estáticos: el servidor entrega siempre los mismos archivos."
          ], tema: "la diferencia entre página web estática, dinámica y aplicación web" },
          { t: "abierta", p: "Con tus palabras: ¿qué necesita para funcionar en internet `contacto.html` y qué necesita la tienda con reservas? ¿Por qué son diferentes?", modelo: "`contacto.html` es estática: basta con un servidor web que entregue el archivo. La tienda es una aplicación web dinámica: necesita código en el servidor (back-end) que genere las respuestas según los datos, una base de datos para productos y reservas, y un servidor web delante. La diferencia es que en la tienda el contenido depende de los datos y del usuario.", claves: ["contacto.html es estática y le basta un servidor web", "La tienda es una aplicación web dinámica", "La tienda necesita back-end (código en el servidor)", "La tienda necesita base de datos", "Explica que el contenido depende de los datos o del usuario"] }
        ],
        reto: {
          titulo: "Clasifica las piezas de Náutica Bahía",
          md: [
            "Para cada elemento, indica: **(a)** si es front-end o back-end, o si es una página estática o una aplicación; y **(b)** en qué entorno lo probarías antes de publicarlo.",
            "1. La página `quienes-somos.html`, con fotos del local.\n2. El cálculo del precio con descuento por alquilar 3 días o más.\n3. El carrusel de fotos de la portada.\n4. El panel donde el dueño da de alta productos nuevos.\n5. Un cambio en la tabla de la base de datos donde se guardan las reservas.",
            "Escribe tus respuestas en un papel o en un archivo antes de mirar la solución."
          ],
          criterios: ["Distingues lo que se ejecuta en el navegador de lo que se ejecuta en el servidor", "Identificas qué elementos necesitan base de datos", "Justificas por qué el cambio en la base de datos se prueba en staging antes de producción"],
          pista: "Para cada elemento pregúntate: ¿el contenido cambia según los datos o el usuario? ¿Dónde se ejecuta el código?",
          solucion: "1. Página estática (servidor web). 2. Back-end: es lógica de negocio (nunca en el navegador, se podría manipular). 3. Front-end (JavaScript en el navegador). 4. Aplicación web: back-end con base de datos y acceso restringido. 5. Back-end / base de datos. Todo se prueba primero en desarrollo y después en **staging**; el cambio en la base de datos es el más delicado, porque en producción afecta a datos reales: se prueba en staging con datos realistas y con copia de seguridad antes de aplicarlo."
        },
        cierre: "desplegar es llevar la aplicación a producción de forma accesible, estable, escalable y segura; hay tres entornos; front-end es el navegador y back-end el servidor; e interactivo no es lo mismo que dinámico."
      }
    },

    /* =====================================================================
       2. ARQUITECTURAS WEB
       ===================================================================== */
    {
      id: "arquitecturas",
      titulo: "Arquitecturas web y su impacto en el despliegue",
      objetivos: [
        "Describir las arquitecturas monolítica, por capas (MVC), microservicios, serverless y basada en eventos.",
        "Distinguir capas (división lógica) de niveles (división física).",
        "Explicar qué hacen un proxy inverso, un balanceador, una caché y una CDN.",
        "Elegir una arquitectura con criterio: la más simple que cumple los requisitos."
      ],
      claves: ["Monolítica, por capas (MVC), microservicios, serverless (FaaS) y SOA/EDA", "Cómo se despliega cada arquitectura", "Capas (lógicas) frente a niveles o tiers (físicos)", "Proxy inverso, balanceador de carga, caché y CDN", "La arquitectura correcta es la más simple que cumple los requisitos"],
      bloques: [
        { t: "md", md: [
          "La **arquitectura** es la forma en que se reparte el trabajo entre las piezas de una aplicación. Parece un asunto de programadores, pero a quien despliega le afecta de lleno: decide **qué se empaqueta, cuántos servidores o contenedores hacen falta y cómo se comunican**.",
          "Una analogía para todo el apartado: los restaurantes. Un bar pequeño donde una persona cocina, sirve y cobra; un restaurante con sala y cocina separadas; una cadena con cocinas especializadas para cada tipo de plato… Todos dan de comer, pero se organizan (y se amplían) de forma muy distinta."
        ] },
        { t: "h", txt: "Los modelos más habituales" },
        { t: "h3", txt: "Monolítica" },
        { t: "md", md: "Interfaz, lógica y datos van **en una sola aplicación** que se despliega como una unidad: un WAR o JAR, una carpeta PHP o una imagen Docker. Es sencilla de desarrollar, probar y desplegar, y es lo ideal para proyectos pequeños o un primer producto (MVP). Su problema aparece al crecer: cualquier cambio obliga a desplegarlo todo, y si una parte falla puede tumbar el conjunto. *Es el bar donde una persona lo hace todo.*" },
        { t: "h3", txt: "Por capas (MVC)" },
        { t: "md", md: "Separa el código en **Modelo** (datos), **Vista** (presentación) y **Controlador** (lógica que coordina). Es la aplicación PHP de la P2 de la UT2. Se despliega con un servidor web, un proceso que ejecuta la aplicación y una base de datos, juntos o en contenedores independientes. Es la arquitectura típica de las aplicaciones empresariales con requisitos claros. *Sala y cocina separadas: cada uno a lo suyo.*" },
        { t: "h3", txt: "Microservicios" },
        { t: "md", md: "La aplicación se divide en **servicios pequeños e independientes** (usuarios, catálogo, pagos…), cada uno con su propio ciclo de vida, su contenedor y, a menudo, su base de datos. Cada equipo despliega su servicio sin esperar a los demás y se escala solo lo que lo necesita. A cambio, la operación se complica muchísimo: hace falta un **orquestador** (Kubernetes), CI/CD por servicio y vigilar la comunicación entre todos. *Una cadena con una cocina especializada para cada cosa.*" },
        { t: "h3", txt: "Serverless (FaaS)" },
        { t: "md", md: "Subes **funciones** al proveedor (AWS Lambda, Azure Functions, Google Cloud Functions) y defines qué las dispara: una petición, un archivo subido, una hora. No gestionas servidores y pagas solo cuando se ejecutan. Encaja con tareas esporádicas, como generar una factura en PDF cuando se confirma una reserva. *Un catering que solo viene cuando hay evento.*" },
        { t: "h3", txt: "SOA y basada en eventos (EDA)" },
        { t: "md", md: "Los servicios se comunican enviando **mensajes o eventos** a un intermediario (*broker*) como RabbitMQ o Kafka, en lugar de llamarse directamente: uno publica «reserva confirmada» y los interesados (facturación, correo, estadísticas) reaccionan. Sirve para integrar sistemas distintos y para procesar tareas en segundo plano. *Las comandas que la sala deja en la cocina: quien esté libre las recoge.*" },
        { t: "tabla", cab: ["Modelo", "Cómo se despliega", "Ideal para"], filas: [
          ["Monolítica", "Una unidad (WAR/JAR, paquete PHP o imagen Docker) en un servidor o PaaS.", "Proyectos pequeños, MVP."],
          ["Por capas (MVC)", "Servidor web + proceso de aplicación + base de datos, o contenedores independientes.", "Aplicaciones empresariales con requisitos claros."],
          ["Microservicios", "Cada servicio en su contenedor, con orquestador (Kubernetes) y CI/CD por servicio.", "Aplicaciones complejas, grandes empresas."],
          ["Serverless (FaaS)", "Funciones subidas al proveedor, con sus disparadores.", "Tareas esporádicas, dirigidas por eventos."],
          ["SOA / EDA", "Servicios más un broker o bus de eventos (RabbitMQ, Kafka).", "Integrar sistemas distintos, procesamiento asíncrono."]
        ] },
        { t: "relacionar", p: "¿Qué arquitectura encaja mejor con cada situación?", pares: [
          ["Una startup quiere lanzar en un mes una primera versión de su app de reservas", "Monolítica"],
          ["Una plataforma de vídeo con cientos de equipos que despliegan cada uno su parte", "Microservicios"],
          ["Generar un PDF cada vez que alguien confirma una reserva, unas 20 veces al día", "Serverless (FaaS)"],
          ["El sistema de reservas, el de facturación y el de correo deben enterarse de cada venta", "Basada en eventos (EDA)"]
        ], e: "No hay una arquitectura «mejor»: hay una que encaja con el problema, el tamaño del equipo y el presupuesto." },

        { t: "h", txt: "Capas y niveles: no es lo mismo" },
        { t: "md", md: [
          "Dos palabras que se confunden mucho:",
          "- Las **capas** son una división **lógica** del código: presentación, lógica de negocio y datos. Están en el código fuente.\n- Los **niveles** (*tiers*) son una división **física**: cuántas máquinas o contenedores intervienen.",
          "Una aplicación de tres capas puede ejecutarse en **un solo nivel** (todo en un contenedor) o en **tres** (un contenedor para cada cosa). Tu aplicación PHP MVC de la UT2 tenía tres capas y se ejecutaba en dos niveles: el contenedor de la aplicación y el de MySQL."
        ] },
        { t: "test", p: "Una aplicación MVC tiene la vista, el controlador y el modelo en un único contenedor, que guarda los datos en un archivo SQLite dentro de ese mismo contenedor. ¿Cuántas capas y cuántos niveles tiene?", o: ["1 capa y 1 nivel", "3 capas y 3 niveles", "3 capas y 1 nivel", "1 capa y 3 niveles"], c: 2, e: "Tres capas lógicas (MVC), pero todo se ejecuta en un único contenedor: un nivel." },

        { t: "h", txt: "Piezas que aparecen cuando la aplicación crece" },
        { t: "md", md: [
          "Con pocos usuarios basta con la aplicación y su base de datos. Cuando crece, aparecen piezas nuevas, y vas a montar varias en este curso:",
          "- **Proxy inverso**: recibe **todas** las peticiones en nombre de los servidores internos. Da un único punto de entrada, puede cifrar con HTTPS y esconde lo que hay detrás. Lo montarás con Nginx y Apache.\n- **Balanceador de carga**: reparte las peticiones entre **varias copias** de la aplicación para que ninguna se sature.\n- **Caché**: guarda resultados frecuentes para no recalcularlos (por ejemplo, el catálogo, que cambia poco).\n- **CDN** (*Content Delivery Network*): red de servidores repartidos por el mundo que guardan copias de lo estático (imágenes, CSS, vídeos) **cerca de cada usuario**."
        ] },
        { t: "flujo", nodos: [{ b: "Navegador", s: "cliente" }, { b: "Proxy inverso", s: "Nginx", hl: true }, { b: "Servidor de aplicaciones", s: "Tomcat" }, { b: "Base de datos", s: "MySQL / MariaDB" }], pie: "Arquitectura de tres niveles que construirás en las prácticas de la unidad." },
        { t: "relacionar", p: "¿Qué pieza resuelve cada problema?", pares: [
          ["Los clientes de Canarias tardan mucho en cargar las fotos de los kayaks", "CDN"],
          ["Una sola copia de la aplicación no aguanta el tráfico de agosto", "Balanceador de carga"],
          ["No queremos que Tomcat quede expuesto directamente a internet", "Proxy inverso"],
          ["El catálogo se consulta miles de veces y casi nunca cambia", "Caché"]
        ] },
        { t: "idea", md: "La arquitectura correcta es **la más simple que cumple los requisitos de hoy** y deja abierto el camino a los de mañana. Cada pieza añadida cuesta dinero, tiempo de mantenimiento y nuevas formas de fallar. **No montes microservicios para una tienda pequeña.**" },
        { t: "abierta", p: "Una pequeña tienda necesita catálogo con stock, reservas y aguantar unos 200 usuarios simultáneos en verano. Describe las piezas que pondrías (navegador, proxy, aplicación, base de datos…), por dónde pasa una petición y qué ocurre si cae la base de datos.", modelo: "Pondría una arquitectura de **tres niveles**: el navegador del cliente se conecta a un **proxy inverso** (Nginx) que sirve lo estático y hace HTTPS; el proxy reenvía lo dinámico a la **aplicación** (por ejemplo Tomcat, o PHP); y la aplicación consulta la **base de datos** (MySQL o MariaDB). Una petición de reserva va navegador → proxy → aplicación → base de datos, y la respuesta vuelve por el mismo camino. Para 200 usuarios basta con una copia de la aplicación bien dimensionada; si hiciera falta, se añaden copias detrás de un balanceador. **Si cae la base de datos**, el proxy y la aplicación siguen funcionando, pero todo lo que necesite datos (catálogo, reservas) falla: la aplicación devolverá errores 5xx. Por eso hacen falta copias de seguridad y monitorización.", claves: ["Incluye proxy inverso, aplicación y base de datos", "Describe el camino de la petición en orden", "Dice que lo estático puede servirlo el proxy", "Explica que si cae la base de datos fallan las funciones con datos (error del servidor)", "No propone microservicios u otras piezas innecesarias para ese tamaño"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué arquitectura despliega toda la aplicación como una sola unidad?", o: ["Microservicios", "Monolítica", "Serverless", "Basada en eventos"], c: 1 },
          { p: "¿Qué hace un balanceador de carga?", o: ["Cifra las comunicaciones.", "Reparte las peticiones entre varias copias de la aplicación.", "Guarda copias de las imágenes cerca del usuario.", "Hace copias de seguridad de la base de datos."], c: 1 },
          { p: "¿Cuál es la diferencia entre capas y niveles?", o: ["Son sinónimos.", "Las capas son una división lógica del código; los niveles, una división física (máquinas o contenedores).", "Las capas son físicas y los niveles lógicos.", "Los niveles solo existen en microservicios."], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "La **arquitectura** es cómo se reparte el trabajo entre las piezas de una aplicación. Te importa como persona que despliega porque decide **qué se empaqueta y cuántos servidores hacen falta**.",
            "Las dos más comunes en proyectos pequeños y medianos:",
            "- **Monolítica**: todo en una aplicación que se despliega de una vez (un WAR, una carpeta PHP, una imagen Docker). Sencilla. Ideal para empezar.\n- **Por capas (MVC)**: el código separado en Modelo, Vista y Controlador. Como tu aplicación PHP de la UT2."
          ], otra: "Un bar donde una sola persona cocina, sirve y cobra es un monolito: funciona muy bien con poca gente. Cuando el local crece, se separa la sala de la cocina (capas).", tema: "arquitectura monolítica y por capas (MVC)" },
          { t: "explica", md: [
            "Cuando las aplicaciones crecen mucho, aparecen otras:",
            "- **Microservicios**: muchos servicios pequeños e independientes (usuarios, catálogo, pagos), cada uno en su contenedor y desplegado por separado. Necesitan un orquestador como **Kubernetes**. Muy potentes, pero complejos.\n- **Serverless**: subes funciones a la nube y se ejecutan solo cuando algo las dispara. No gestionas servidores.\n- **Basada en eventos**: los servicios se avisan publicando mensajes en un intermediario (RabbitMQ, Kafka)."
          ], otra: "Microservicios es una cadena de restaurantes con una cocina para cada tipo de plato; serverless es un catering que solo viene cuando hay evento; eventos es el sistema de comandas: la sala deja el pedido y quien esté libre lo recoge.", tema: "microservicios, serverless y arquitectura basada en eventos" },
          { t: "test", p: "Náutica Bahía es una tienda pequeña con 2 programadores. ¿Qué arquitectura le recomendarías para la tienda online?", o: ["Microservicios con Kubernetes, por si crece.", "Un monolito por capas (MVC) con su base de datos.", "Serverless para todo.", "Una arquitectura basada en eventos con Kafka."], c: 1, e: "Para un equipo pequeño y una tienda sencilla, la opción simple es la correcta. Microservicios o Kafka multiplicarían el trabajo de operación sin aportar nada a ese tamaño.", fb: ["«Por si crece» es la excusa clásica para complicarse. Cada pieza cuesta dinero y mantenimiento.", "", "Serverless puede servir para alguna tarea suelta, pero no como arquitectura de toda la tienda.", "Un bus de eventos es para integrar muchos sistemas: aquí no hace falta."] },
          { t: "explica", md: [
            "Cuidado con esta confusión, que cae mucho en el examen: **capas** frente a **niveles**.",
            "- **Capas**: división **lógica** del código (presentación, lógica, datos).\n- **Niveles** (*tiers*): división **física** (cuántas máquinas o contenedores).",
            "Tu aplicación PHP de la UT2 tenía **3 capas** (MVC) y se ejecutaba en **2 niveles** (contenedor de la aplicación + contenedor de MySQL). Si le pones un Nginx delante, pasa a 3 niveles, pero sigue teniendo 3 capas."
          ], tema: "la diferencia entre capas y niveles en una arquitectura web" },
          { t: "test", p: "Añades un contenedor Nginx delante de la aplicación PHP de la UT2 (que ya tenía su contenedor de aplicación y su contenedor de MySQL). ¿Qué cambia?", o: ["Pasa de 3 a 4 capas.", "Pasa de 2 a 3 niveles; las capas del código siguen siendo 3.", "Pasa de 3 a 2 niveles.", "No cambia nada."], c: 1 },
          { t: "explica", md: [
            "Por último, las piezas que se añaden al crecer:",
            "- **Proxy inverso**: único punto de entrada; recibe las peticiones y las reenvía a los servidores internos. Puede hacer HTTPS y esconde lo de detrás.\n- **Balanceador de carga**: reparte entre varias copias de la aplicación.\n- **Caché**: guarda resultados frecuentes.\n- **CDN**: copias de lo estático cerca de cada usuario.",
            "Y la regla de oro: **la arquitectura correcta es la más simple que cumple los requisitos**."
          ], tema: "proxy inverso, balanceador de carga, caché y CDN" },
          { t: "test", p: "¿Qué pieza pondrías para que Tomcat no quede expuesto directamente a internet y todas las peticiones entren por un único punto?", o: ["Una CDN", "Una caché", "Un proxy inverso", "Una base de datos réplica"], c: 2 },
          { t: "abierta", p: "Explica por qué no conviene montar microservicios para una tienda pequeña como Náutica Bahía.", modelo: "Porque los microservicios resuelven problemas de aplicaciones y equipos grandes (desplegar partes por separado, escalar solo lo que lo necesita), pero tienen un coste alto: muchos servicios que desplegar y vigilar, comunicación entre ellos que puede fallar, un orquestador como Kubernetes y CI/CD para cada servicio. Para una tienda pequeña con pocos programadores, todo eso es trabajo y gasto sin beneficio: un monolito por capas con su base de datos cumple los requisitos y es más fácil de mantener. La arquitectura correcta es la más simple que cumple los requisitos.", claves: ["Dice que los microservicios aumentan la complejidad de operación", "Menciona el coste: más piezas, orquestador, mantenimiento", "Explica que sus ventajas son para aplicaciones o equipos grandes", "Propone una alternativa simple (monolito o capas)", "Enuncia la idea de la arquitectura más simple que cumple los requisitos"] }
        ],
        reto: {
          titulo: "El arquitecto de Náutica Bahía",
          md: [
            "Dibuja (en papel, en draw.io o en Excalidraw) la arquitectura que propondrías para la tienda online de Náutica Bahía con estos requisitos:",
            "- Catálogo con stock y reservas.\n- Unos 200 usuarios simultáneos en verano.\n- El dueño quiere que la web nunca enseñe directamente el servidor de aplicaciones.\n- Las fotos de los kayaks pesan mucho.",
            "Indica en el dibujo: cada pieza, el software que usarías, el camino de una petición de reserva y qué pasaría si cae cada pieza."
          ],
          criterios: ["Hay un proxy inverso como único punto de entrada", "La aplicación y la base de datos están separadas en niveles", "Explicas qué falla si cae cada pieza", "No añades piezas que los requisitos no piden (o justificas por qué)"],
          pista: "Parte del dibujo de tres niveles de esta sección (navegador → proxy → aplicación → base de datos) y pregúntate si algún requisito pide algo más. ¿Las fotos podrían servirse desde el propio Nginx o desde una CDN?",
          solucion: "Navegador → **Nginx** (proxy inverso con HTTPS, que además sirve las imágenes y el CSS) → **Tomcat** o **PHP** (la aplicación) → **MariaDB**. Una reserva recorre todo el camino; la portada con fotos solo llega hasta Nginx. Si cae Nginx, no entra nadie (sin respuesta); si cae la aplicación, Nginx devuelve **502**; si cae la base de datos, la aplicación devuelve errores 5xx en lo que necesita datos. Una CDN para las fotos es opcional (mejora la carga lejos de Murcia), y un balanceador no hace falta para 200 usuarios."
        },
        cierre: "monolito y capas para empezar; microservicios, serverless y eventos cuando el problema lo pide; capas son lógicas y niveles físicos; y la arquitectura correcta es la más simple que cumple los requisitos."
      }
    },

    /* =====================================================================
       3. EL PROTOCOLO HTTP
       ===================================================================== */
    {
      id: "http",
      titulo: "El protocolo HTTP y HTTPS",
      objetivos: [
        "Explicar las características de HTTP: texto, extensible y sin estado.",
        "Leer una petición y una respuesta HTTP completas.",
        "Conocer los métodos, las familias de códigos de estado y las cabeceras principales.",
        "Explicar qué aporta HTTPS.",
        "Observar HTTP con `curl` y con las herramientas de desarrollo del navegador."
      ],
      claves: ["Características de HTTP: protocolo de texto, extensible y sin estado; cookies y sesiones", "Formato de la petición y de la respuesta", "Métodos GET, POST, PUT, DELETE y HEAD", "Familias de códigos 1xx-5xx y los códigos 200, 301, 403, 404, 500 y 502", "Cabeceras Host, User-Agent, Content-Type, Cache-Control, Server, Set-Cookie", "HTTPS: confidencialidad, integridad y autenticación con certificados", "curl -v, curl -I y la pestaña Red del navegador"],
      bloques: [
        { t: "md", md: [
          "Todas las piezas que has visto (navegador, proxy, aplicación) se hablan en un mismo idioma: **HTTP** (*HyperText Transfer Protocol*). Si entiendes HTTP, entiendes qué pasa cuando algo falla: un 404 y un 502 cuentan historias completamente distintas.",
          "La buena noticia: HTTP es sencillo. Al final de esta sección vas a leer una conversación HTTP como quien lee un mensaje de WhatsApp."
        ] },
        { t: "h", txt: "Tres características" },
        { t: "md", md: [
          "- **Sencillo**: es un protocolo **de texto**. Una persona puede leerlo y hasta escribirlo a mano.\n- **Extensible**: admite **cabeceras** adicionales para enviar más información sin cambiar el protocolo.\n- **Sin estado**: cada petición se procesa **de forma aislada**. El servidor no recuerda las peticiones anteriores.",
          "Lo de *sin estado* tiene consecuencias. Si el servidor no recuerda nada, ¿cómo sabe que los tres kayaks del carrito son tuyos? Con **cookies**: la primera vez, el servidor te entrega un identificador (`Set-Cookie`) y tu navegador lo devuelve en cada petición siguiente (`Cookie`). Es como el ticket del guardarropa de una discoteca: el de la puerta no se acuerda de tu cara, pero con el ticket sabe qué abrigo es el tuyo. En el servidor, ese identificador apunta a tu **sesión**, donde se guarda el carrito."
        ] },
        { t: "profundiza", titulo: "¿Y si tengo varios Tomcat detrás del proxy? ¿Dónde vive esa sesión?", bloques: [
          { t: "md", md: [
            "Esta es una pregunta muy habitual cuando se empieza a escalar una aplicación, y aquí es donde el *sin estado* de HTTP vuelve a complicar las cosas: si el proxy reparte las peticiones entre varios Tomcat (lo que se llama **balanceo de carga**) y la sesión solo vive en la memoria de uno de ellos, el usuario puede perder el carrito cuando una petición suya cae en otro servidor distinto.",
            "Hay tres soluciones típicas: **afinidad de sesión** (el proxy recuerda con qué servidor habló esa cookie y siempre lo manda ahí — sencillo, pero si ese servidor cae, se pierde la sesión), **sesión compartida** (todos los Tomcat guardan la sesión en un sitio común, como una base de datos o Redis — más robusto, un poco más lento) y **tokens sin estado** (el propio identificador, por ejemplo un JWT, lleva dentro los datos necesarios y firmados, así que cualquier servidor lo puede validar sin preguntar a nadie — es el enfoque más habitual en APIs modernas)."
          ] }
        ] },

        { t: "h", txt: "Cómo es una petición y una respuesta" },
        { t: "md", md: "Una **petición** empieza con una línea que tiene el **método**, la **ruta** y la **versión**; siguen las **cabeceras**, una **línea en blanco** y, a veces, un **cuerpo**. La **respuesta** empieza con la versión, un **código de estado** y su texto; siguen las cabeceras, una línea en blanco y el **contenido**." },
        { t: "code", titulo: "Petición (lo que envía el cliente)", code: `GET /index.html HTTP/1.1
Host: www.nauticabahia.es
User-Agent: curl/8.5.0
Accept: */*
` },
        { t: "code", titulo: "Respuesta (lo que devuelve el servidor)", code: `HTTP/1.1 200 OK
Server: nginx
Content-Type: text/html; charset=utf-8
Content-Length: 1204

<!DOCTYPE html>
<html lang="es"> ...` },
        { t: "md", md: "Léelo así: «Dame `/index.html`, que es para `www.nauticabahia.es`; soy `curl` y acepto cualquier formato». Y la respuesta: «Vale (`200 OK`); soy Nginx; te envío HTML de 1204 bytes; ahí va». La línea en blanco separa las cabeceras del contenido: es obligatoria." },
        { t: "ordenar", p: "Ordena las partes de una petición HTTP con datos de un formulario:", items: ["`POST /reservas HTTP/1.1` (método, ruta y versión)", "`Host: www.nauticabahia.es` y el resto de cabeceras", "Una línea en blanco", "`producto=kayak&dias=2` (el cuerpo)"], e: "Línea de petición, cabeceras, línea en blanco y cuerpo. La respuesta sigue el mismo esquema, cambiando la primera línea por la de estado." },

        { t: "h", txt: "Métodos" },
        { t: "tabla", cab: ["Método", "Para qué se usa"], filas: [
          ["`GET`", "Obtener un recurso. Los parámetros van en la URL (`?fecha=2026-08-01`). **No debe modificar nada.**"],
          ["`POST`", "Enviar datos o crear un recurso. Los datos van en el **cuerpo**, no en la URL."],
          ["`PUT`", "Actualizar o reemplazar por completo un recurso existente."],
          ["`DELETE`", "Eliminar un recurso."],
          ["`HEAD`", "Pide **solo las cabeceras** que devolvería un GET. Sirve para comprobar que algo existe sin descargarlo."]
        ] },
        { t: "test", p: "Un programador ha hecho el formulario de inicio de sesión del panel de gestión con `GET`. ¿Qué problema tiene?", o: [
          "Ninguno: GET y POST son equivalentes.",
          "La contraseña viaja en la URL, así que queda en el historial del navegador y en los registros del servidor.",
          "GET no puede enviar datos de ningún tipo.",
          "El servidor responderá siempre 404."
        ], c: 1, e: "Con GET, los parámetros forman parte de la URL (`/login?usuario=ana&clave=1234`). Las URL se guardan en el historial, en los registros de acceso de los servidores y de los proxies. Los datos sensibles van en el cuerpo, con POST (y siempre con HTTPS)." },

        { t: "h", txt: "Códigos de estado" },
        { t: "tabla", cab: ["Familia", "Significado", "Ejemplos que debes conocer"], filas: [
          ["**1xx** Informativas", "La petición se ha recibido y se sigue procesando.", "Poco frecuentes a mano."],
          ["**2xx** Éxito", "Procesada correctamente.", "`200 OK`, `201 Created` (se ha creado un recurso)."],
          ["**3xx** Redirección", "El cliente tiene que hacer algo más: el recurso está en otro sitio.", "`301 Moved Permanently` (por ejemplo, de http a https)."],
          ["**4xx** Error del cliente", "La petición es incorrecta.", "`403 Forbidden` (no tienes permiso), `404 Not Found` (no existe)."],
          ["**5xx** Error del servidor", "Falla algo en el servidor o detrás de él.", "`500 Internal Server Error` (la aplicación ha fallado), `502 Bad Gateway` (el proxy no obtiene respuesta de la aplicación), `503 Service Unavailable`."]
        ] },
        { t: "idea", md: "Regla para no equivocarte: **4xx = la culpa es de quien pide** (ha pedido algo que no existe o no puede ver); **5xx = la culpa es de quien responde** o de lo que tiene detrás. Ante un 4xx revisas la URL; ante un 5xx revisas el servidor y sus registros." },
        { t: "profundiza", titulo: "502, 503 y 504 parecen el mismo error. ¿En qué se diferencian?", bloques: [
          { t: "tabla", cab: ["Código", "Qué está pasando exactamente"], filas: [
            ["**502 Bad Gateway**", "El proxy ha podido *conectar* con el servidor de detrás, pero la respuesta que ha recibido no es una respuesta HTTP válida (o la conexión se ha cortado a medio camino). Es el típico error cuando Tomcat se ha caído justo en ese instante o ha devuelto algo corrupto."],
            ["**503 Service Unavailable**", "El propio servicio dice explícitamente «ahora no puedo»: está sobrecargado o en mantenimiento. A veces lo manda el proxy porque no encuentra ningún servidor disponible detrás; a veces lo manda la propia aplicación."],
            ["**504 Gateway Timeout**", "El proxy ha conectado y ha esperado una respuesta, pero el servidor de detrás **no ha contestado a tiempo** (se ha quedado colgado, o la consulta a la base de datos tarda demasiado). La diferencia con el 502 es justo esa: en el 502 algo responde mal; en el 504 nadie responde nada dentro del plazo."]
          ] },
          { t: "md", md: "En la práctica, cuando veas un 502 o un 504 en Nginx, el primer sitio donde mirar no es el propio Nginx, sino **qué está haciendo Tomcat en ese momento** (¿está arrancado? ¿está respondiendo a una petición directa en su puerto? ¿hay algo en su log?)." }
        ] },
        { t: "relacionar", p: "¿Qué código esperarías en cada situación?", pares: [
          ["Pides `/kayak-azul.jpg` y esa imagen no existe", "404 Not Found"],
          ["La reserva se ha creado correctamente mediante la API", "201 Created"],
          ["Nginx funciona, pero el Tomcat que tiene detrás está parado", "502 Bad Gateway"],
          ["Intentas entrar al panel de gestión sin tener permiso", "403 Forbidden"],
          ["La aplicación Java lanza una excepción que nadie captura", "500 Internal Server Error"],
          ["Escribes `http://` y el servidor te manda a la versión `https://`", "301 Moved Permanently"]
        ] },

        { t: "h", txt: "Cabeceras" },
        { t: "tabla", cab: ["Cabecera", "Qué indica"], filas: [
          ["`Host`", "Dominio al que va la petición. Permite que **un mismo servidor aloje varios sitios** (lo verás en la UT4 con los *virtual hosts*)."],
          ["`Accept`, `Accept-Language`", "Formatos e idioma que prefiere el cliente."],
          ["`User-Agent`", "Navegador o programa que hace la petición."],
          ["`Content-Type`, `Content-Length`", "Formato y tamaño del cuerpo (en peticiones y respuestas)."],
          ["`Cache-Control`", "Cuánto tiempo puede guardarse el contenido en caché."],
          ["`Server`", "Software del servidor. **Conviene no revelar la versión**: facilita la vida a los atacantes."],
          ["`Set-Cookie` / `Cookie`", "El servidor entrega una cookie / el navegador la devuelve en las siguientes peticiones."]
        ] },
        { t: "md", md: "Fíjate en `Server`. Si un servidor responde `Server: nginx/1.18.0`, un atacante sabe exactamente qué versión buscar en las listas de vulnerabilidades. Por eso en las configuraciones verás `server_tokens off;` (Nginx) o `ServerTokens Prod` (Apache): así solo dicen `nginx` o `Apache`." },

        { t: "h", txt: "HTTPS" },
        { t: "md", md: [
          "HTTP viaja **en texto plano**: cualquiera que esté en medio (la wifi de una cafetería, por ejemplo) puede leerlo o modificarlo. **HTTPS es HTTP cifrado con TLS** y garantiza tres cosas:",
          "- **Confidencialidad**: nadie más puede leer el contenido.\n- **Integridad**: nadie lo puede modificar por el camino sin que se note.\n- **Autenticación**: estás hablando con el servidor auténtico, no con un impostor.",
          "La autenticación se basa en los **certificados digitales**: un documento que asocia una clave pública con un dominio y que está **firmado por una autoridad de certificación** (CA) en la que confía el navegador. Es como un DNI firmado por la policía. El navegador avisa si el certificado es inválido, está caducado, es **autofirmado** o no coincide con el dominio. Cómo se consiguen e instalan, en la UT4."
        ] },
        { t: "test", p: "Una web de phishing que imita a un banco tiene el candado de HTTPS y un certificado válido para `banco-seguro-login.com`. ¿Qué garantiza ese candado?", o: [
          "Que la web pertenece al banco auténtico.",
          "Que la comunicación con ese dominio va cifrada y que hablas con quien controla ese dominio, no que sea de fiar.",
          "Que la web no tiene virus.",
          "Nada: el candado solo es decorativo."
        ], c: 1, e: "HTTPS cifra y autentica **el dominio**. Cualquiera puede conseguir un certificado gratuito para un dominio que controle. El candado no dice que el sitio sea honrado: hay que fijarse en el dominio." },

        { t: "h", txt: "Ver HTTP en acción" },
        { t: "md", md: [
          "Tienes dos herramientas para ver todo lo anterior:",
          "- En el navegador, **F12 → pestaña Red** (*Network*): recarga la página y pulsa en la primera petición. Verás método, código, cabeceras de petición y de respuesta.\n- En la terminal, **`curl`**, que ya viene en Git Bash:"
        ] },
        { t: "code", titulo: "Git Bash", code: `$ curl -v https://example.com -o /dev/null   # petición (>) y respuesta (<) completas
$ curl -I https://example.com                # solo las cabeceras (usa el método HEAD)
$ curl -s -o /dev/null -w "%{http_code}\\n" https://example.com/no-existe   # solo el código` },
        { t: "completar", p: "Completa los comandos:", texto: "# Ver solo las cabeceras de la respuesta:\ncurl ___ http://localhost:8090\n\n# Ver la conversación completa (líneas > y <):\ncurl ___ http://localhost:8090", r: [["-I", "--head"], ["-v", "--verbose"]], e: "`-I` hace una petición HEAD y muestra las cabeceras; `-v` (*verbose*) muestra todo lo que se envía (`>`) y se recibe (`<`)." },
        { t: "practica", titulo: "HTTP con curl y con el navegador", objetivo: "Ver con tus propios ojos peticiones, respuestas, códigos y cabeceras, contra una web real y contra un Nginx en tu portátil.",
          antes: "Abre **Docker Desktop** y espera a que ponga *Engine running*. Trabaja en **Git Bash**. Usamos el puerto **8090** porque el 8080 y el 8081 los sueles tener ocupados con otras asignaturas; si el 8090 también lo está, usa otro (8095, 8099…) en todos los comandos.",
          pasos: [
            { md: "Mira las cabeceras de una web real. Localiza el código de estado, `Content-Type` y, si aparece, `Server`.", cmd: "$ curl -I https://example.com" },
            { md: "Ahora la conversación completa. Las líneas que empiezan por `>` son **tu petición**; las que empiezan por `<`, **la respuesta**. Las de `*` son información de la conexión (fíjate en las de TLS: es HTTPS).", cmd: "$ curl -v https://example.com -o /dev/null" },
            { md: "Arranca un Nginx en tu portátil:", cmd: "$ docker run -d --name http-ut3 -p 8090:80 nginx:alpine" },
            { md: "Pídele las cabeceras. ¿Qué versión de Nginx revela la cabecera `Server`?", cmd: "$ curl -I http://localhost:8090" },
            { md: "Pide algo que no existe y quédate solo con el código:", cmd: "$ curl -s -o /dev/null -w \"%{http_code}\\n\" http://localhost:8090/no-existe" },
            { md: "Intenta enviarle datos con POST a un archivo estático. ¿Qué código devuelve? ¿Por qué crees que pasa?", cmd: "$ curl -i -X POST -d \"producto=kayak\" http://localhost:8090/index.html" },
            { md: "Abre `http://localhost:8090` en el navegador con **F12 → Red** abierto. Recarga con **Ctrl+F5** y pulsa en la primera petición. Busca las mismas cabeceras que has visto con curl. Recarga ahora con F5 normal: ¿aparece algún `304`?" },
            { md: "Mira el registro de accesos de Nginx: una línea por cada petición que has hecho.", cmd: "$ docker logs http-ut3" },
            { md: "Limpia al terminar:", cmd: "$ docker rm -f http-ut3" }
          ],
          esperado: "En el paso 4, `HTTP/1.1 200 OK` y `Server: nginx/1.x.x` (con la versión). En el 5, `404`. En el 6, `405 Not Allowed`: un archivo estático no sabe procesar datos. En el 8, una línea por petición con la IP, la fecha, la petición y el código.",
          comprobar: ["He identificado la línea de estado, las cabeceras y la línea en blanco", "He distinguido las líneas `>` (petición) y `<` (respuesta) de `curl -v`", "He obtenido un 404 y un 405 y sé explicar por qué", "He encontrado las mismas cabeceras en la pestaña Red del navegador", "He visto mis peticiones en el registro de Nginx"],
          problemas: [["`port is already allocated`", "Ese puerto ya lo usa otro contenedor o programa. Mira `docker ps` y usa otro puerto (por ejemplo `-p 8095:80`)."], ["`error during connect` o `Cannot connect to the Docker daemon`", "Docker Desktop no está arrancado. Ábrelo y espera a *Engine running*."], ["`The container name \"/http-ut3\" is already in use`", "Ya existe de una vez anterior: bórralo con `docker rm -f http-ut3` y repite."], ["`curl: (7) Failed to connect`", "Nadie escucha en ese puerto: ¿está el contenedor en marcha (`docker ps`)? ¿Has escrito bien el puerto?"]]
        },
        { t: "abierta", p: "HTTP es un protocolo sin estado. Explica qué significa y cómo consigue entonces una tienda online recordar tu carrito.", modelo: "**Sin estado** significa que cada petición se procesa de forma aislada: el servidor no recuerda las peticiones anteriores del mismo cliente. Para recordar el carrito se usan **cookies y sesiones**: en la primera respuesta el servidor envía la cabecera `Set-Cookie` con un identificador de sesión; el navegador lo guarda y lo devuelve en cada petición siguiente con la cabecera `Cookie`. Con ese identificador, el servidor localiza la sesión del usuario, donde guarda el carrito.", claves: ["Define sin estado: cada petición es independiente y el servidor no recuerda las anteriores", "Menciona las cookies", "Explica Set-Cookie (servidor) y Cookie (navegador)", "Menciona la sesión en el servidor, donde se guardan los datos del carrito"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué significa que HTTP sea un protocolo «sin estado»?", o: ["Que no tiene códigos de estado.", "Que cada petición se procesa de forma independiente y el servidor no recuerda las anteriores.", "Que no se puede usar con HTTPS.", "Que el servidor no guarda nunca nada en disco."], c: 1 },
          { p: "Nginx actúa como proxy delante de Tomcat y Tomcat está parado. ¿Qué código devuelve Nginx?", o: ["404", "200", "502", "301"], c: 2 },
          { p: "¿Qué método HTTP pide solo las cabeceras de un recurso?", o: ["GET", "HEAD", "POST", "PUT"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "HTTP es el **idioma** en el que se hablan el navegador y los servidores. Tiene tres características:",
            "- Es de **texto**: se puede leer a simple vista.\n- Es **extensible**: se le añaden cabeceras con más información.\n- Es **sin estado**: cada petición es independiente. El servidor no se acuerda de ti.",
            "¿Y cómo recuerda la tienda tu carrito? Con **cookies**: el servidor te da un identificador (`Set-Cookie`) y tu navegador lo devuelve en cada petición (`Cookie`). Como el ticket del guardarropa."
          ], otra: "Imagina que llamas a una centralita donde cada vez te atiende alguien distinto que no sabe nada de las llamadas anteriores. Para que sepan quién eres, das tu número de cliente en cada llamada. Ese número es la cookie.", tema: "HTTP como protocolo sin estado y el uso de cookies y sesiones" },
          { t: "test", p: "¿Qué cabecera envía el servidor para entregar una cookie al navegador?", o: ["Cookie", "Set-Cookie", "Host", "Accept"], c: 1, e: "El servidor envía `Set-Cookie`; el navegador la devuelve después en la cabecera `Cookie`." },
          { t: "explica", md: "Así es una conversación HTTP. Fíjate en las partes: línea de petición o de estado, cabeceras, **línea en blanco** y contenido.", bloques: [
            { t: "code", titulo: "Petición", code: "GET /index.html HTTP/1.1\nHost: www.nauticabahia.es\nUser-Agent: curl/8.5.0\nAccept: */*\n" },
            { t: "code", titulo: "Respuesta", code: "HTTP/1.1 200 OK\nServer: nginx\nContent-Type: text/html; charset=utf-8\nContent-Length: 1204\n\n<!DOCTYPE html> ..." }
          ], tema: "el formato de una petición y una respuesta HTTP" },
          { t: "test", p: "En la respuesta anterior, ¿qué indica `Content-Type: text/html`?", o: ["El navegador que hizo la petición.", "El formato del contenido que se envía.", "El software del servidor.", "El tamaño del contenido."], c: 1 },
          { t: "explica", md: [
            "Los **métodos** dicen qué quieres hacer: `GET` (obtener, sin modificar nada; los parámetros van en la URL), `POST` (enviar datos en el cuerpo), `PUT` (reemplazar), `DELETE` (borrar) y `HEAD` (solo cabeceras).",
            "Y los **códigos de estado**, qué ha pasado. Lo importante es la familia: **2xx** éxito, **3xx** redirección, **4xx** error del cliente, **5xx** error del servidor.",
            "Truco: **4xx, la culpa es de quien pide; 5xx, de quien responde** (o de lo que tiene detrás)."
          ], otra: "Piensa en un restaurante. 404: pides un plato que no está en la carta (culpa tuya). 403: pides entrar en la cocina (no puedes). 500: el cocinero se ha quemado la mano (culpa del restaurante). 502: el camarero va a la cocina y no hay nadie.", tema: "los métodos HTTP y las familias de códigos de estado" },
          { t: "test", p: "Pides `http://localhost:8090/app/hora.jsp` y recibes `502 Bad Gateway` con la cabecera `Server: nginx`. ¿Qué sabes seguro?", o: ["Que Nginx está parado.", "Que la página hora.jsp no existe.", "Que Nginx funciona, pero no obtiene respuesta del servidor que tiene detrás.", "Que te has equivocado al escribir la URL."], c: 2, e: "Si hay respuesta HTTP con `Server: nginx`, Nginx está vivo. El 502 dice que lo que hay detrás (Tomcat) no contesta.", fb: ["Si Nginx estuviera parado no habría ninguna respuesta HTTP, ni código ni cabeceras: `curl` diría «Connection refused».", "Si no existiera, sería un 404.", "", "Un error en la URL daría un 4xx, no un 5xx."] },
          { t: "explica", md: [
            "Ahora prueba tú. Este simulador reproduce un Nginx delante de un Tomcat. Juega con él: pide una página estática, una JSP, apaga Tomcat, apaga Nginx… y fíjate en cuándo hay código de estado y cuándo **no hay respuesta**."
          ], bloques: [{ t: "sim-http" }] },
          { t: "test", p: "En el simulador, apaga Nginx y pide cualquier ruta. ¿Por qué no aparece ningún código de estado?", o: ["Porque el simulador falla.", "Porque los códigos de estado los envía un servidor que funciona; si nadie escucha en el puerto, la conexión se rechaza antes de que haya conversación HTTP.", "Porque los códigos solo se ven con HEAD.", "Porque Tomcat sigue encendido."], c: 1 },
          { t: "explica", md: [
            "Por último, **HTTPS** = HTTP cifrado con TLS. Garantiza **confidencialidad** (nadie lo lee), **integridad** (nadie lo modifica) y **autenticación** (hablas con el servidor auténtico gracias a su **certificado**, firmado por una autoridad en la que confía el navegador).",
            "Ojo: el candado garantiza que hablas con quien controla **ese dominio**, no que el sitio sea de fiar."
          ], tema: "qué garantiza HTTPS y para qué sirven los certificados" },
          { t: "abierta", p: "Un compañero dice: «Me da un 404, el servidor está roto». ¿Tiene razón? Explícale qué significa un 404 y en qué se diferencia de un 500 o un 502.", modelo: "No tiene razón: un **404** es un error **del cliente** (familia 4xx). El servidor funciona perfectamente y le está diciendo que el recurso que ha pedido **no existe** (URL mal escrita, archivo que no está en la carpeta…). Un **500** es un error **del servidor**: la aplicación ha fallado al procesar la petición. Un **502** también es del lado del servidor, pero lo devuelve un **proxy** que no obtiene respuesta del servidor que tiene detrás. Ante un 404 se revisa la URL o dónde está el archivo; ante un 5xx, el servidor y sus registros.", claves: ["Dice que el 404 es un error del cliente (4xx)", "Explica que el servidor funciona y que el recurso no existe", "Explica el 500 como fallo de la aplicación o el servidor", "Explica el 502 como proxy sin respuesta del servidor de detrás", "Dice qué revisar en cada caso"] }
        ],
        reto: {
          titulo: "Detective HTTP",
          md: [
            "Con **curl** desde Git Bash (y Docker si quieres el último punto):",
            "1. Averigua qué servidor web declaran (`Server`) tres webs que uses a menudo, por ejemplo la de tu banco, una tienda y la del instituto. ¿Alguna oculta la versión? ¿Alguna no envía `Server`?\n2. Comprueba qué código devuelve cada una al pedir una página que no existe.\n3. Pide `http://` (sin s) de una de ellas con `curl -I`. ¿Qué código obtienes y qué cabecera te dice adónde ir?\n4. (Extra) Arranca `nginx:alpine` en el puerto 8090, comprueba que revela su versión y averigua qué tendrías que hacer para ocultarla."
          ],
          criterios: ["Sabes leer el código de estado y las cabeceras de la salida de curl", "Has encontrado al menos una redirección 301 o 302 con su cabecera `Location`", "Sabes explicar por qué conviene ocultar la versión del servidor"],
          pista: "Para el punto 3 usa `curl -I http://dominio`. La cabecera que indica el nuevo destino se llama `Location`. Para el 4, busca la directiva `server_tokens` de Nginx.",
          solucion: "Lo normal es que `http://` devuelva **301** (o 308) con `Location: https://...`: el servidor obliga a usar HTTPS. Muchas webs grandes no envían `Server` o lo envían sin versión (o con el nombre de su CDN, como `cloudflare`). Para ocultar la versión en Nginx se añade `server_tokens off;` en la configuración: entonces responde solo `Server: nginx`. Conviene porque conocer la versión exacta ayuda a un atacante a buscar vulnerabilidades conocidas."
        },
        cierre: "HTTP es texto, extensible y sin estado (de ahí las cookies); petición = método, ruta y versión + cabeceras + línea en blanco + cuerpo; 4xx es culpa de quien pide y 5xx de quien responde; y HTTPS cifra y autentica el dominio."
      }
    },

    /* =====================================================================
       4. SERVICIOS WEB, APIs Y TECNOLOGÍAS
       ===================================================================== */
    {
      id: "apis",
      titulo: "Servicios web, APIs y tecnologías",
      objetivos: [
        "Explicar qué es un servicio web, un endpoint, una API y el estilo REST.",
        "Comparar REST, GraphQL, gRPC, WebSocket y SOAP, y saber qué son los webhooks, MQTT y Kafka.",
        "Conocer las tecnologías de back-end y los gestores de bases de datos más usados.",
        "Analizar la arquitectura de una plataforma real (Netflix)."
      ],
      claves: ["Servicio web, endpoint, API y REST", "Verbos HTTP y operaciones CRUD", "REST, GraphQL, gRPC, WebSocket y SOAP", "Webhooks, MQTT y Kafka", "Spring Boot, ASP.NET Core, Laravel, Node.js, Django/Flask, Rails", "MySQL/MariaDB, PostgreSQL, SQL Server y MongoDB", "Arquitectura de Netflix: microservicios, AWS, CDN propia"],
      bloques: [
        { t: "md", md: [
          "Un **servicio web** permite que dos aplicaciones se comuniquen por la web para intercambiar datos o usar funciones de la otra, apoyándose en HTTP y en formatos como JSON o XML.",
          "Cada funcionalidad se expone en un **endpoint**: una URL concreta. La **API** (*Application Programming Interface*) es el conjunto de endpoints y las reglas para usarlos: qué hay que enviar, qué se recibe y qué códigos puede devolver. Es el «contrato» entre quien ofrece el servicio y quien lo usa."
        ] },
        { t: "h", txt: "REST: recursos y verbos" },
        { t: "md", md: "**REST** es el estilo más habitual. Cada **recurso** (los kayaks, las reservas) se identifica con una URL, y la operación la indica el **método HTTP**. Ya lo viste en la API del almacén de la UT1. Así sería una API para Náutica Bahía:" },
        { t: "tabla", cab: ["Operación", "Método y endpoint", "Respuesta típica"], filas: [
          ["Listar los kayaks", "`GET /api/kayaks`", "`200` y una lista en JSON"],
          ["Ver un kayak", "`GET /api/kayaks/3`", "`200` con el kayak, o `404` si no existe"],
          ["Crear una reserva", "`POST /api/reservas` (datos en el cuerpo)", "`201 Created`"],
          ["Modificar una reserva", "`PUT /api/reservas/15`", "`200`"],
          ["Cancelar una reserva", "`DELETE /api/reservas/15`", "`204` o `200`"]
        ] },
        { t: "code", titulo: "Probar una API REST con curl", code: `$ curl -i http://localhost:8092/api/kayaks/3
HTTP/1.1 200
Content-Type: application/json

{"id":3,"modelo":"Kayak doble","precioDia":40.0,"disponible":true}` },
        { t: "md", md: "Las ventajas de exponer el back-end como API son la **integración** entre sistemas distintos, la **reutilización** (el mismo servicio para la web, la app móvil y el panel de gestión) y la **independencia del cliente** (puedes rehacer la web entera sin tocar el back-end)." },
        { t: "relacionar", p: "Relaciona cada operación sobre los productos de la tienda con su método HTTP (CRUD: crear, leer, actualizar, borrar):", pares: [
          ["Leer el catálogo", "GET"],
          ["Dar de alta un producto nuevo", "POST"],
          ["Sustituir todos los datos de un producto", "PUT"],
          ["Retirar un producto del catálogo", "DELETE"]
        ] },

        { t: "h", txt: "Otros estilos de comunicación" },
        { t: "tabla", cab: ["Estilo", "Qué es", "Datos", "Úsalo para…"], filas: [
          ["**REST**", "Recursos y verbos HTTP.", "JSON, XML", "APIs públicas, operaciones CRUD. Simple y compatible con todo."],
          ["**GraphQL**", "El cliente pide **exactamente** los datos que necesita en una sola consulta.", "JSON", "SPA y apps móviles con pantallas que combinan muchos datos."],
          ["**gRPC**", "Llamadas a procedimientos remotos de alto rendimiento sobre HTTP/2.", "Protobuf (binario)", "Comunicación **entre microservicios**. Muy eficiente, poco legible."],
          ["**WebSocket**", "Conexión **persistente y bidireccional**.", "Texto, JSON, binario", "Tiempo real: chats, marcadores en directo, notificaciones."],
          ["**SOAP**", "Protocolo con contratos formales (WSDL).", "XML", "Sistemas empresariales antiguos (*legacy*), banca."]
        ] },
        { t: "md", md: [
          "Tres mecanismos más que verás mencionados:",
          "- **Webhooks**: en lugar de preguntar cada minuto «¿ya se ha pagado?», el otro servicio **te avisa** con un `POST` a una URL tuya cuando ocurre el evento. La pasarela de pago avisa a la tienda cuando un pago se confirma. Es la diferencia entre llamar a la tintorería cada día o que te avisen cuando esté listo.\n- **MQTT**: publicación-suscripción muy ligera; el estándar en IoT (sensores, domótica).\n- **Apache Kafka**: plataforma para publicar, almacenar y procesar enormes volúmenes de eventos."
        ] },
        { t: "relacionar", p: "¿Qué tecnología de comunicación encaja con cada caso?", pares: [
          ["Un chat de atención al cliente en la web, en tiempo real", "WebSocket"],
          ["La pasarela de pago avisa a la tienda cuando se confirma un pago", "Webhook"],
          ["Sensores de viento del puerto que envían una lectura cada 10 segundos", "MQTT"],
          ["Una API pública para que otras webs consulten el catálogo", "REST"],
          ["Dos microservicios internos que se llaman miles de veces por segundo", "gRPC"]
        ] },

        { t: "h", txt: "Tecnologías de back-end y bases de datos" },
        { t: "md", md: "No tienes que dominarlas, pero sí reconocerlas, porque cada una condiciona **qué hay que instalar** para desplegarla:" },
        { t: "tabla", cab: ["Tecnología", "Lenguaje", "Uso principal"], filas: [
          ["Spring Boot", "Java", "APIs REST, microservicios, aplicaciones grandes. Se despliega en Tomcat o con su Tomcat embebido."],
          ["ASP.NET Core", "C#", "APIs, servicios en la nube, aplicaciones empresariales."],
          ["Laravel", "PHP", "APIs y aplicaciones MVC de desarrollo rápido."],
          ["Node.js (Express, NestJS)", "JavaScript", "APIs, microservicios y tiempo real."],
          ["Django / Flask", "Python", "APIs, aplicaciones complejas, back-end para datos e IA."],
          ["Ruby on Rails", "Ruby", "APIs y aplicaciones MVC de desarrollo rápido."]
        ] },
        { t: "tabla", cab: ["Gestor de bases de datos", "Características"], filas: [
          ["MySQL / MariaDB", "Relacionales, de código abierto, muy usados con PHP (pila LAMP). MariaDB es un *fork* libre de MySQL."],
          ["PostgreSQL", "Relacional robusto, con funciones avanzadas y gran cumplimiento de estándares."],
          ["SQL Server", "De Microsoft; habitual en empresas con entornos Windows."],
          ["MongoDB", "NoSQL orientado a documentos: esquema flexible y fácil de escalar."]
        ] },

        { t: "h", txt: "Un caso real: la arquitectura de Netflix" },
        { t: "md", md: [
          "Netflix es el ejemplo clásico de arquitectura a gran escala, y es el modelo de la **Práctica 1** (investigación):",
          "- **Microservicios**: cada función (autenticación, perfiles, recomendaciones…) es un servicio independiente que un equipo despliega por separado.\n- **En la nube** (AWS), más una **CDN propia** (Open Connect) que coloca copias del contenido en servidores de los propios proveedores de internet, para que el vídeo viaje la menor distancia posible.\n- Front-end en JavaScript con React; back-end sobre todo en **Java** (y Python para análisis de datos y recomendaciones).\n- Bases de datos **NoSQL** (Cassandra, para la actividad de visualización) combinadas con **relacionales** (MySQL, para facturación y pagos).",
          "Fíjate en la última idea: **cada tipo de dato en la base de datos que mejor le encaja**. Los pagos necesitan transacciones fiables (relacional); millones de eventos de «ha visto el minuto 12» necesitan escalar (NoSQL)."
        ] },
        { t: "test", p: "¿Por qué Netflix usa una CDN propia (Open Connect) con servidores dentro de los proveedores de internet?", o: [
          "Para ahorrar en licencias de software.",
          "Para que el vídeo se sirva desde un servidor cercano al usuario, reduciendo la latencia y el tráfico por internet.",
          "Porque AWS no permite servir vídeo.",
          "Para guardar las contraseñas de los usuarios."
        ], c: 1 },
        { t: "abierta", p: "Explica qué ventajas tiene que el back-end de Náutica Bahía exponga una API REST en lugar de generar directamente las páginas HTML.", modelo: "Si el back-end expone una **API REST** que devuelve datos en JSON, es **independiente del cliente**: la misma API puede usarla la web, una app móvil, el panel de gestión o incluso otras empresas (por ejemplo, un portal de turismo que muestre los kayaks disponibles). Se **reutiliza** la lógica en lugar de duplicarla, se puede **cambiar el front-end** sin tocar el back-end y facilita la **integración** con otros sistemas. Además, front-end y back-end se pueden desplegar y escalar por separado.", claves: ["Independencia del cliente: web, móvil, otros sistemas", "Reutilización de la misma lógica", "Se puede cambiar el front-end sin tocar el back-end", "Facilita la integración con otros sistemas", "Menciona que devuelve datos (JSON) en lugar de páginas"] }
      ],
      tutor: {
        diagnostico: [
          { p: "En una API REST, ¿qué método se usa para crear un recurso nuevo?", o: ["GET", "POST", "DELETE", "HEAD"], c: 1 },
          { p: "¿Qué es un endpoint?", o: ["El final de un archivo de configuración.", "Una URL concreta que expone una funcionalidad de un servicio.", "El último servidor de una arquitectura.", "Un tipo de base de datos."], c: 1 },
          { p: "¿Qué tecnología permite una comunicación persistente y bidireccional en tiempo real?", o: ["SOAP", "REST", "WebSocket", "FTP"], c: 2 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Un **servicio web** permite que dos aplicaciones se comuniquen por HTTP. Cada funcionalidad tiene una URL, el **endpoint**, y el conjunto de endpoints con sus reglas es la **API**.",
            "En el estilo **REST**, cada recurso tiene una URL (`/api/kayaks`, `/api/reservas/15`) y el método dice la operación: `GET` leer, `POST` crear, `PUT` modificar, `DELETE` borrar. Las respuestas, en JSON, con su código de estado."
          ], otra: "Una API es como la carta de un restaurante: te dice qué puedes pedir y qué te van a traer, sin que tengas que saber cómo se cocina. El endpoint es cada plato de la carta.", tema: "qué es una API REST, un endpoint y cómo se usan los métodos HTTP" },
          { t: "test", p: "¿Qué petición usarías para cancelar la reserva número 15?", o: ["GET /api/reservas/15", "POST /api/reservas", "DELETE /api/reservas/15", "PUT /api/kayaks/15"], c: 2 },
          { t: "test", p: "La API responde `201 Created` a una petición. ¿Qué ha pasado?", o: ["Se ha borrado un recurso.", "Se ha creado un recurso nuevo correctamente.", "El recurso no existe.", "Hay que repetir la petición."], c: 1 },
          { t: "explica", md: [
            "REST no es la única opción. Quédate con **para qué** se usa cada una:",
            "- **GraphQL**: el cliente pide exactamente los datos que quiere en una consulta (apps móviles, SPA).\n- **gRPC**: binario y rapidísimo, entre microservicios.\n- **WebSocket**: conexión abierta en los dos sentidos, para tiempo real (chats).\n- **SOAP**: XML con contratos formales, sistemas antiguos.\n- **Webhook**: otro servicio te avisa con un POST cuando pasa algo (un pago confirmado).\n- **MQTT**: mensajes ligeros para IoT. **Kafka**: enormes volúmenes de eventos."
          ], tema: "las diferencias entre REST, GraphQL, gRPC, WebSocket, SOAP y los webhooks" },
          { t: "test", p: "La tienda quiere enterarse al instante de que la pasarela de pago ha confirmado un cobro, sin estar preguntando cada pocos segundos. ¿Qué mecanismo usa?", o: ["Un webhook: la pasarela hace un POST a una URL de la tienda cuando se confirma el pago.", "SOAP", "Consultar la pasarela con GET cada segundo.", "MQTT"], c: 0, e: "Preguntar cada pocos segundos se llama *polling* y desperdicia recursos. Con un webhook, el que tiene la información avisa cuando ocurre." },
          { t: "explica", md: [
            "Las tecnologías de back-end importan a quien despliega porque deciden **qué hay que instalar**: una aplicación Spring Boot necesita Java (y Tomcat, si va como WAR); una Laravel, PHP; una Express, Node.js.",
            "Y la base de datos: **MySQL/MariaDB** y **PostgreSQL** (relacionales libres), **SQL Server** (Microsoft) y **MongoDB** (NoSQL, documentos).",
            "Netflix combina las dos familias: **Cassandra** (NoSQL) para millones de eventos de visualización y **MySQL** para la facturación, que necesita transacciones fiables."
          ], tema: "las tecnologías de back-end y los gestores de bases de datos más usados" },
          { t: "abierta", p: "Explica con tus palabras qué ventajas tiene que un back-end exponga una API en lugar de generar las páginas HTML directamente.", modelo: "Con una API que devuelve datos (JSON), el back-end es independiente del cliente: la misma API la pueden usar la web, una app móvil u otros sistemas; se reutiliza la lógica, se puede rehacer el front-end sin tocar el back-end y se facilita la integración con otras empresas.", claves: ["Independencia del cliente (web, móvil, otros sistemas)", "Reutilización de la lógica", "Cambiar el front-end sin tocar el back-end", "Integración con otros sistemas"] }
        ],
        reto: {
          titulo: "Diseña la API de reservas",
          md: [
            "Diseña en una tabla la API REST de las **reservas** de Náutica Bahía. Para cada operación indica el método, el endpoint, qué se envía y qué códigos de estado puede devolver (el de éxito y al menos uno de error).",
            "Operaciones: listar las reservas de un cliente, ver una reserva, crear una reserva, cambiar las fechas de una reserva, cancelarla.",
            "Extra: ¿qué devolverías si alguien intenta reservar un kayak que ya está reservado ese día?"
          ],
          criterios: ["Cada operación usa el método adecuado", "Los endpoints identifican recursos (sustantivos), no acciones", "Usas 201 para crear y 404 para recursos que no existen", "Propones un código razonable para el conflicto de reservas"],
          pista: "Los endpoints REST son sustantivos (`/api/reservas`), no verbos (`/api/crearReserva`). Para el conflicto, busca qué significa el código `409`.",
          solucion: "`GET /api/clientes/{id}/reservas` → 200 · `GET /api/reservas/{id}` → 200 o 404 · `POST /api/reservas` (JSON con kayak, fechas y cliente) → 201 o 400 si faltan datos · `PUT /api/reservas/{id}` (fechas nuevas) → 200 o 404 · `DELETE /api/reservas/{id}` → 204 o 404. Si el kayak ya está reservado, lo más adecuado es **409 Conflict** (o 422), con un mensaje en JSON que explique el motivo."
        },
        cierre: "una API es el contrato de un servicio; en REST los recursos son URL y el método es la operación; cada estilo (GraphQL, gRPC, WebSocket, SOAP, webhooks) tiene su caso de uso; y la tecnología del back-end decide qué hay que instalar."
      }
    }
,

    /* =====================================================================
       5. SERVIDOR WEB Y SERVIDOR DE APLICACIONES
       ===================================================================== */
    {
      id: "servidores",
      titulo: "Servidor web y servidor de aplicaciones",
      objetivos: [
        "Explicar qué hace un servidor web y comparar Apache HTTP Server y Nginx.",
        "Explicar qué hace un servidor de aplicaciones y qué es Tomcat.",
        "Elegir la versión de Tomcat según la aplicación (javax frente a jakarta).",
        "Reconocer las carpetas de Tomcat y la configuración mínima de cada servidor.",
        "Arrancar Nginx, Apache y Tomcat con Docker y comparar sus respuestas."
      ],
      claves: ["Funciones de un servidor web: estáticos, virtual hosts, seguridad, compresión, redirecciones, proxy inverso", "Apache HTTP Server frente a Nginx", "Apache HTTP Server no es Apache Tomcat", "Servidor de aplicaciones: ejecuta la lógica, sesiones, acceso a datos; Tomcat ejecuta servlets y JSP", "Versiones de Tomcat: 9 (javax), 10.1 y 11 (jakarta)", "Carpetas de Tomcat: bin, conf, lib, logs, webapps, work", "Configuración mínima: puerto, carpeta, archivo por defecto, 404 y registros"],
      bloques: [
        { t: "md", md: [
          "Hasta ahora has hablado de «el servidor» como si fuera una sola cosa. En realidad hay dos papeles muy distintos, y confundirlos es el error más típico de la unidad.",
          "Vuelve al restaurante. El **camarero** recibe a los clientes, les lleva lo que ya está preparado (el pan, la bebida) y pasa a la cocina las comandas que hay que cocinar. La **cocina** prepara cada plato en el momento. El camarero es el **servidor web**; la cocina, el **servidor de aplicaciones**."
        ] },
        { t: "h", txt: "El servidor web" },
        { t: "md", md: [
          "Un **servidor web** recibe peticiones HTTP y devuelve recursos, normalmente **archivos estáticos**: HTML, CSS, JavaScript, imágenes. Cuando hace falta contenido dinámico, **pasa la petición a otro sistema**. Sus funciones:",
          "- Atender peticiones y servir contenido estático.\n- Gestionar varios dominios y sitios en la misma máquina (**virtual hosts**).\n- Aplicar reglas de seguridad, compresión o redirecciones.\n- Actuar como **proxy inverso**: reenviar peticiones a servidores internos, con balanceo de carga, caché o cifrado TLS.",
          "Los dos más usados del mundo son **Apache HTTP Server** y **Nginx**:"
        ] },
        { t: "tabla", cab: ["", "Apache HTTP Server", "Nginx"], filas: [
          ["**Modelo**", "Procesos o hilos, o eventos, según el módulo elegido.", "Orientado a eventos: muchas conexiones con pocos recursos."],
          ["**Configuración**", "Directivas y bloques (`<VirtualHost>`), más archivos `.htaccess` por carpeta.", "Bloques con llaves (`server`, `location`); sin `.htaccess`."],
          ["**Ampliación**", "Módulos que se activan y desactivan.", "La mayoría de funciones vienen integradas."],
          ["**Fortalezas**", "Flexibilidad, ecosistema y documentación.", "Rendimiento, bajo consumo, proxy inverso y balanceador."],
          ["**Uso típico**", "Alojamiento compartido, aplicaciones con muchos módulos.", "Servir estáticos y hacer de proxy delante de aplicaciones."]
        ] },
        { t: "cuidado", titulo: "Apache HTTP Server no es Apache Tomcat", md: "Es la confusión clásica (y una pregunta de examen fija). **Apache HTTP Server** (o *httpd*) es un **servidor web**. **Apache Tomcat** es un **servidor de aplicaciones Java**. Los dos son proyectos de la Apache Software Foundation: comparten fundación, no función." },
        { t: "h", txt: "El servidor de aplicaciones" },
        { t: "md", md: [
          "Un **servidor de aplicaciones** **ejecuta la lógica de la aplicación**. No se limita a entregar archivos: procesa código, consulta bases de datos y genera respuestas dinámicas. Además ofrece servicios a las aplicaciones, como la gestión de **sesiones** y autenticación o la conexión con bases de datos.",
          "El ejemplo del módulo es **Apache Tomcat**, que ejecuta aplicaciones Java: **servlets** (clases Java que responden a peticiones) y páginas **JSP** (HTML con trozos de Java). Otros servidores de aplicaciones Java son WildFly y Payara. En otros lenguajes el papel lo hace otra pieza: PHP-FPM para PHP, o el propio proceso de Node.js."
        ] },
        { t: "tabla", cab: ["", "Servidor web", "Servidor de aplicaciones"], filas: [
          ["**Tarea principal**", "Entregar contenido estático y gestionar conexiones HTTP.", "Ejecutar la lógica de la aplicación."],
          ["**Servicios**", "Hosts virtuales, HTTPS, compresión, redirecciones, control de acceso.", "Sesiones, autenticación, acceso a bases de datos."],
          ["**Ejemplos**", "Nginx, Apache HTTP Server.", "Tomcat, WildFly, Payara."]
        ] },
        { t: "test", p: "Náutica Bahía tiene una aplicación de reservas hecha en Java con servlets. ¿Qué necesita para ejecutarla?", o: ["Solo Apache HTTP Server, que es de Apache como Tomcat.", "Un servidor de aplicaciones Java como Tomcat (y, opcionalmente, un servidor web delante).", "Solo Nginx.", "Únicamente una base de datos."], c: 1, e: "Los servlets son código Java que hay que **ejecutar**: eso lo hace un servidor de aplicaciones. Un servidor web solo puede entregar archivos o reenviar la petición a quien sí sepa ejecutarla.", fb: ["Esta es justo la confusión clásica: Apache HTTP Server no ejecuta Java.", "", "Nginx no ejecuta Java: como mucho, reenvía la petición a quien sí lo hace.", "La base de datos guarda datos, pero no ejecuta la aplicación."] },

        { t: "h", txt: "Versiones de Tomcat: javax y jakarta" },
        { t: "md", md: "La versión de Tomcat decide qué aplicaciones puede ejecutar. Cuando Oracle cedió Java EE a la Fundación Eclipse, pasó a llamarse **Jakarta EE** y, por motivos de marca, los paquetes cambiaron de nombre: de `javax.*` a `jakarta.*`. Una aplicación escrita con `javax.servlet` **no funciona** en Tomcat 10 o posterior sin migrarla." },
        { t: "tabla", cab: ["Tomcat", "Especificación", "Paquetes", "Java mínimo"], filas: [
          ["9.x", "Servlet 4.0 / Java EE 8", "`javax.*`", "8"],
          ["**10.1.x**", "Servlet 6.0 / Jakarta EE 10", "`jakarta.*`", "11"],
          ["11.x", "Servlet 6.1 / Jakarta EE 11", "`jakarta.*`", "17"]
        ] },
        { t: "md", md: "En este módulo usamos **Tomcat 10.1**, compatible con Spring Boot 3." },
        { t: "test", p: "Despliegas en Tomcat 10.1 una aplicación antigua cuyos servlets importan `javax.servlet.http.HttpServlet`. En los registros aparecen errores de clases no encontradas. ¿Qué ocurre?", o: ["Falta memoria en el servidor.", "Tomcat 10.1 usa los paquetes jakarta.*; la aplicación usa javax.*. Hay que usar Tomcat 9 o migrar la aplicación a jakarta.", "El puerto 8080 está ocupado.", "El WAR está mal nombrado."], c: 1 },
        { t: "h", txt: "Las carpetas de Tomcat" },
        { t: "tabla", cab: ["Carpeta", "Contenido"], filas: [
          ["`bin/`", "Scripts de arranque y parada (`startup.bat` / `.sh`, `shutdown`, `catalina`)."],
          ["`conf/`", "Configuración: `server.xml` (puertos y estructura), `web.xml`, `tomcat-users.xml` (usuarios del Manager)."],
          ["`lib/`", "Librerías compartidas por todas las aplicaciones."],
          ["`logs/`", "Registros del servidor y de acceso."],
          ["`webapps/`", "**Aquí se despliegan las aplicaciones** (los WAR)."],
          ["`work/`", "Trabajo interno: las páginas JSP compiladas a servlets."]
        ] },
        { t: "relacionar", p: "¿En qué carpeta de Tomcat buscarías cada cosa?", pares: [
          ["Cambiar el puerto 8080 por otro", "conf/ (server.xml)"],
          ["Copiar el WAR para desplegar la aplicación", "webapps/"],
          ["Averiguar por qué la aplicación no arranca", "logs/"],
          ["Dar de alta un usuario para el Manager", "conf/ (tomcat-users.xml)"],
          ["El script para arrancar Tomcat a mano", "bin/"]
        ] },

        { t: "h", txt: "Configuración mínima: las mismas cinco preguntas" },
        { t: "md", md: "Cada servidor se configura con su propia sintaxis, pero la configuración mínima de un sitio responde siempre a las mismas preguntas: **en qué puerto escucha, de qué carpeta sirve los archivos, qué archivo entrega por defecto, qué hace con un 404 y dónde guarda los registros**. Si te aprendes las preguntas, encontrarás las respuestas en cualquier servidor." },
        { t: "code", titulo: "Nginx · /etc/nginx/conf.d/default.conf", code: `server {
    listen 80;                       # puerto
    root /usr/share/nginx/html;      # carpeta de los archivos
    index index.html;                # archivo por defecto
    server_tokens off;               # no revelar la versión
    error_page 404 /404.html;        # página de error propia
}` },
        { t: "code", titulo: "Apache · fragmento de httpd.conf", code: `Listen 80
ServerName localhost
DocumentRoot "/usr/local/apache2/htdocs"
DirectoryIndex index.html
ServerTokens Prod
ErrorDocument 404 /404.html
<Directory "/usr/local/apache2/htdocs">
    Options -Indexes                 # no listar el contenido de las carpetas
</Directory>` },
        { t: "code", titulo: "Tomcat · conf/server.xml (el puerto)", code: `<Connector port="8080" protocol="HTTP/1.1"
           connectionTimeout="20000"
           redirectPort="8443" />` },
        { t: "tabla", cab: ["Pregunta", "Nginx", "Apache"], filas: [
          ["¿Puerto?", "`listen 80;`", "`Listen 80`"],
          ["¿Carpeta?", "`root …;`", "`DocumentRoot …`"],
          ["¿Archivo por defecto?", "`index index.html;`", "`DirectoryIndex index.html`"],
          ["¿Qué hace con un 404?", "`error_page 404 /404.html;`", "`ErrorDocument 404 /404.html`"],
          ["¿Ocultar la versión?", "`server_tokens off;`", "`ServerTokens Prod`"]
        ] },
        { t: "completar", p: "Completa la configuración de Nginx para que escuche en el puerto 80, sirva `/usr/share/nginx/html` y use su propia página 404:", texto: "server {\n    ___ 80;\n    ___ /usr/share/nginx/html;\n    index index.html;\n    ___ 404 /404.html;\n}", r: [["listen"], ["root"], ["error_page"]], e: "En Nginx: `listen` (puerto), `root` (carpeta) y `error_page` (página de error)." },
        { t: "practica", titulo: "Los tres servidores en contenedores", objetivo: "Arrancar Nginx, Apache y Tomcat, ver cómo responde cada uno y explorar las carpetas de Tomcat. Es la alternativa con Docker a instalarlos a mano, y no necesita permisos de administrador.",
          antes: "Docker Desktop arrancado y Git Bash abierto. Usamos los puertos **8090** (Nginx), **8091** (Apache) y **8092** (Tomcat). La primera vez tardará un poco en descargar las imágenes.",
          pasos: [
            { md: "Evita que Git Bash estropee las rutas que empiezan por `/` (vale para esta terminal):", cmd: "$ export MSYS_NO_PATHCONV=1" },
            { md: "Arranca los tres servidores:", cmd: "$ docker run -d --name nginx-ut3  -p 8090:80   nginx:alpine\n$ docker run -d --name apache-ut3 -p 8091:80   httpd:2.4\n$ docker run -d --name tomcat-ut3 -p 8092:8080 tomcat:10.1-jdk21" },
            { md: "Compara las cabeceras. Fíjate en la línea de estado y en la cabecera `Server` de cada uno:", cmd: "$ curl -I http://localhost:8090\n$ curl -I http://localhost:8091\n$ curl -I http://localhost:8092" },
            { md: "Tomcat ha respondido **404**. No está roto: en la imagen oficial la carpeta `webapps` viene **vacía** (por seguridad, las aplicaciones de ejemplo están en `webapps.dist`). Compruébalo:", cmd: "$ docker exec tomcat-ut3 ls webapps webapps.dist" },
            { md: "Copia las aplicaciones de ejemplo a `webapps`, espera unos segundos y vuelve a pedir la raíz. Ábrela también en el navegador.", cmd: "$ docker exec tomcat-ut3 sh -c \"cp -r webapps.dist/* webapps/\"\n$ curl -I http://localhost:8092" },
            { md: "Mira cómo ha desplegado Tomcat esas aplicaciones en su registro (busca las líneas *Deployment of web application directory*):", cmd: "$ docker logs tomcat-ut3 2>&1 | grep -i deploy" },
            { md: "Explora las carpetas de Tomcat y localiza el `Connector` del puerto 8080 en `server.xml`:", cmd: "$ docker exec tomcat-ut3 ls\n$ docker exec tomcat-ut3 grep -n \"Connector port\" conf/server.xml" },
            { md: "Pide una JSP de ejemplo y mira después la carpeta `work`: ahí está la JSP traducida a servlet.", cmd: "$ curl -s http://localhost:8092/examples/jsp/jsp2/el/basic-arithmetic.jsp | head -5\n$ docker exec tomcat-ut3 find work -name \"*.java\" | head -3" },
            { md: "Limpia al terminar:", cmd: "$ docker rm -f nginx-ut3 apache-ut3 tomcat-ut3" }
          ],
          esperado: "Nginx responde `200` con `Server: nginx/1.x.x`; Apache, `200` con `Server: Apache/2.4.x (Unix)`; Tomcat, `404` y **sin** cabecera `Server` (Tomcat no la envía por defecto). Después de copiar `webapps.dist`, Tomcat responde `200` y en el navegador ves su página de bienvenida.",
          comprobar: ["He visto la cabecera Server de Nginx y de Apache, y que Tomcat no la envía", "Sé explicar por qué Tomcat devolvía 404 al principio", "He encontrado en el registro las líneas de despliegue de las aplicaciones", "He localizado bin, conf, lib, logs, webapps y work", "He encontrado la JSP compilada a .java dentro de work"],
          problemas: [["`port is already allocated`", "Otro contenedor o programa usa ese puerto. Mira `docker ps` y cambia el número de la izquierda del `-p`."], ["Tomcat sigue dando 404 tras copiar `webapps.dist`", "Dale 5-10 segundos para desplegar y repite. Mira `docker logs tomcat-ut3`."], ["`grep` o `find` dicen que no existe el archivo", "¿Has escrito el `export MSYS_NO_PATHCONV=1` en esta misma terminal?"]]
        },
        { t: "abierta", p: "Explica la diferencia entre un servidor web y un servidor de aplicaciones, con un ejemplo de cada uno y qué parte de la tienda de Náutica Bahía atendería cada uno.", modelo: "Un **servidor web** (Nginx, Apache HTTP Server) recibe peticiones HTTP y entrega contenido **estático** (HTML, CSS, imágenes); también gestiona dominios, HTTPS, redirecciones y puede hacer de proxy inverso. Un **servidor de aplicaciones** (Tomcat) **ejecuta la lógica** de la aplicación: procesa código (servlets, JSP), accede a la base de datos y gestiona sesiones, generando respuestas dinámicas. En Náutica Bahía, Nginx entregaría la portada, las fotos y el CSS, y reenviaría a Tomcat las peticiones de la aplicación de reservas, que Tomcat ejecutaría consultando la base de datos.", claves: ["Servidor web: entrega contenido estático y gestiona conexiones HTTP", "Ejemplo correcto de servidor web (Nginx o Apache HTTP Server)", "Servidor de aplicaciones: ejecuta la lógica (código, base de datos, sesiones)", "Ejemplo correcto de servidor de aplicaciones (Tomcat)", "No confunde Apache HTTP Server con Tomcat", "Asigna lo estático al servidor web y las reservas al de aplicaciones"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué es Apache Tomcat?", o: ["Un servidor web, igual que Apache HTTP Server.", "Un servidor de aplicaciones Java.", "Un gestor de bases de datos.", "Un proxy inverso."], c: 1 },
          { p: "¿En qué carpeta de Tomcat se despliegan las aplicaciones?", o: ["bin", "conf", "webapps", "logs"], c: 2 },
          { p: "¿Qué tienen en común Nginx y Apache HTTP Server?", o: ["Los dos ejecutan aplicaciones Java.", "Los dos son servidores web.", "Los dos son bases de datos.", "Nada."], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Hay dos papeles distintos:",
            "- El **servidor web** (Nginx, Apache HTTP Server) recibe las peticiones y entrega archivos **estáticos**. Lo dinámico lo pasa a otro.\n- El **servidor de aplicaciones** (Tomcat) **ejecuta el código** de la aplicación: servlets, JSP, acceso a la base de datos, sesiones.",
            "Restaurante: el camarero (servidor web) trae lo que ya está hecho y pasa comandas; la cocina (servidor de aplicaciones) cocina cada plato."
          ], otra: "Otra forma: una biblioteca. El bibliotecario (servidor web) te da los libros que ya están en la estantería. Si pides un informe personalizado con datos de varios libros, se lo encarga a un investigador (servidor de aplicaciones), que lo elabora en el momento.", tema: "la diferencia entre servidor web y servidor de aplicaciones" },
          { t: "test", p: "¿Cuál de estos es un servidor de aplicaciones?", o: ["Nginx", "Apache HTTP Server", "Apache Tomcat", "Docker"], c: 2, fb: ["Nginx es un servidor web (y proxy inverso).", "Es servidor web. ¡Cuidado con el nombre!", "", "Docker ejecuta contenedores; dentro puede haber cualquiera de ellos."] },
          { t: "explica", md: [
            "**Apache vs Nginx**, los dos servidores web más usados:",
            "- **Apache**: muy flexible, con módulos que se activan, y archivos `.htaccess` para configurar por carpeta. Típico del alojamiento compartido.\n- **Nginx**: orientado a eventos, consume poco y aguanta muchísimas conexiones. Típico para servir estáticos y como proxy inverso delante de aplicaciones.",
            "Y la trampa del examen: **Apache HTTP Server ≠ Apache Tomcat**. Mismo «apellido» (la fundación), distinta función."
          ], tema: "las diferencias entre Apache HTTP Server y Nginx" },
          { t: "explica", md: [
            "Sobre Tomcat, tres cosas que tienes que saber:",
            "1. **Versiones**: Tomcat 9 usa los paquetes `javax.*`; Tomcat 10.1 y 11 usan `jakarta.*`. Una aplicación `javax` no funciona en Tomcat 10. Nosotros usamos **10.1**.\n2. **Carpetas**: `bin` (arrancar y parar), `conf` (configuración: `server.xml` con los puertos, `tomcat-users.xml`), `lib`, `logs` (registros), `webapps` (aquí van las aplicaciones), `work` (JSP compiladas).\n3. Su **puerto por defecto es el 8080**, definido en el `Connector` de `server.xml`."
          ], tema: "las versiones de Tomcat (javax y jakarta) y su estructura de carpetas" },
          { t: "test", p: "Quieres que Tomcat escuche en el puerto 8095 en lugar del 8080. ¿Qué archivo modificas?", o: ["conf/tomcat-users.xml", "conf/server.xml", "webapps/web.xml", "bin/startup.bat"], c: 1, e: "El puerto se define en el elemento `Connector` de `conf/server.xml`." },
          { t: "explica", md: [
            "Para configurar cualquier servidor, hazte **cinco preguntas**: ¿en qué **puerto** escucha?, ¿de qué **carpeta** sirve?, ¿qué **archivo por defecto** entrega?, ¿qué hace con un **404**?, ¿dónde deja los **registros**?",
            "En Nginx: `listen`, `root`, `index`, `error_page`. En Apache: `Listen`, `DocumentRoot`, `DirectoryIndex`, `ErrorDocument`. Y en los dos, ocultar la versión: `server_tokens off` y `ServerTokens Prod`."
          ], tema: "la configuración mínima de un sitio en Nginx y en Apache" },
          { t: "test", p: "¿Qué directiva de Nginx indica la carpeta desde la que se sirven los archivos?", o: ["listen", "root", "index", "DocumentRoot"], c: 1, fb: ["`listen` es el puerto.", "", "`index` es el archivo por defecto.", "Esa es la directiva equivalente de Apache, no de Nginx."] },
          { t: "practica", md: "Ahora, a tu portátil. Esta práctica arranca los tres servidores con Docker para que veas las diferencias con tus propios ojos. Si no puedes hacerla ahora, márcala para luego.", titulo: "Los tres servidores, versión rápida", objetivo: "Comparar cómo responden Nginx, Apache y Tomcat.",
            pasos: [
              { md: "Arráncalos:", cmd: "$ export MSYS_NO_PATHCONV=1\n$ docker run -d --name nginx-ut3  -p 8090:80   nginx:alpine\n$ docker run -d --name apache-ut3 -p 8091:80   httpd:2.4\n$ docker run -d --name tomcat-ut3 -p 8092:8080 tomcat:10.1-jdk21" },
              { md: "Compara las cabeceras (¿quién envía `Server`? ¿por qué Tomcat da 404?):", cmd: "$ curl -I http://localhost:8090\n$ curl -I http://localhost:8091\n$ curl -I http://localhost:8092" },
              { md: "Limpia:", cmd: "$ docker rm -f nginx-ut3 apache-ut3 tomcat-ut3" }
            ],
            esperado: "Nginx y Apache responden 200 y se identifican en `Server`. Tomcat responde 404 porque su carpeta `webapps` está vacía en la imagen oficial."
          }
        ],
        reto: {
          titulo: "Configura sin mirar",
          md: [
            "Sin mirar los apuntes, escribe en un archivo la configuración mínima de Nginx para un sitio que:",
            "- escuche en el puerto 80,\n- sirva los archivos de `/var/www/nautica`,\n- entregue `inicio.html` por defecto,\n- use su propia página `/no-encontrado.html` para los 404,\n- y no revele la versión de Nginx.",
            "Después compárala con la de los apuntes. Extra: escríbela también para Apache."
          ],
          criterios: ["Usas listen, root, index, error_page y server_tokens", "Las rutas y nombres son los del enunciado", "(Extra) Usas Listen, DocumentRoot, DirectoryIndex, ErrorDocument y ServerTokens en Apache"],
          pista: "Repasa las cinco preguntas: puerto, carpeta, archivo por defecto, 404 y versión.",
          solucion: "Nginx:\n\n`server { listen 80; root /var/www/nautica; index inicio.html; error_page 404 /no-encontrado.html; server_tokens off; }`\n\nApache: `Listen 80`, `DocumentRoot \"/var/www/nautica\"`, `DirectoryIndex inicio.html`, `ErrorDocument 404 /no-encontrado.html`, `ServerTokens Prod`."
        },
        cierre: "el servidor web entrega estáticos y reenvía lo dinámico; el servidor de aplicaciones ejecuta el código; Apache HTTP Server no es Tomcat; Tomcat 10.1 usa jakarta; y toda configuración responde a puerto, carpeta, archivo por defecto, 404 y registros."
      }
    },

    /* =====================================================================
       6. PROXY INVERSO Y REGISTROS
       ===================================================================== */
    {
      id: "proxy",
      titulo: "Proxy inverso y registros",
      objetivos: [
        "Explicar qué es un proxy inverso y por qué se pone un servidor web delante de la aplicación.",
        "Leer y escribir un bloque `location` con `proxy_pass` en Nginx y su equivalente en Apache.",
        "Explicar para qué sirven `proxy_set_header Host` y `ProxyPreserveHost`.",
        "Diagnosticar un 502 Bad Gateway.",
        "Interpretar una línea del registro de accesos (Common Log Format)."
      ],
      claves: ["Proxy inverso: único punto de entrada, sirve estáticos, HTTPS, esconde la aplicación", "location + proxy_pass en Nginx; ProxyPass y ProxyPassReverse en Apache (mod_proxy, mod_proxy_http)", "proxy_set_header Host / X-Forwarded-For; ProxyPreserveHost On", "502 Bad Gateway: el proxy funciona pero la aplicación no responde", "Connection refused: no hay ningún servidor escuchando", "Registro de accesos y de errores; Common Log Format"],
      bloques: [
        { t: "md", md: [
          "Ya tienes un servidor web y un servidor de aplicaciones. ¿Cómo se combinan? Podrías publicar Tomcat directamente en internet en el puerto 8080, pero tendrías varios problemas: la aplicación queda **expuesta** a cualquiera, Tomcat tendría que servir también las imágenes (no es lo suyo), y si mañana añades otra aplicación necesitarías otro puerto.",
          "La solución profesional es poner el servidor web **delante**, como **proxy inverso**: recibe todas las peticiones, sirve él mismo lo estático y **reenvía lo dinámico** al servidor de aplicaciones. Es como la recepción de un hotel: los clientes siempre hablan con recepción, y recepción les resuelve lo que puede o llama al departamento que corresponda. Nadie entra directamente a la cocina."
        ] },
        { t: "flujo", nodos: [{ b: "Cliente", s: "navegador" }, { b: "Nginx :8090", s: "proxy inverso", hl: true }, { b: "Tomcat :8080", s: "red interna" }], flechas: ["HTTP", "proxy_pass"], pie: "El cliente solo ve a Nginx. Tomcat no está publicado: solo Nginx puede hablar con él." },
        { t: "md", md: "Ventajas: **un único punto de entrada**; la aplicación **no queda expuesta**; lo estático lo sirve quien mejor lo hace; el **HTTPS** se configura en un solo sitio; y se pueden añadir más aplicaciones o balancear entre varias copias sin que el cliente lo note." },
        { t: "h", txt: "El proxy inverso en Nginx" },
        { t: "md", md: "Con Nginx basta un bloque `location` dentro del `server`:" },
        { t: "code", titulo: "default.conf", code: `server {
    listen 80;
    root /usr/share/nginx/html;          # lo estático lo sirve Nginx

    location /app/ {                     # lo que empiece por /app/ ...
        proxy_pass http://tomcat:8080/nautica/;          # ... se reenvía a Tomcat
        proxy_set_header Host $host;                     # el dominio que pidió el cliente
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;   # su IP real
    }
}` },
        { t: "tabla", cab: ["Línea", "Qué hace"], filas: [
          ["`location /app/ { … }`", "Las reglas de dentro se aplican a las peticiones cuya ruta empieza por `/app/`."],
          ["`proxy_pass http://tomcat:8080/nautica/;`", "Reenvía la petición a Tomcat. `tomcat` es el **nombre del servicio** en Docker Compose (en la UT2 viste que los contenedores se encuentran por nombre). Con la barra final, `/app/hora.jsp` se convierte en `/nautica/hora.jsp`."],
          ["`proxy_set_header Host $host;`", "Le dice a Tomcat qué dominio pidió el cliente. Sin ella, Tomcat creería que le han pedido `tomcat:8080`, y los enlaces o redirecciones que genere apuntarían a una dirección interna."],
          ["`proxy_set_header X-Forwarded-For …;`", "Le pasa la **IP real del cliente**. Sin ella, Tomcat vería siempre la IP de Nginx."]
        ] },
        { t: "h", txt: "El proxy inverso en Apache" },
        { t: "md", md: "En Apache se activan los módulos `mod_proxy` y `mod_proxy_http` y se usan las directivas `ProxyPass` y `ProxyPassReverse`. Es lo que haces en la **Práctica 3** (Apache delante de Tomcat):" },
        { t: "code", titulo: "VirtualHost de Apache", code: `<VirtualHost *:80>
    ServerName nauticabahia.local
    ProxyPreserveHost On                                  # equivale a proxy_set_header Host
    ProxyPass        /app/ http://localhost:8080/nautica/
    ProxyPassReverse /app/ http://localhost:8080/nautica/   # corrige las redirecciones de vuelta
</VirtualHost>` },
        { t: "md", md: "`ProxyPassReverse` arregla las respuestas de vuelta: si Tomcat responde con una redirección a `http://localhost:8080/nautica/login`, Apache la reescribe a `/app/login` para que el cliente no reciba una dirección interna." },
        { t: "h", txt: "Pruébalo: qué pasa en cada caso" },
        { t: "md", md: "Este simulador reproduce exactamente el montaje anterior. Haz al menos estas pruebas: una página estática, `hora.jsp`, `hora.jsp` con Tomcat apagado, `WEB-INF/web.xml`, cualquier ruta con Nginx apagado y `hora.jsp` desactivando `proxy_set_header Host`." },
        { t: "sim-http" },
        { t: "test", p: "Con Tomcat apagado, ¿qué ocurre al pedir `/index.html` (una página estática)?", o: ["502 Bad Gateway, porque Tomcat está apagado.", "200 OK: la página estática la sirve Nginx y Tomcat no interviene.", "Connection refused.", "404 Not Found."], c: 1, e: "Solo lo que empieza por `/app/` pasa por Tomcat. Por eso, en una caída de la aplicación, la portada estática puede seguir funcionando." },
        { t: "relacionar", p: "Une cada síntoma con su causa más probable:", pares: [
          ["`curl: (7) Failed to connect … Connection refused`", "No hay ningún servidor escuchando en ese puerto"],
          ["`502 Bad Gateway` con `Server: nginx`", "Nginx funciona, pero la aplicación de detrás no responde"],
          ["`404 Not Found`", "El servidor funciona, pero ese recurso no existe"],
          ["`500 Internal Server Error` generado por la aplicación", "La aplicación ha fallado al procesar la petición"]
        ], e: "Esta tabla mental es tu primera herramienta de diagnóstico: el síntoma te dice en qué pieza buscar." },

        { t: "h", txt: "Los registros: la primera herramienta de diagnóstico" },
        { t: "md", md: [
          "Los servidores guardan dos registros: el de **accesos** (una línea por petición) y el de **errores**. Apache usa por defecto el **Common Log Format** (CLF), un formato estándar que entienden muchas herramientas de análisis:"
        ] },
        { t: "code", titulo: "access.log", code: `192.168.1.40 - - [05/Nov/2026:10:15:02 +0100] "GET /index.html HTTP/1.1" 200 1204` },
        { t: "tabla", cab: ["Parte", "Significado"], filas: [
          ["`192.168.1.40`", "IP del cliente."],
          ["`- -`", "Identidad y usuario (vacíos si no hay autenticación)."],
          ["`[05/Nov/2026:10:15:02 +0100]`", "Fecha y hora de la petición."],
          ["`\"GET /index.html HTTP/1.1\"`", "La línea de petición: método, ruta y versión."],
          ["`200`", "Código de estado de la respuesta."],
          ["`1204`", "Bytes enviados."]
        ] },
        { t: "md", md: "Nginx usa por defecto el formato *combined*, que es el CLF más dos campos: la página de procedencia (*referer*) y el `User-Agent`. Con los registros averiguas cuántas visitas hay, **qué páginas fallan** (muchos 404), si alguien prueba **rutas sospechosas** (`/wp-admin`, `/.env`…) y, en el de errores, **por qué** ha fallado algo: el famoso `connect() failed (111: Connection refused) while connecting to upstream` de un 502." },
        { t: "test", p: "En el registro de accesos aparecen cientos de líneas como `\"GET /.env HTTP/1.1\" 404` y `\"GET /wp-login.php HTTP/1.1\" 404` desde la misma IP, en pocos minutos. Tu web no usa WordPress. ¿Qué está pasando?", o: ["Los clientes no encuentran la tienda.", "Un bot está probando rutas típicas buscando archivos con contraseñas o paneles vulnerables.", "Tomcat está caído.", "Es normal: el navegador pide esos archivos siempre."], c: 1, e: "Es un escaneo automático. Por eso nunca deben llegar al servidor archivos como `.env`, y por eso conviene revisar los registros." },
        { t: "practica", titulo: "Laboratorio: Nginx delante de Tomcat con Docker Compose", objetivo: "Montar en tu portátil el mismo escenario del simulador, provocar un 502 a propósito, encontrarlo en los registros y arreglarlo.",
          antes: "Docker Desktop arrancado. Crea una carpeta para el laboratorio (por ejemplo `~/Documents/ut3-proxy`) y trabaja dentro con Git Bash. Si te falla algo, el prompt de diagnóstico de abajo te ayuda a encontrarlo sin darte la solución hecha.",
          pasos: [
            { md: "Prepara la carpeta y la estructura:", cmd: "$ export MSYS_NO_PATHCONV=1\n$ mkdir -p ~/Documents/ut3-proxy && cd ~/Documents/ut3-proxy\n$ mkdir -p html nautica/WEB-INF" },
            { md: "La web estática (la sirve Nginx): una portada y una página 404.", cmd: "$ echo '<h1>Náutica Bahía</h1><p><a href=\"/app/hora.jsp\">Ver la hora del servidor</a></p>' > html/index.html\n$ echo '<h1>Aquí no hay nada</h1><p><a href=\"/\">Volver</a></p>' > html/404.html" },
            { md: "La aplicación Java (la ejecuta Tomcat): una JSP y su descriptor. Copia el bloque entero:", cmd: "$ cat > nautica/hora.jsp <<'EOF'\n<%@ page contentType=\"text/html; charset=UTF-8\" %>\n<h1>Náutica Bahía</h1>\n<p>Hora del servidor: <%= new java.util.Date() %></p>\n<p>Host recibido por Tomcat: <%= request.getHeader(\"Host\") %></p>\n<p>IP que ve Tomcat: <%= request.getRemoteAddr() %></p>\nEOF\n$ cat > nautica/WEB-INF/web.xml <<'EOF'\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<web-app xmlns=\"https://jakarta.ee/xml/ns/jakartaee\" version=\"6.0\">\n  <welcome-file-list><welcome-file>hora.jsp</welcome-file></welcome-file-list>\n</web-app>\nEOF" },
            { md: "La configuración de Nginx como proxy inverso:", cmd: "$ cat > default.conf <<'EOF'\nserver {\n    listen 80;\n    server_tokens off;\n    root /usr/share/nginx/html;\n    index index.html;\n    error_page 404 /404.html;\n\n    location /app/ {\n        proxy_pass http://tomcat:8080/nautica/;\n        proxy_set_header Host $host;\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n    }\n}\nEOF" },
            { md: "El `docker-compose.yml`. Tomcat también se publica en el 8092 **solo para poder comparar**; en producción no se publicaría.", cmd: "$ cat > docker-compose.yml <<'EOF'\nservices:\n  tomcat:\n    image: tomcat:10.1-jdk21\n    ports:\n      - \"8092:8080\"\n    volumes:\n      - ./nautica:/usr/local/tomcat/webapps/nautica\n  nginx:\n    image: nginx:alpine\n    ports:\n      - \"8090:80\"\n    volumes:\n      - ./html:/usr/share/nginx/html:ro\n      - ./default.conf:/etc/nginx/conf.d/default.conf:ro\n    depends_on:\n      - tomcat\nEOF" },
            { md: "Arranca, espera unos 15 segundos a que Tomcat despliegue la aplicación y comprueba que los dos servicios están en marcha:", cmd: "$ docker compose up -d\n$ docker compose ps" },
            { md: "Prueba lo estático, lo dinámico, la página 404 y la carpeta privada:", cmd: "$ curl -i http://localhost:8090/\n$ curl -i http://localhost:8090/app/hora.jsp\n$ curl -s -o /dev/null -w \"%{http_code}\\n\" http://localhost:8090/no-existe\n$ curl -s -o /dev/null -w \"%{http_code}\\n\" http://localhost:8090/app/WEB-INF/web.xml" },
            { md: "Abre `http://localhost:8090/app/hora.jsp` y `http://localhost:8092/nautica/hora.jsp` en el navegador. Compara el **Host** y la **IP** que ve Tomcat en cada caso. ¿Por qué cambian?" },
            { md: "Ahora, el incidente: **para Tomcat** y vuelve a pedir la página dinámica y la estática.", cmd: "$ docker compose stop tomcat\n$ curl -i http://localhost:8090/app/hora.jsp\n$ curl -I http://localhost:8090/" },
            { md: "Investiga como un técnico: busca la causa en los registros de Nginx.", cmd: "$ docker compose logs nginx | tail -n 8" },
            { md: "Arréglalo. Si tras arrancar Tomcat sigue el 502, reinicia Nginx (puede haberse quedado con la dirección interna antigua de Tomcat).", cmd: "$ docker compose start tomcat\n$ curl -i http://localhost:8090/app/hora.jsp\n$ docker compose restart nginx" },
            { md: "Cuando termines (o al día siguiente) apaga el laboratorio. Lo reutilizarás en la sección del WAR.", cmd: "$ docker compose down" }
          ],
          esperado: "`/` devuelve 200 (Nginx); `/app/hora.jsp`, 200 con la hora y `Host recibido por Tomcat: localhost`; `/no-existe`, 404; `/app/WEB-INF/web.xml`, 404. Con Tomcat parado: `/app/hora.jsp` da **502 Bad Gateway** y la portada sigue dando 200. En los registros de Nginx verás una línea `connect() failed (…) while connecting to upstream` (según el caso, *Connection refused* o *Host is unreachable*: el contenedor de Tomcat ya no está).",
          comprobar: ["La portada la sirve Nginx y hora.jsp la ejecuta Tomcat", "Sé explicar por qué Host e IP cambian entre el puerto 8090 y el 8092", "He provocado un 502 y la portada seguía funcionando", "He encontrado la línea del error en los registros de Nginx", "He recuperado el servicio"],
          problemas: [["Nginx no arranca y en sus registros pone `host not found in upstream \"tomcat\"`", "Nginx busca el nombre `tomcat` al arrancar. Comprueba que el servicio se llama `tomcat` en el compose y que está levantado; después `docker compose restart nginx`."], ["`/app/hora.jsp` da 404 con la página de error de Tomcat", "Tomcat no ha desplegado la aplicación. Mira `docker compose logs tomcat` y comprueba que existe `nautica/hora.jsp` y que no te has dejado la barra final en `proxy_pass`."], ["Las tildes salen mal", "Asegúrate de que la JSP tiene la línea `contentType=\"text/html; charset=UTF-8\"`."], ["`error mounting … not a directory` en `default.conf`", "El archivo `default.conf` no existía cuando arrancaste y Docker creó una carpeta con ese nombre. Haz `docker compose down`, borra esa carpeta, crea el archivo y vuelve a arrancar."]]
        },
        { t: "abierta", p: "Un compañero te escribe: «Me sale 502 Bad Gateway, Nginx está roto». ¿Qué le respondes y qué comprobaciones le propones, en orden?", modelo: "Que Nginx **no está roto**: si responde con un 502, Nginx está funcionando (si estuviera parado no habría ninguna respuesta HTTP, sino «connection refused»). El 502 significa que Nginx **no obtiene respuesta del servidor que tiene detrás** (Tomcat). Comprobaciones: 1) `docker compose ps` para ver si el contenedor de Tomcat está en marcha; 2) `docker compose logs nginx` para leer el error (por ejemplo, `Connection refused while connecting to upstream`); 3) `docker compose logs tomcat` para ver si Tomcat ha arrancado bien o ha fallado; 4) revisar que en `proxy_pass` el nombre y el puerto (`tomcat:8080`) son correctos. Al arrancar Tomcat, si sigue el 502, reiniciar Nginx.", claves: ["Dice que Nginx funciona (si no, no habría respuesta HTTP)", "Explica que el 502 indica que la aplicación de detrás no responde", "Propone comprobar si Tomcat está en marcha (docker compose ps)", "Propone mirar los registros de Nginx y de Tomcat", "Propone revisar proxy_pass (nombre y puerto)"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué hace un proxy inverso?", o: ["Oculta la IP del usuario cuando navega.", "Recibe las peticiones en nombre de los servidores internos y se las reenvía.", "Guarda copias de seguridad.", "Traduce nombres de dominio a IP."], c: 1, e: "Ojo: el proxy «normal» (directo) actúa en nombre de los **clientes**; el proxy **inverso** actúa en nombre de los **servidores**." },
          { p: "¿Qué directiva de Nginx reenvía las peticiones a otro servidor?", o: ["root", "proxy_pass", "error_page", "listen"], c: 1 },
          { p: "En una línea del registro de accesos, ¿qué indica el número que va justo después de la petición entre comillas?", o: ["El puerto", "El código de estado", "Los bytes enviados", "El número de la petición"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Un **proxy inverso** es un servidor que se pone **delante** de los demás y recibe todas las peticiones en su nombre. Sirve él mismo lo estático y **reenvía lo dinámico** al servidor de aplicaciones.",
            "Ventajas: un único punto de entrada, la aplicación no queda expuesta, el HTTPS se configura en un solo sitio y puedes poner varias aplicaciones detrás.",
            "Es la recepción de un hotel: los clientes solo hablan con recepción, nunca entran en la cocina."
          ], otra: "Piensa en la centralita de una empresa. Llamas a un único número; la centralita te contesta lo sencillo y te pasa con el departamento que toca. Tú nunca sabes la extensión interna de cada persona.", tema: "qué es un proxy inverso y qué ventajas tiene" },
          { t: "explica", md: "En Nginx, el proxy inverso es un bloque `location`. Fíjate en cada línea:", bloques: [{ t: "code", titulo: "default.conf", code: "location /app/ {\n    proxy_pass http://tomcat:8080/nautica/;\n    proxy_set_header Host $host;\n    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n}" }, { t: "md", md: "- `location /app/`: se aplica a las rutas que empiezan por `/app/`.\n- `proxy_pass`: a dónde se reenvía. `tomcat` es el nombre del servicio en Compose.\n- `Host $host`: Tomcat sabrá qué dominio pidió el cliente.\n- `X-Forwarded-For`: Tomcat sabrá la IP real del cliente.\n\nEn Apache: `ProxyPass` y `ProxyPassReverse`, con `ProxyPreserveHost On` para el Host." }], tema: "el bloque location con proxy_pass de Nginx y ProxyPass en Apache" },
          { t: "test", p: "Con la configuración anterior, el cliente pide `http://localhost:8090/app/hora.jsp`. ¿Qué ruta pide Nginx a Tomcat?", o: ["/app/hora.jsp", "/nautica/hora.jsp", "/hora.jsp", "/tomcat/hora.jsp"], c: 1, e: "Como `proxy_pass` termina en `/nautica/`, la parte `/app/` se sustituye por `/nautica/`." },
          { t: "test", p: "Quitas la línea `proxy_set_header Host $host;`. ¿Qué cambia para Tomcat?", o: ["Nada.", "Tomcat cree que le han pedido `tomcat:8080`, y los enlaces o redirecciones absolutas que genere apuntarán a una dirección interna.", "Tomcat deja de responder.", "Tomcat no sabrá la IP del cliente."], c: 1, fb: ["Sí cambia: lo puedes ver en el simulador desactivando esa opción.", "", "Tomcat sigue respondiendo; el problema es qué dominio cree que le han pedido.", "Eso es lo que hace `X-Forwarded-For`, no `Host`."] },
          { t: "explica", md: [
            "Ahora, el error estrella: **502 Bad Gateway**. Significa: «yo (el proxy) funciono, pero el servidor que tengo detrás no me contesta».",
            "Compáralo con los demás síntomas:",
            "- **Connection refused** (sin código): nadie escucha en ese puerto; el proxy ni siquiera está.\n- **502**: el proxy está, la aplicación no.\n- **404**: todo funciona, pero ese recurso no existe.\n- **500**: la aplicación ha fallado al procesar la petición.",
            "Pruébalo en el simulador: apaga Tomcat y pide `hora.jsp`; luego pide `index.html`."
          ], bloques: [{ t: "sim-http" }], tema: "cómo diagnosticar un 502 Bad Gateway frente a connection refused, 404 y 500" },
          { t: "test", p: "La web de Náutica Bahía da 502 en las reservas, pero la portada (estática) carga bien. ¿Qué es lo primero que compruebas?", o: ["Si el DNS del dominio funciona.", "Si el servidor de aplicaciones (Tomcat) está en marcha.", "Si el certificado HTTPS ha caducado.", "Si el cliente ha escrito bien la URL."], c: 1, e: "La portada funciona, así que el DNS, Nginx y el HTTPS están bien. El 502 apunta a lo que hay detrás del proxy." },
          { t: "explica", md: [
            "Para diagnosticar, los **registros**. El de accesos tiene una línea por petición en **Common Log Format**:",
            "`192.168.1.40 - - [05/Nov/2026:10:15:02 +0100] \"GET /index.html HTTP/1.1\" 200 1204`",
            "IP del cliente, fecha y hora, petición, **código** y bytes. El de errores te dice el porqué: un 502 deja `connect() failed (111: Connection refused) while connecting to upstream`."
          ], tema: "cómo leer el registro de accesos en Common Log Format" },
          { t: "test", p: "En la línea `10.0.0.7 - - [19/Nov/2026:18:02:11 +0100] \"POST /app/reservas HTTP/1.1\" 500 312`, ¿qué ha pasado?", o: ["La reserva se ha creado correctamente.", "La aplicación ha fallado al procesar una petición POST de reserva.", "El cliente ha pedido una página que no existe.", "El proxy no encuentra la aplicación."], c: 1 },
          { t: "abierta", p: "Un compañero dice: «Me sale 502, Nginx está roto». ¿Qué le respondes y qué comprobaciones le propones?", modelo: "Que Nginx funciona: si estuviera parado no habría respuesta HTTP. El 502 significa que no obtiene respuesta de la aplicación de detrás. Comprobaría si Tomcat está en marcha (docker compose ps), leería los registros de Nginx y de Tomcat y revisaría que proxy_pass apunta al nombre y puerto correctos.", claves: ["Nginx funciona: si no, no habría respuesta HTTP", "El 502 indica que la aplicación de detrás no responde", "Comprobar si Tomcat está en marcha", "Leer los registros", "Revisar proxy_pass"] }
        ],
        reto: {
          titulo: "Rompe y arregla",
          md: [
            "Monta el **laboratorio de Nginx delante de Tomcat** de los apuntes (si no lo has hecho ya) y provoca, uno a uno, estos tres fallos. Para cada uno, anota el síntoma exacto (código o mensaje de curl), qué dice el registro y cómo lo arreglas:",
            "1. Para el contenedor de Nginx.\n2. Para el contenedor de Tomcat.\n3. Cambia en `default.conf` el puerto de `proxy_pass` de 8080 a 8085 y reinicia Nginx.",
            "Extra: quita `proxy_set_header Host $host;`, reinicia Nginx y explica qué cambia en `hora.jsp`."
          ],
          criterios: ["Distingues «connection refused» de «502»", "Encuentras el error en `docker compose logs nginx`", "Sabes explicar por qué el fallo 3 también da 502", "Restauras el servicio en los tres casos"],
          pista: "Para el 3: Nginx está bien y Tomcat también… pero ¿hay alguien escuchando en el puerto 8085 dentro de Tomcat?",
          solucion: "1. Sin Nginx: `curl: (7) … Connection refused`, sin código; no se escribe nada en los registros de Nginx. Arreglo: `docker compose start nginx`. 2. Sin Tomcat: **502** en `/app/`, 200 en la portada; el registro dice `connect() failed (…) while connecting to upstream`. Arreglo: `docker compose start tomcat` (y reiniciar Nginx si persiste). 3. Puerto equivocado: también **502**, con el mismo error, porque en el 8085 de Tomcat no escucha nadie. Arreglo: volver a 8080 y reiniciar Nginx. Extra: sin `Host`, la JSP muestra `Host recibido por Tomcat: tomcat:8080`."
        },
        cierre: "el proxy inverso es el único punto de entrada; proxy_pass reenvía y proxy_set_header informa a la aplicación del Host y la IP reales; 502 = proxy vivo y aplicación caída; y los registros dicen qué ha pasado."
      }
    },

    /* =====================================================================
       7. ESTRUCTURA DE UNA APLICACIÓN WEB: EL WAR
       ===================================================================== */
    {
      id: "war",
      titulo: "Estructura de una aplicación web: el WAR",
      objetivos: [
        "Clasificar los recursos de una aplicación web y saber dónde debe vivir cada uno.",
        "Describir la estructura de un WAR y el papel de la carpeta WEB-INF.",
        "Explicar para qué sirve el descriptor de despliegue `web.xml`.",
        "Predecir la ruta de publicación según el nombre del WAR.",
        "Comparar un WAR en un Tomcat externo con un JAR de Spring Boot."
      ],
      claves: ["Recursos: estáticos, dinámicos, configuración, librerías, datos, secretos y registros", "Estructura del WAR; WEB-INF es privada", "web.xml: archivos de bienvenida, páginas de error, servlets, sesión", "nautica.war se publica en /nautica y ROOT.war en /", "WAR en Tomcat externo frente a JAR de Spring Boot con Tomcat embebido", "Lo que cambia con el entorno (datos, secretos, configuración) va fuera del paquete"],
      bloques: [
        { t: "md", md: [
          "Una aplicación web no es solo código: es un conjunto de **piezas de naturaleza muy distinta** que hay que organizar según un convenio que el servidor entienda. Saber qué es cada pieza y dónde debe vivir es lo que te permite **sustituir una versión por otra sin perder nada**."
        ] },
        { t: "h", txt: "Los recursos de una aplicación" },
        { t: "tabla", cab: ["Recurso", "Ejemplos", "Dónde vive"], filas: [
          ["**Estáticos**", "HTML, CSS, JavaScript, imágenes.", "En el paquete; el servidor los entrega tal cual."],
          ["**Dinámicos**", "Servlets, páginas JSP, controladores.", "En el paquete; los ejecuta el servidor de aplicaciones."],
          ["**Configuración**", "`web.xml`, `application.properties`.", "Valores por defecto en el paquete; los propios de cada entorno, **fuera**."],
          ["**Librerías**", "Archivos `.jar` (Java), paquetes Composer (PHP), NuGet (C#).", "Se declaran como dependencias y se empaquetan."],
          ["**Datos**", "Base de datos, archivos que suben los usuarios.", "**Fuera** del paquete."],
          ["**Secretos**", "Contraseñas, claves, certificados.", "**Nunca** en el paquete ni en Git."],
          ["**Registros**", "Logs de la aplicación y del servidor.", "Los genera el servidor, fuera del paquete."]
        ] },
        { t: "relacionar", p: "¿Dónde debe vivir cada cosa?", pares: [
          ["Las fotos de kayaks que suben los clientes con sus reseñas", "Fuera del paquete (datos)"],
          ["La contraseña de la base de datos de producción", "Fuera del paquete y fuera de Git (variable de entorno)"],
          ["`hora.jsp` y las clases compiladas de la aplicación", "Dentro del paquete"],
          ["El driver de MySQL (`mysql-connector-j.jar`)", "Dentro del paquete (librería)"]
        ] },

        { t: "h", txt: "El paquete WAR" },
        { t: "md", md: "Una aplicación Java web tradicional se entrega como un **WAR** (*Web Application Archive*): un **ZIP con una estructura fija**. Lo de fuera de `WEB-INF` es lo que el navegador puede pedir; **`WEB-INF` es privada**: el navegador no puede pedir nada de lo que hay dentro, aunque escriba la URL exacta." },
        { t: "code", titulo: "Estructura de nautica.war", code: `nautica/                     <- raíz de la aplicación (lo que ve el navegador)
|-- index.html
|-- hora.jsp                 <- página dinámica (JSP)
|-- WEB-INF/                 <- PRIVADO
|   |-- web.xml              <- descriptor de despliegue
|   |-- classes/             <- clases Java compiladas
|   +-- lib/                 <- librerías .jar` },
        { t: "war" },
        { t: "md", md: [
          "Dos reglas que caen siempre:",
          "- **El nombre del WAR decide la ruta**: `nautica.war` se publica en `/nautica`, y **`ROOT.war`** en la raíz `/`. (Pruébalo en el explorador cambiando el nombre del paquete.)\n- Para desplegarlo basta con **copiarlo en la carpeta `webapps/`** de Tomcat (o subirlo desde el Manager): Tomcat lo descomprime y lo publica solo."
        ] },
        { t: "test", p: "Copias `reservas.war` en la carpeta `webapps` de un Tomcat que escucha en el puerto 8092. ¿Dónde estará la aplicación?", o: ["http://localhost:8092/", "http://localhost:8092/reservas", "http://localhost:8092/webapps/reservas", "http://localhost:8092/war/reservas"], c: 1, e: "El nombre del archivo (sin `.war`) es el contexto. Si quisieras la raíz, lo llamarías `ROOT.war`." },

        { t: "h", txt: "El descriptor de despliegue: web.xml" },
        { t: "md", md: "`WEB-INF/web.xml` le dice al servidor **cómo tratar la aplicación**: qué servlets hay y en qué rutas responden, cuál es el archivo de bienvenida, qué páginas de error usar, cuánto dura una sesión… (hoy muchas de estas cosas también se pueden indicar con anotaciones en el código, como `@WebServlet`)." },
        { t: "code", titulo: "WEB-INF/web.xml", code: `<web-app xmlns="https://jakarta.ee/xml/ns/jakartaee" version="6.0">
  <welcome-file-list>
    <welcome-file>index.html</welcome-file>        <!-- archivo de bienvenida -->
  </welcome-file-list>
  <error-page>
    <error-code>404</error-code>
    <location>/404.html</location>                 <!-- página de error propia -->
  </error-page>
  <session-config>
    <session-timeout>30</session-timeout>          <!-- minutos de inactividad -->
  </session-config>
</web-app>` },
        { t: "test", p: "¿Por qué es buena idea que `web.xml` esté dentro de `WEB-INF`?", o: [
          "Porque así carga más rápido.",
          "Porque así nadie puede descargarlo desde el navegador y ver la configuración interna de la aplicación.",
          "Porque Tomcat no sabe leer archivos fuera de WEB-INF.",
          "No es buena idea: debería estar en la raíz."
        ], c: 1 },

        { t: "h", txt: "WAR frente a JAR de Spring Boot" },
        { t: "tabla", cab: ["", "WAR en un Tomcat externo", "JAR de Spring Boot"], filas: [
          ["**Servidor**", "Lo instala y mantiene el administrador.", "Va dentro de la aplicación (Tomcat **embebido**)."],
          ["**Despliegue**", "Copiar el WAR a `webapps`; varias aplicaciones comparten servidor.", "`java -jar app.jar`: una aplicación, un proceso."],
          ["**Con contenedores**", "Posible.", "Muy natural: una imagen, un proceso."]
        ] },
        { t: "md", md: "Para desplegar una aplicación Spring Boot en un Tomcat externo hay que: cambiar el tipo de paquete a `war` en el `pom.xml`, marcar `spring-boot-starter-tomcat` como `provided` (porque el Tomcat lo pone el servidor) y añadir una clase que extienda `SpringBootServletInitializer`. Es la **ampliación B de la Práctica 2**, con la API de la UT1." },
        { t: "cuidado", md: "Un **JAR** de Spring Boot no se despliega copiándolo en `webapps`: Tomcat solo entiende WAR. Hay que empaquetarlo como `war` con los cambios anteriores." },
        { t: "idea", md: "**El paquete debe poder sustituirse por una versión nueva sin perder nada.** Por eso lo que cambia con el entorno (datos, secretos, registros, configuración propia) tiene que estar **fuera del paquete**, normalmente en **variables de entorno**: así el mismo paquete sirve para desarrollo, pruebas y producción. Es exactamente lo que hacías con `-e` y `environment:` en Docker." },
        { t: "test", p: "Un compañero ha puesto la contraseña de la base de datos de producción en `WEB-INF/classes/application.properties`, «porque WEB-INF es privada». ¿Qué le dices?", o: [
          "Bien pensado: nadie puede descargarla.",
          "Mal: cualquiera que tenga el WAR (o el repositorio) tiene la contraseña, y tendrás que reconstruir el paquete para cada entorno. Va en una variable de entorno.",
          "Mal: debería ponerla en `index.html`.",
          "Da igual dónde esté."
        ], c: 1, e: "Privada para el navegador no significa secreta. El WAR circula (Git, Docker Hub, compañeros) y es el mismo para todos los entornos." },
        { t: "practica", titulo: "Construir y desplegar un WAR", objetivo: "Empaquetar la aplicación del laboratorio como WAR, ver qué hay dentro y desplegarlo copiándolo en webapps.",
          antes: "Necesitas el **laboratorio de Nginx delante de Tomcat** de la sección anterior (carpeta `~/Documents/ut3-proxy`). La imagen de Tomcat trae el JDK completo, así que usaremos su herramienta `jar` sin instalar nada.",
          pasos: [
            { md: "Arranca el laboratorio:", cmd: "$ export MSYS_NO_PATHCONV=1\n$ cd ~/Documents/ut3-proxy\n$ docker compose up -d" },
            { md: "Empaqueta la carpeta `nautica` como WAR (dentro del contenedor de Tomcat):", cmd: "$ docker compose exec -T tomcat jar -cf /tmp/nautica.war -C /usr/local/tomcat/webapps/nautica ." },
            { md: "Mira qué hay dentro del WAR. ¿Reconoces la estructura? ¿Qué ha añadido `jar` por su cuenta?", cmd: "$ docker compose exec -T tomcat jar -tf /tmp/nautica.war" },
            { md: "Despliégalo con **otro nombre**, copiándolo en `webapps`. Espera unos segundos y mira el registro de Tomcat:", cmd: "$ docker compose exec -T tomcat cp /tmp/nautica.war /usr/local/tomcat/webapps/reservas.war\n$ docker compose logs tomcat | grep -i reservas" },
            { md: "¿En qué ruta se ha publicado? Compruébalo. Fíjate también en que Tomcat ha descomprimido el WAR en una carpeta:", cmd: "$ curl -i http://localhost:8092/reservas/\n$ docker compose exec -T tomcat ls webapps" },
            { md: "Intenta descargar el descriptor privado de la nueva aplicación:", cmd: "$ curl -s -o /dev/null -w \"%{http_code}\\n\" http://localhost:8092/reservas/WEB-INF/web.xml" },
            { md: "Ahora **«repliega»**: borra el WAR y mira cómo Tomcat retira la aplicación sola.", cmd: "$ docker compose exec -T tomcat rm /usr/local/tomcat/webapps/reservas.war\n$ docker compose logs tomcat | tail -n 3\n$ curl -s -o /dev/null -w \"%{http_code}\\n\" http://localhost:8092/reservas/" },
            { md: "Apaga el laboratorio:", cmd: "$ docker compose down" }
          ],
          esperado: "`jar -tf` lista `META-INF/MANIFEST.MF`, `hora.jsp` y `WEB-INF/web.xml`. Al copiar `reservas.war`, el registro dice *Deployment of web application archive [.../reservas.war] has finished* y la aplicación responde en `/reservas/` (la ruta la decide el nombre del archivo). `WEB-INF/web.xml` da 404. Al borrar el WAR, Tomcat la *undeploya* y `/reservas/` pasa a 404.",
          comprobar: ["He creado un WAR y he visto su estructura con jar -tf", "Sé explicar por qué la aplicación quedó en /reservas", "He comprobado que WEB-INF no se puede descargar", "He visto cómo Tomcat despliega y retira una aplicación solo con copiar o borrar el WAR"],
          problemas: [["`service \"tomcat\" is not running`", "Arranca el laboratorio con `docker compose up -d` desde su carpeta."], ["`jar: not found`", "Comprueba que la imagen es `tomcat:10.1-jdk21` (con JDK). Las variantes `-jre` no traen `jar`."], ["`/reservas/` sigue en 404 justo después de copiarlo", "Tomcat tarda unos segundos en desplegar: mira `docker compose logs tomcat` hasta que aparezca la línea de despliegue."]]
        },
        { t: "abierta", p: "Explica qué es la carpeta WEB-INF de un WAR, qué contiene y por qué, aun siendo privada, no es el sitio para las contraseñas de producción.", modelo: "`WEB-INF` es la carpeta **privada** de un WAR: Tomcat nunca entrega al navegador nada de lo que hay dentro, aunque se pida la URL exacta (responde 404). Contiene el **descriptor de despliegue** `web.xml`, las **clases Java compiladas** (`classes/`) y las **librerías** (`lib/`). Aun así, no es sitio para contraseñas porque el WAR **circula**: está en el repositorio o en un registro, lo tienen los compañeros, y es el mismo paquete para todos los entornos. Las contraseñas y la configuración de cada entorno van **fuera del paquete**, en variables de entorno, para poder cambiar de entorno sin reconstruirlo y sin exponer secretos.", claves: ["WEB-INF es privada: el navegador no puede pedir su contenido", "Contiene web.xml", "Contiene classes (clases compiladas) y lib (librerías)", "El WAR circula (Git, registros, compañeros): privado no es secreto", "Los secretos van en variables de entorno, fuera del paquete", "El mismo paquete debe servir para todos los entornos"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué es un WAR?", o: ["Un servidor de aplicaciones.", "Un archivo comprimido con una estructura fija que contiene una aplicación web Java.", "Un tipo de base de datos.", "Una herramienta de Docker."], c: 1 },
          { p: "¿Qué ocurre si desde el navegador pides un archivo que está dentro de WEB-INF?", o: ["Se descarga.", "Tomcat responde 404: es una carpeta privada.", "Tomcat responde 500.", "Se muestra su contenido como texto."], c: 1 },
          { p: "¿En qué ruta se publica `ROOT.war`?", o: ["/ROOT", "/ (la raíz)", "/webapps", "No se publica"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Una aplicación tiene piezas de distinta naturaleza: **estáticos**, **dinámicos**, **configuración**, **librerías**, **datos**, **secretos** y **registros**.",
            "La regla que lo ordena todo: **el paquete debe poder sustituirse por una versión nueva sin perder nada**. Por eso:",
            "- **Dentro del paquete**: lo que es igual en todos los entornos (código, estáticos, librerías, configuración por defecto).\n- **Fuera**: lo que cambia o se acumula (datos, secretos, registros, configuración de cada entorno)."
          ], otra: "Es como una mudanza de piso de alquiler: el piso (paquete) se puede cambiar por otro, pero tus cosas (datos), tus llaves (secretos) y tu agenda (registros) te las llevas tú. Si las dejas dentro del piso, las pierdes al cambiar.", tema: "qué recursos van dentro y fuera del paquete de una aplicación web" },
          { t: "test", p: "¿Dónde deben guardarse las fotos que suben los clientes con sus reseñas?", o: ["Dentro del WAR, en la carpeta de imágenes.", "Fuera del paquete (por ejemplo, en un volumen o un almacenamiento externo).", "En WEB-INF.", "En el repositorio de Git."], c: 1, e: "Si estuvieran dentro del WAR, al desplegar la versión siguiente se perderían todas." },
          { t: "explica", md: "Un **WAR** es un ZIP con estructura fija. Explóralo y fíjate en qué partes puede pedir el navegador y cuáles no:", bloques: [{ t: "war" }], tema: "la estructura de un archivo WAR y la carpeta WEB-INF" },
          { t: "test", p: "¿Qué contiene la carpeta `WEB-INF/lib`?", o: ["Las páginas JSP.", "Las librerías .jar de las que depende la aplicación.", "Los registros.", "Las imágenes."], c: 1 },
          { t: "explica", md: [
            "Dos reglas de despliegue:",
            "1. **El nombre decide la ruta**: `nautica.war` → `/nautica`; `ROOT.war` → `/`.\n2. **Desplegar = copiar el WAR en `webapps`** (o subirlo con el Manager). Tomcat lo descomprime y lo publica. Si lo borras, lo retira.",
            "Y el **descriptor** `WEB-INF/web.xml` configura la aplicación: archivo de bienvenida, páginas de error, servlets, duración de la sesión."
          ], tema: "cómo se despliega un WAR en Tomcat y para qué sirve web.xml" },
          { t: "test", p: "Quieres que la aplicación de Náutica Bahía responda en `http://servidor/` directamente, sin nada detrás de la barra. ¿Cómo se debe llamar el WAR?", o: ["nautica.war", "index.war", "ROOT.war", "app.war"], c: 2 },
          { t: "explica", md: [
            "Por último, **WAR frente a JAR de Spring Boot**:",
            "- **WAR**: necesita un Tomcat instalado aparte; varias aplicaciones pueden compartir el mismo Tomcat.\n- **JAR de Spring Boot**: lleva su propio Tomcat dentro (embebido) y se arranca con `java -jar`. Una aplicación, un proceso: encaja muy bien con contenedores.",
            "Un JAR no se despliega en `webapps`. Para pasar una aplicación Spring Boot a WAR: `packaging` war, `spring-boot-starter-tomcat` como `provided` y una clase que extienda `SpringBootServletInitializer`."
          ], tema: "las diferencias entre un WAR en Tomcat y un JAR de Spring Boot" },
          { t: "abierta", p: "Explica qué es WEB-INF y por qué, aun siendo privada, no es el sitio para las contraseñas de producción.", modelo: "WEB-INF es la carpeta privada del WAR: el navegador no puede pedir su contenido. Contiene web.xml, las clases compiladas y las librerías. No es sitio para contraseñas porque el WAR circula (repositorio, compañeros, registros) y debe ser el mismo en todos los entornos: los secretos van en variables de entorno, fuera del paquete.", claves: ["WEB-INF es privada para el navegador", "Contiene web.xml, classes y lib", "El WAR circula: privado no es secreto", "Los secretos van en variables de entorno"] }
        ],
        reto: {
          titulo: "Dos versiones a la vez",
          md: [
            "Con el laboratorio de la sección anterior, consigue tener publicadas **a la vez** dos versiones de la aplicación en el mismo Tomcat:",
            "- la versión 1 en `/nautica-v1`, mostrando «Versión 1» en `hora.jsp`;\n- la versión 2 en `/nautica-v2`, mostrando «Versión 2».",
            "Después, haz que la versión 2 sea la que responde en la **raíz** de Tomcat (`http://localhost:8092/`)."
          ],
          criterios: ["Las dos versiones responden en su ruta", "Has usado el nombre del WAR para elegir la ruta", "La versión 2 responde en la raíz", "Sabes explicar qué ha pasado con la aplicación de ejemplo de Tomcat que estuviera en la raíz (si la había)"],
          pista: "Edita `nautica/hora.jsp`, empaqueta con `jar -cf` y copia el WAR a `webapps` con el nombre adecuado. Repite con el otro texto. Para la raíz, piensa en el nombre especial.",
          solucion: "1) Cambia el texto de `nautica/hora.jsp` a «Versión 1», ejecuta `docker compose exec -T tomcat jar -cf /tmp/v1.war -C /usr/local/tomcat/webapps/nautica .` y `docker compose exec -T tomcat cp /tmp/v1.war /usr/local/tomcat/webapps/nautica-v1.war`. 2) Cambia el texto a «Versión 2» y repite con `v2.war` → `nautica-v2.war`. 3) Copia también `v2.war` como `webapps/ROOT.war`: Tomcat la publica en `/`. Si ya existía una aplicación `ROOT` (por ejemplo la de bienvenida copiada desde `webapps.dist`), hay que borrar antes su carpeta `webapps/ROOT`."
        },
        cierre: "lo que cambia con el entorno va fuera del paquete; el WAR tiene estructura fija y WEB-INF es privada; el nombre del WAR decide la ruta (ROOT = raíz); y un JAR de Spring Boot lleva su propio Tomcat."
      }
    },

    /* =====================================================================
       8. REQUERIMIENTOS, ESCALABILIDAD Y ESTRATEGIAS
       ===================================================================== */
    {
      id: "estrategias",
      titulo: "Requerimientos, escalabilidad y estrategias de despliegue",
      objetivos: [
        "Analizar los requerimientos de implantación de una aplicación.",
        "Distinguir escalabilidad vertical y horizontal; clúster y balanceador.",
        "Describir el despliegue con contenedores y en la nube.",
        "Elegir una estrategia de despliegue: estándar, rolling update, blue/green, canary o feature flags.",
        "Distinguir integración continua, entrega continua y despliegue continuo."
      ],
      claves: ["Requerimientos: software, hardware, dependencias, red y dominio, datos y secretos, seguridad y legalidad, operación", "Escalabilidad vertical (scale up) y horizontal (scale out); clúster; balanceador", "Flujo con contenedores: Dockerfile, imagen, registro, despliegue; Compose y Kubernetes", "Estrategias: estándar, rolling update, blue/green, canary, feature flags", "CI, entrega continua y despliegue continuo"],
      bloques: [
        { t: "md", md: "Ya sabes cómo se organiza una aplicación y qué software la sirve. Falta la última pregunta antes de ponerla en marcha: **qué necesita exactamente para funcionar en producción, y cómo publicaremos las versiones nuevas sin romper nada**." },
        { t: "h", txt: "Requerimientos del proceso de implantación" },
        { t: "md", md: "Antes de desplegar hay que hacer una lista de todo lo que la aplicación necesita. Saltarse este análisis es la causa de muchos «en mi máquina funcionaba»:" },
        { t: "tabla", cab: ["Elemento", "Qué hay que averiguar"], filas: [
          ["**Software**", "Sistema operativo, servidor web, servidor de aplicaciones, *runtime* del lenguaje (JDK, PHP, .NET) y gestor de bases de datos, **con sus versiones**."],
          ["**Hardware**", "CPU, memoria y almacenamiento suficientes para la carga prevista, y capacidad de crecer."],
          ["**Dependencias**", "Librerías y paquetes del proyecto (.jar, Composer, NuGet)."],
          ["**Red y dominio**", "Puertos que abrir, dominio, DNS y certificado HTTPS."],
          ["**Datos y secretos**", "Base de datos, archivos persistentes, variables de entorno, contraseñas fuera de Git."],
          ["**Seguridad y legalidad**", "Qué se expone a internet, actualizaciones, protección de datos (RGPD)."],
          ["**Operación**", "Registros, copias de seguridad, cómo actualizar y **cómo volver a la versión anterior**."]
        ] },
        { t: "abierta", p: "Con la API del almacén de la UT1 (Spring Boot + PostgreSQL), haz la lista de requerimientos de implantación: software, hardware, dependencias, red, datos y secretos, y operación.", modelo: "**Software**: Java 21 (JDK o JRE), PostgreSQL (versión concreta, por ejemplo 16), y opcionalmente Nginx como proxy inverso; o Docker si se despliega en contenedores. **Hardware**: un servidor pequeño basta para pruebas (1-2 vCPU, 2 GB de RAM y almacenamiento para la base de datos), con posibilidad de crecer. **Dependencias**: las del `pom.xml` (Spring Boot, el driver de PostgreSQL…), que van dentro del JAR. **Red y dominio**: el puerto de la aplicación (8080) solo accesible desde el proxy; 80/443 abiertos; un dominio con su DNS y certificado HTTPS. **Datos y secretos**: la base de datos con su volumen persistente; la contraseña de PostgreSQL en una variable de entorno, nunca en el código ni en Git. **Operación**: registros de la aplicación y del proxy, copias de seguridad de la base de datos y un procedimiento para volver a la versión anterior.", claves: ["Software con versiones (Java, PostgreSQL)", "Hardware aproximado", "Dependencias del pom.xml", "Puertos, dominio y HTTPS", "Contraseña en variable de entorno, base de datos persistente", "Registros, copias de seguridad y vuelta atrás"] },

        { t: "h", txt: "Escalabilidad" },
        { t: "md", md: [
          "La **escalabilidad** es la capacidad de absorber más carga sin perder rendimiento. Hay dos formas, y un supermercado lo explica muy bien:",
          "- **Vertical** (*scale up*): más recursos para el mismo servidor (más CPU, más RAM). Como poner a un cajero más rápido. Es sencillo, pero tiene un límite y si ese servidor cae, cae todo.\n- **Horizontal** (*scale out*): más servidores trabajando en paralelo. Como abrir más cajas. No tiene un límite tan claro y aguanta la caída de uno, pero necesita repartir el trabajo.",
          "Un **clúster** es un conjunto de servidores que trabajan como una unidad, y el **balanceador de carga** reparte el tráfico entre ellos (es la cola única que te manda a la caja libre)."
        ] },
        { t: "test", p: "Para el verano, Náutica Bahía pasa de una copia de la aplicación a tres copias iguales con un balanceador delante. ¿Qué tipo de escalado es?", o: ["Vertical", "Horizontal", "Diagonal", "No es escalado"], c: 1 },

        { t: "h", txt: "Contenedores y nube" },
        { t: "md", md: "Con contenedores, el proceso es el que ya practicaste en la UT2: **escribir el Dockerfile → construir la imagen → subirla a un registro → desplegarla**. Docker Compose gestiona varios contenedores a la vez, y **Kubernetes** automatiza el despliegue, el escalado y la alta disponibilidad en clústeres. En la nube (AWS, Google Cloud, Azure) se configura la infraestructura, se despliega el código (a menudo con servicios **PaaS** como Elastic Beanstalk, App Engine o Render, que usarás en la Práctica 4), se configuran el autoescalado y los balanceadores, la seguridad, las pruebas y la monitorización. **Y siempre se documenta.**" },
        { t: "ordenar", p: "Ordena el flujo de despliegue con contenedores:", items: ["Escribir el Dockerfile", "Construir la imagen (`docker build`)", "Subir la imagen a un registro (`docker push`)", "Desplegarla en el servidor o la nube (`docker run`, Compose, Kubernetes, PaaS)"] },

        { t: "h", txt: "Estrategias de despliegue" },
        { t: "md", md: "Publicar una versión nueva siempre tiene riesgo. Las estrategias de despliegue buscan dos cosas: **minimizar el tiempo sin servicio** (*downtime*) y **reducir el riesgo** de que un error llegue a todos los usuarios." },
        { t: "tabla", cab: ["Estrategia", "Qué es", "Cuándo aplicarla"], filas: [
          ["**Estándar**", "Se para la aplicación, se sustituye la versión en todos los servidores y se reinicia.", "Cuando una interrupción de minutos u horas no es crítica (aplicaciones pequeñas, sistemas internos)."],
          ["**Rolling update**", "Se actualizan los servidores **poco a poco**; el tráfico va a los que están listos.", "Cuando se necesita disponibilidad continua y las dos versiones pueden convivir un rato."],
          ["**Blue/Green**", "Dos entornos idénticos; se despliega en el inactivo y, una vez verificado, se pasa **todo** el tráfico de golpe.", "Cuando se necesita máxima seguridad para volver atrás: basta con cambiar el enrutado."],
          ["**Canary**", "La versión nueva llega solo a un **pequeño porcentaje** de usuarios reales, que va creciendo.", "Para validar cambios importantes en real sin exponer a todos los usuarios."],
          ["**Feature flags**", "Interruptores en el código que activan o desactivan funciones **sin un nuevo despliegue**.", "Lanzamientos controlados, o para «apagar» al instante una función con errores."]
        ] },
        { t: "md", md: "El nombre de *canary* viene de los canarios que los mineros bajaban a la mina: si el canario enfermaba, había gas y todos salían. Los primeros usuarios que reciben la versión nueva son ese canario." },
        { t: "relacionar", p: "¿Qué estrategia encaja con cada situación?", pares: [
          ["La intranet de un instituto se actualiza un sábado por la mañana; nadie la usa", "Estándar"],
          ["Una tienda quiere probar el nuevo proceso de pago solo con el 5 % de los clientes", "Canary"],
          ["Un banco quiere poder volver a la versión anterior en segundos si algo falla", "Blue/Green"],
          ["Diez servidores se actualizan de dos en dos sin cortar el servicio", "Rolling update"],
          ["La nueva función de cupones está en producción, pero apagada hasta el Black Friday", "Feature flags"]
        ] },

        { t: "h", txt: "Integración y despliegue continuos (CI/CD)" },
        { t: "md", md: [
          "Tres niveles de automatización que se confunden mucho:",
          "- **Integración continua (CI)**: los cambios se integran con frecuencia en un repositorio compartido y **cada commit dispara una construcción y pruebas automáticas**. Es lo que hacía el flujo de GitHub Actions de la UT1.\n- **Entrega continua** (*continuous delivery*): el código que pasa las pruebas queda **siempre listo** para producción, pero el paso a producción lo **aprueba una persona**.\n- **Despliegue continuo** (*continuous deployment*): todo cambio que supera la *pipeline* se despliega **automáticamente** en producción. Exige vigilar mucho y estrategias como rolling update o canary.",
          "En la **Práctica 4** lo verás: cada `git push` a GitHub hace que Render reconstruya y publique la web sola."
        ] },
        { t: "test", p: "En una empresa, cada commit se compila y se prueba automáticamente, y si todo va bien queda preparado; pero el paso a producción lo hace el jefe de equipo pulsando un botón. ¿Qué tiene implantado?", o: ["Solo integración continua", "Entrega continua", "Despliegue continuo", "Ninguno"], c: 1, e: "La clave está en la aprobación manual: entrega continua. Si se publicara solo, sería despliegue continuo." },
        { t: "idea", md: "Sea cual sea la estrategia, un despliegue profesional siempre tiene **plan de vuelta atrás** (cómo volver a la versión anterior) y está **documentado**: si otra persona no puede repetirlo, no está terminado." }
      ],
      tutor: {
        diagnostico: [
          { p: "Añadir más servidores para repartir la carga es escalar…", o: ["verticalmente", "horizontalmente", "en diagonal", "por capas"], c: 1 },
          { p: "¿Qué estrategia envía la versión nueva solo a un pequeño porcentaje de usuarios al principio?", o: ["Blue/Green", "Canary", "Estándar", "Rolling update"], c: 1 },
          { p: "¿En qué se diferencia el despliegue continuo de la entrega continua?", o: ["En nada.", "En el despliegue continuo, lo que pasa las pruebas se publica en producción automáticamente; en la entrega continua lo aprueba una persona.", "La entrega continua no tiene pruebas automáticas.", "El despliegue continuo solo existe en Kubernetes."], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Antes de desplegar, la lista de **requerimientos**: qué **software** (con versiones), qué **hardware**, qué **dependencias**, qué **red** (puertos, dominio, HTTPS), qué **datos y secretos**, qué **seguridad y legalidad** (RGPD) y qué **operación** (registros, copias, cómo volver atrás).",
            "Si no lo analizas, aparecen las sorpresas: «en el servidor hay Java 17 y la aplicación necesita 21»."
          ], tema: "los requerimientos de implantación de una aplicación web" },
          { t: "test", p: "La aplicación funciona en tu portátil con Java 21, pero en el servidor falla al arrancar con un error de versión de clase. ¿Qué requerimiento no se analizó bien?", o: ["Hardware", "Software (versiones del runtime)", "Red y dominio", "Legalidad"], c: 1 },
          { t: "explica", md: [
            "**Escalabilidad**: absorber más carga sin perder rendimiento.",
            "- **Vertical**: más CPU o RAM al mismo servidor (un cajero más rápido). Sencillo, pero con límite y un único punto de fallo.\n- **Horizontal**: más servidores (más cajas abiertas), con un **balanceador** que reparte. Un conjunto de servidores que trabajan como uno es un **clúster**."
          ], tema: "la escalabilidad vertical y horizontal" },
          { t: "test", p: "¿Qué ventaja tiene el escalado horizontal sobre el vertical?", o: ["Es siempre más barato.", "No tiene un límite tan claro y, si cae un servidor, los demás siguen atendiendo.", "No necesita balanceador.", "Es más sencillo de configurar."], c: 1 },
          { t: "explica", md: [
            "**Estrategias de despliegue**, de más simple a más sofisticada:",
            "- **Estándar**: paras, cambias, arrancas. Hay corte.\n- **Rolling update**: actualizas los servidores poco a poco.\n- **Blue/Green**: dos entornos; preparas el nuevo y cambias todo el tráfico de golpe. Volver atrás es inmediato.\n- **Canary**: la versión nueva primero para unos pocos usuarios.\n- **Feature flags**: interruptores en el código para encender o apagar funciones sin desplegar."
          ], otra: "Piensa en cambiar la carta de un restaurante. Estándar: cierras un día y abres con la carta nueva. Rolling: cambias las mesas de una en una. Blue/Green: tienes otro comedor ya montado con la carta nueva y pasas a todos los clientes. Canary: das la carta nueva solo a dos mesas y miras sus caras. Feature flags: el plato nuevo está en la carta pero tapado hasta que quieras.", tema: "las estrategias de despliegue: estándar, rolling update, blue/green, canary y feature flags" },
          { t: "test", p: "¿Qué estrategia permite volver a la versión anterior al instante, simplemente cambiando hacia dónde se envía el tráfico?", o: ["Estándar", "Blue/Green", "Rolling update", "Feature flags"], c: 1 },
          { t: "explica", md: [
            "Y la automatización:",
            "- **CI**: cada commit se construye y se prueba solo (tu GitHub Actions de la UT1).\n- **Entrega continua**: lo que pasa las pruebas queda listo; una persona aprueba el paso a producción.\n- **Despliegue continuo**: lo que pasa las pruebas se publica en producción automáticamente (Render en la Práctica 4)."
          ], tema: "la diferencia entre integración continua, entrega continua y despliegue continuo" },
          { t: "test", p: "Cada `git push` a la rama main hace que Render construya y publique la web automáticamente, sin que nadie apruebe nada. ¿Qué es?", o: ["Integración continua solamente", "Entrega continua", "Despliegue continuo", "Rolling update"], c: 2 }
        ],
        reto: {
          titulo: "Plan de despliegue de la tienda",
          md: [
            "Redacta (media página) el plan de despliegue de la tienda de Náutica Bahía para el verano. Debe incluir:",
            "1. La lista de requerimientos (software con versiones, hardware aproximado, red y dominio, datos y secretos, operación).\n2. Cómo escalaríais si en agosto no da abasto.\n3. Qué estrategia usaríais para publicar el nuevo sistema de pago en plena temporada, y por qué.\n4. Cómo volveríais atrás si algo falla.",
            "Cuando lo tengas, pídele a tu IA que lo revise con el prompt de repaso de esta sección (pega tu plan) y compara su opinión con la solución."
          ],
          criterios: ["Los requerimientos cubren las siete categorías", "Justificas el tipo de escalado", "La estrategia elegida reduce el riesgo para los clientes", "Hay un plan concreto de vuelta atrás"],
          pista: "Para el sistema de pago en temporada alta, piensa en estrategias que no expongan a todos los clientes a la vez o que permitan volver atrás muy rápido.",
          solucion: "Ejemplo razonable: Nginx + aplicación (Tomcat o PHP) + MariaDB en contenedores; servidor de 2 vCPU y 4 GB; puertos 80/443, dominio con certificado; base de datos en volumen con copia diaria; contraseñas en variables de entorno; registros de Nginx y de la aplicación. Escalado **horizontal**: más copias de la aplicación detrás de Nginx como balanceador (o vertical si es puntual y el servidor lo permite). Para el pago, **canary** (un 5-10 % de clientes primero) o un **feature flag** para poder apagarlo al instante; **blue/green** también es válido por su vuelta atrás inmediata. Vuelta atrás: volver a la imagen etiquetada anterior (`app:1.4`) o devolver el tráfico al entorno *blue*, con copia de la base de datos hecha antes del cambio."
        },
        cierre: "antes de desplegar se analizan los requerimientos; se escala en vertical (más potencia) u horizontal (más servidores); la estrategia elige cuánto riesgo y corte se asume; y CI, entrega y despliegue continuos son tres niveles de automatización."
      }
    }
  ],
  cuestionario: [
    /* p: pregunta · o: opciones · c: índice de la correcta (empieza en 0) · e: explicación · s: sección para repasar */
    { s: "desplegar", p: "¿Qué es desplegar una aplicación web?", o: ["Programarla y probarla en el portátil", "Llevarla del entorno de desarrollo a producción, donde la usan los clientes reales", "Subir el código a GitHub", "Diseñar su base de datos"], c: 1, e: "Subir el código a GitHub es versionarlo; desplegar es ponerlo en marcha para los usuarios reales." },
    { s: "desplegar", p: "¿Qué entorno es lo más parecido posible a producción y sirve para verificar la versión completa antes de publicarla?", o: ["Desarrollo", "Pruebas o staging", "Producción", "Integración continua"], c: 1 },
    { s: "desplegar", p: "¿Cuál de estas tareas corresponde al back-end?", o: ["Cambiar el color de un botón al pasar el ratón", "Comprobar en la base de datos si quedan kayaks libres para una fecha", "Mostrar un menú desplegable", "Animar el carrusel de fotos"], c: 1, e: "Se ejecuta en el servidor y accede a la base de datos." },
    { s: "desplegar", p: "Una web con mucho JavaScript, que el servidor entrega siempre igual y que funciona abriendo el archivo desde el disco, es…", o: ["una aplicación web dinámica", "una página web estática", "una aplicación con back-end", "un servicio web"], c: 1, e: "Interactiva no es lo mismo que dinámica: lo dinámico lo genera el servidor." },
    { s: "desplegar", p: "¿Por qué no basta con validar los datos de un formulario con JavaScript en el navegador?", o: ["Porque JavaScript es lento", "Porque la validación del navegador se puede saltar; lo importante debe comprobarse en el servidor", "Porque los navegadores no ejecutan JavaScript", "Sí basta, siempre que haya HTTPS"], c: 1 },
    { s: "arquitecturas", p: "¿Qué arquitectura despliega interfaz, lógica y datos como una única unidad?", o: ["Microservicios", "Monolítica", "Serverless", "Basada en eventos"], c: 1 },
    { s: "arquitecturas", p: "¿Qué necesita normalmente una arquitectura de microservicios para gestionarse?", o: ["Un único servidor Apache", "Un orquestador como Kubernetes y CI/CD por servicio", "Un archivo web.xml", "Nada especial"], c: 1 },
    { s: "arquitecturas", p: "Una aplicación tiene tres capas (presentación, lógica y datos) y se ejecuta entera en un solo contenedor. ¿Cuántos niveles tiene?", o: ["Uno", "Dos", "Tres", "Depende del lenguaje"], c: 0, e: "Las capas son lógicas; los niveles, físicos (máquinas o contenedores)." },
    { s: "arquitecturas", p: "¿Qué pieza guarda copias del contenido estático en servidores repartidos geográficamente, cerca de los usuarios?", o: ["Un balanceador de carga", "Una CDN", "Un proxy directo", "Un servidor de aplicaciones"], c: 1 },
    { s: "arquitecturas", p: "Para una tienda pequeña con dos programadores, la arquitectura más adecuada suele ser…", o: ["Microservicios con Kubernetes", "Un monolito por capas con su base de datos", "Serverless para todo", "Un bus de eventos con Kafka"], c: 1, e: "La arquitectura correcta es la más simple que cumple los requisitos." },
    { s: "arquitecturas", p: "¿Qué arquitectura ejecuta funciones bajo demanda, ante eventos, sin que gestiones servidores?", o: ["Monolítica", "Por capas", "Serverless (FaaS)", "SOA"], c: 2 },
    { s: "http", p: "¿Qué significa que HTTP sea un protocolo sin estado?", o: ["Que no devuelve códigos de estado", "Que cada petición se procesa de forma aislada, sin recordar las anteriores", "Que solo funciona con HTTPS", "Que no admite cabeceras"], c: 1 },
    { s: "http", p: "¿Cómo recuerda una tienda online el carrito de un usuario si HTTP no tiene estado?", o: ["Con la cabecera Server", "Con cookies y sesiones", "Con el método HEAD", "Con el código 301"], c: 1 },
    { s: "http", p: "¿Qué separa las cabeceras del cuerpo en un mensaje HTTP?", o: ["Un punto y coma", "Una línea en blanco", "La palabra BODY", "Nada, van seguidos"], c: 1 },
    { s: "http", p: "¿Dónde viajan los datos de un formulario enviado con POST?", o: ["En la URL", "En el cuerpo de la petición", "En la cabecera Host", "En una cookie"], c: 1 },
    { s: "http", p: "¿Qué método pide solo las cabeceras que devolvería un GET, sin el contenido?", o: ["GET", "HEAD", "PUT", "OPTIONS"], c: 1, e: "Es el que usa `curl -I`." },
    { s: "http", p: "Un código 404 indica…", o: ["que el servidor ha fallado", "que el recurso pedido no existe (error del cliente)", "que hay que autenticarse", "que el recurso se ha movido"], c: 1 },
    { s: "http", p: "¿A qué familia pertenecen los errores producidos en el servidor?", o: ["2xx", "3xx", "4xx", "5xx"], c: 3 },
    { s: "http", p: "¿Qué cabecera permite que un mismo servidor aloje varios sitios web distintos?", o: ["User-Agent", "Host", "Content-Length", "Cache-Control"], c: 1 },
    { s: "http", p: "¿Por qué conviene que la cabecera Server no muestre la versión del software?", o: ["Para que la página cargue más rápido", "Para no dar pistas a un atacante sobre vulnerabilidades conocidas de esa versión", "Porque lo exige HTTP/1.1", "Para que funcionen las cookies"], c: 1 },
    { s: "http", p: "¿Cuál de estas cosas NO garantiza HTTPS?", o: ["Que nadie pueda leer la comunicación", "Que nadie la modifique por el camino", "Que hablas con quien controla ese dominio", "Que el sitio web sea honrado y no sea una estafa"], c: 3 },
    { s: "http", p: "¿Qué hace el comando `curl -v`?", o: ["Muestra solo el código de estado", "Muestra la petición enviada (>) y la respuesta recibida (<) completas", "Descarga la web en una carpeta", "Comprueba el certificado y nada más"], c: 1 },
    { s: "apis", p: "En REST, ¿qué petición es la adecuada para crear una nueva reserva?", o: ["GET /api/reservas", "POST /api/reservas", "DELETE /api/reservas", "GET /api/crearReserva"], c: 1 },
    { s: "apis", p: "¿Qué código devuelve una API REST cuando se ha creado un recurso correctamente?", o: ["200", "201", "301", "404"], c: 1 },
    { s: "apis", p: "¿Qué estilo permite al cliente pedir exactamente los campos que necesita en una sola consulta?", o: ["SOAP", "GraphQL", "gRPC", "FTP"], c: 1 },
    { s: "apis", p: "Un servicio que te avisa con una petición POST a una URL tuya cuando ocurre un evento (por ejemplo, un pago confirmado) usa…", o: ["un webhook", "WebSocket", "SOAP", "una CDN"], c: 0 },
    { s: "apis", p: "¿Qué tecnología encaja mejor con un chat en tiempo real?", o: ["SOAP", "WebSocket", "Un webhook", "REST con GET cada 10 segundos"], c: 1 },
    { s: "apis", p: "¿Por qué Netflix combina Cassandra (NoSQL) con MySQL?", o: ["Por error histórico", "Porque cada tipo de dato va en la base de datos que mejor le encaja: eventos masivos en NoSQL y facturación en relacional", "Porque MySQL es más rápido para todo", "Porque Cassandra solo funciona con Java"], c: 1 },
    { s: "servidores", p: "¿Qué es Apache Tomcat?", o: ["Un servidor web, como Apache HTTP Server", "Un servidor de aplicaciones Java que ejecuta servlets y JSP", "Un gestor de bases de datos", "Un balanceador de carga"], c: 1 },
    { s: "servidores", p: "¿Cuál es la tarea principal de un servidor web?", o: ["Ejecutar la lógica de negocio", "Entregar contenido estático y gestionar las conexiones HTTP (y reenviar lo dinámico)", "Guardar los datos de la aplicación", "Compilar el código Java"], c: 1 },
    { s: "servidores", p: "¿Qué característica es propia de Nginx frente a Apache HTTP Server?", o: ["Usa archivos .htaccess en cada carpeta", "Está orientado a eventos y consume pocos recursos con muchas conexiones", "Ejecuta servlets Java", "Solo funciona en Windows"], c: 1 },
    { s: "servidores", p: "Una aplicación cuyos servlets usan los paquetes `javax.*` falla en Tomcat 10.1. ¿Por qué?", o: ["Tomcat 10.1 usa los paquetes jakarta.*", "Tomcat 10.1 no ejecuta servlets", "Falta memoria", "El puerto 8080 está ocupado"], c: 0 },
    { s: "servidores", p: "¿En qué archivo de Tomcat se define el puerto en el que escucha?", o: ["conf/tomcat-users.xml", "conf/server.xml", "webapps/ROOT/index.jsp", "bin/startup.sh"], c: 1 },
    { s: "servidores", p: "¿En qué carpeta de Tomcat quedan las páginas JSP traducidas y compiladas?", o: ["bin", "lib", "work", "conf"], c: 2 },
    { s: "servidores", p: "¿Qué directiva de Nginx define la página que se muestra cuando no se encuentra un recurso?", o: ["root", "index", "error_page", "listen"], c: 2 },
    { s: "servidores", p: "Arrancas `tomcat:10.1-jdk21` y la raíz devuelve 404. ¿Por qué?", o: ["Tomcat está mal instalado", "En la imagen oficial la carpeta webapps viene vacía (los ejemplos están en webapps.dist)", "Falta Nginx delante", "Tomcat solo responde en HTTPS"], c: 1 },
    { s: "proxy", p: "¿Qué hace un proxy inverso?", o: ["Oculta la IP del usuario cuando navega por internet", "Recibe las peticiones en nombre de los servidores internos y se las reenvía", "Traduce nombres de dominio a direcciones IP", "Hace copias de seguridad de la base de datos"], c: 1 },
    { s: "proxy", p: "En Nginx, ¿qué directiva reenvía las peticiones de un `location` a otro servidor?", o: ["proxy_pass", "root", "rewrite", "server_name"], c: 0 },
    { s: "proxy", p: "¿Para qué sirve `proxy_set_header Host $host;`?", o: ["Para ocultar la versión de Nginx", "Para que la aplicación de detrás sepa qué dominio pidió el cliente", "Para cifrar la comunicación", "Para pasar la IP real del cliente"], c: 1, e: "La IP real la pasa `X-Forwarded-For`." },
    { s: "proxy", p: "Nginx actúa como proxy delante de Tomcat y Tomcat está parado. ¿Qué devuelve Nginx a las peticiones de la aplicación?", o: ["200 OK", "404 Not Found", "502 Bad Gateway", "301 Moved Permanently"], c: 2 },
    { s: "proxy", p: "Haces `curl http://localhost:8090` y obtienes `Failed to connect … Connection refused`, sin ningún código HTTP. ¿Qué significa?", o: ["Que la página no existe", "Que no hay ningún servidor escuchando en ese puerto", "Que Tomcat está parado detrás de Nginx", "Que la aplicación ha lanzado una excepción"], c: 1 },
    { s: "proxy", p: "En Apache, ¿qué directiva corrige las redirecciones que devuelve la aplicación para que no apunten a la dirección interna?", o: ["ProxyPass", "ProxyPassReverse", "DocumentRoot", "ServerTokens"], c: 1 },
    { s: "proxy", p: "En la línea `192.168.1.40 - - [05/Nov/2026:10:15:02 +0100] \"GET /index.html HTTP/1.1\" 200 1204`, ¿qué es 1204?", o: ["El puerto", "El código de estado", "Los bytes enviados", "El número de proceso"], c: 2 },
    { s: "war", p: "¿Qué es un WAR?", o: ["Un servidor de aplicaciones", "Un archivo comprimido con estructura fija que contiene una aplicación web Java", "Un archivo de configuración de Nginx", "Una imagen de Docker"], c: 1 },
    { s: "war", p: "¿Qué ocurre si se pide desde el navegador un archivo de la carpeta WEB-INF?", o: ["Se descarga", "El servidor responde 404, porque es privada", "Se ejecuta", "El servidor responde 502"], c: 1 },
    { s: "war", p: "¿Qué es el archivo `WEB-INF/web.xml`?", o: ["La página principal", "El descriptor de despliegue de la aplicación", "Una librería", "El registro de accesos"], c: 1 },
    { s: "war", p: "Copias `tienda.war` en la carpeta webapps de Tomcat. ¿En qué ruta se publica?", o: ["/", "/tienda", "/webapps/tienda", "/ROOT"], c: 1, e: "Para publicarla en la raíz, el archivo tendría que llamarse ROOT.war." },
    { s: "war", p: "¿Dónde deben estar las contraseñas de la base de datos de producción?", o: ["En WEB-INF, porque es privada", "En el código, en una constante", "Fuera del paquete y de Git, en variables de entorno", "En index.html"], c: 2 },
    { s: "war", p: "¿Qué diferencia principal hay entre un WAR en Tomcat y un JAR de Spring Boot?", o: ["El JAR lleva un Tomcat embebido y se arranca con java -jar; el WAR necesita un Tomcat instalado aparte", "El WAR no puede tener librerías", "El JAR solo funciona en Windows", "No hay diferencia"], c: 0 },
    { s: "estrategias", p: "Dar más CPU y memoria al mismo servidor es escalar…", o: ["horizontalmente", "verticalmente", "con un clúster", "con una CDN"], c: 1 },
    { s: "estrategias", p: "¿Qué estrategia de despliegue mantiene dos entornos idénticos y cambia todo el tráfico de uno a otro de golpe?", o: ["Canary", "Rolling update", "Blue/Green", "Estándar"], c: 2 },
    { s: "estrategias", p: "¿Qué estrategia permite activar o desactivar una función en producción sin hacer un nuevo despliegue?", o: ["Feature flags", "Blue/Green", "Rolling update", "Canary"], c: 0 },
    { s: "estrategias", p: "En un sistema con entrega continua (continuous delivery)…", o: ["el código nunca se prueba", "lo que pasa las pruebas queda listo y una persona aprueba el paso a producción", "todo se publica automáticamente en producción", "solo se despliega una vez al año"], c: 1 },
    { s: "estrategias", p: "¿Cuál de estos es un requerimiento de operación que hay que analizar antes de implantar una aplicación?", o: ["El color corporativo", "Cómo hacer copias de seguridad y cómo volver a la versión anterior", "El nombre de los programadores", "El número de commits"], c: 1 }
  ]
});
