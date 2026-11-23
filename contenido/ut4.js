/*
 * UT4 · Despliegue de aplicaciones en servidores web
 * Contenido de la unidad. Cómo editarlo: ver GUIA_PROFESOR.md
 * Apuntes deliberadamente breves (RA2): lo esencial para desplegar, con
 * profundiza para quien quiera ir más allá.
 */
DAW.unidad({
  id: "ut4",
  secciones: [

    /* =====================================================================
       1. EL SERVIDOR WEB, POR DENTRO
       ===================================================================== */
    {
      id: "servidor-web",
      titulo: "El servidor web, por dentro",
      objetivos: [
        "Explicar qué hace un servidor web y qué es el DocumentRoot.",
        "Distinguir contenido estático de contenido dinámico.",
        "Instalar y arrancar un servidor web básico."
      ],
      claves: ["Servidor web: recibe peticiones HTTP y devuelve una respuesta", "DocumentRoot: carpeta raíz que publica el servidor", "Contenido estático (HTML, CSS, imágenes) frente a dinámico (PHP y similares)", "Apache (httpd) y Nginx: los dos servidores web más usados", "Archivo de log de acceso y de errores"],
      bloques: [
        { t: "md", md: [
          "En la UT3 viste cómo viaja una petición HTTP y cómo Nginx puede actuar de *proxy inverso* delante de una aplicación. Esta unidad va un paso más allá: **cómo poner en marcha de verdad** un servidor que publique tu aplicación, paso a paso, hasta tenerla accesible desde fuera.",
          "Un **servidor web** es el programa que escucha en un puerto (normalmente el 80 o el 443), recibe peticiones HTTP y devuelve una respuesta. Lo que devuelve depende de qué le pidas: un archivo tal cual (**contenido estático**) o el resultado de ejecutar un programa (**contenido dinámico**)."
        ] },
        { t: "tabla", cab: ["", "Estático", "Dinámico"], filas: [
          ["**Qué hace el servidor**", "Lee el archivo del disco y lo envía tal cual.", "Ejecuta un programa (PHP, Java...) y envía lo que ese programa genera."],
          ["**Ejemplos**", "`.html`, `.css`, `.js`, imágenes.", "`.php`, una API, una JSP."],
          ["**Cambia en cada visita**", "No.", "Puede, según los datos."]
        ] },
        { t: "h", txt: "DocumentRoot: la carpeta que se publica" },
        { t: "md", md: "Cada servidor web tiene configurada una carpeta, el **DocumentRoot**, que es la raíz de lo que publica. Si el DocumentRoot es `/var/www/html` y dentro hay un `index.html`, pedir `http://tudominio.com/` devuelve ese archivo. Pedir `http://tudominio.com/precios.html` busca `precios.html` **dentro de esa misma carpeta**." },
        { t: "idea", md: "Todo lo que está **fuera** del DocumentRoot no es accesible desde fuera, aunque esté en el mismo servidor. Es la primera línea de seguridad: nunca metas dentro del DocumentRoot nada que no deba verse (credenciales, código fuente sin compilar, copias de seguridad)." },
        { t: "test", p: "El DocumentRoot es `/var/www/html` y dentro hay una carpeta `/var/www/html/admin/panel.php`. ¿Desde qué URL se pide ese archivo?", o: ["http://servidor/var/www/html/admin/panel.php", "http://servidor/admin/panel.php", "http://servidor/panel.php", "No se puede pedir, está en una subcarpeta"], c: 1, e: "La URL es relativa al DocumentRoot: la parte `/var/www/html` no aparece nunca en la URL, porque es la raíz." },
        { t: "h", txt: "Apache y Nginx" },
        { t: "md", md: "Los dos servidores web que vas a usar en este módulo son **Apache** (el binario se llama `httpd` o el servicio `apache2`) y **Nginx**, que ya conoces de la UT3 como proxy inverso. Ambos pueden servir contenido estático directamente; para contenido dinámico necesitan ayuda (lo ves en la siguiente sección)." },
        { t: "code", titulo: "Instalar y arrancar Apache en Ubuntu Server", code: `$ sudo apt update
$ sudo apt install -y apache2
$ sudo systemctl enable --now apache2
$ systemctl status apache2` },
        { t: "md", md: "Con eso, en `http://localhost/` (o la IP del servidor) ya ves la página de bienvenida de Apache: significa que el DocumentRoot por defecto (`/var/www/html`) tiene un `index.html` que Apache está sirviendo." },
        { t: "profundiza", titulo: "¿Por dónde busco cuando algo no funciona?", bloques: [
          { t: "md", md: [
            "Cada servidor web escribe dos archivos de **log** que son tu primera herramienta de diagnóstico: el de **acceso** (una línea por cada petición recibida: IP, fecha, URL pedida, código de respuesta) y el de **error** (lo que ha fallado por dentro: un permiso denegado, un módulo que falta, un error de PHP).",
            "En Apache sobre Ubuntu suelen estar en `/var/log/apache2/access.log` y `/var/log/apache2/error.log`. El comando `tail -f` te deja viéndolos en directo mientras pruebas la web desde el navegador — es la forma más rápida de ver qué está pasando exactamente en el momento del fallo, en vez de adivinar."
          ] }
        ] },
        { t: "practica", titulo: "Servidor web con Docker (sin instalar nada en el sistema)", objetivo: "Levantar un servidor Apache con contenido estático propio, usando un contenedor en vez de instalar Apache en el sistema.",
          antes: "Docker Desktop arrancado. Trabaja en una carpeta nueva, por ejemplo `ut4-web/`.",
          pasos: [
            { md: "Crea un `index.html` sencillo dentro de una carpeta `sitio/`:", cmd: "$ mkdir sitio\n$ echo '<h1>Náutica Bahía</h1><p>Reservas de kayak y paddle surf.</p>' > sitio/index.html" },
            { md: "Arranca un contenedor de Apache, montando tu carpeta como DocumentRoot (puerto 8093 para no chocar con otras asignaturas):", cmd: "$ docker run -d --name web4 -p 8093:80 -v \"$(pwd)/sitio:/usr/local/apache2/htdocs\" httpd:2.4" },
            { md: "Compruébalo:", cmd: "$ curl -I http://localhost:8093\n$ curl http://localhost:8093" },
            { md: "Edita `sitio/index.html` sin reiniciar el contenedor y recarga en el navegador. ¿Se actualiza?", cmd: "$ echo '<h1>Náutica Bahía (actualizado)</h1>' > sitio/index.html" },
            { md: "Limpia:", cmd: "$ docker rm -f web4" }
          ],
          esperado: "El `curl -I` devuelve `200 OK` con cabecera `Server: Apache`. Al editar el archivo y recargar, el cambio se ve al instante: el *bind mount* conecta tu carpeta real con el DocumentRoot del contenedor, así que no hace falta reconstruir ni reiniciar nada.",
          comprobar: ["Se ve la página desde el navegador en el puerto 8093", "He comprobado con curl -I que el servidor responde", "He editado el archivo y he visto el cambio sin reiniciar el contenedor"],
          problemas: [["`docker: Error response from daemon: port is already allocated`", "Ya tienes algo escuchando en el 8093. Cambia el primer número del `-p` (por ejemplo, `8094:80`)."], ["La página no se actualiza", "Comprueba que la ruta del `-v` apunta exactamente a tu carpeta `sitio` y que no hay errores de ruta (en Git Bash, `$(pwd)` debe devolver una ruta de Windows válida)."]]
        },
        { t: "abierta", p: "¿Por qué el DocumentRoot es un elemento clave de la seguridad de un servidor web?", modelo: "Porque solo lo que está dentro del DocumentRoot es accesible desde fuera a través de HTTP; cualquier archivo fuera de esa carpeta (configuración, código fuente, backups, credenciales) no se puede pedir directamente, por mucho que esté en el mismo servidor. Por eso nunca se deben colocar dentro del DocumentRoot archivos sensibles ni carpetas que no deban publicarse.", claves: ["Solo lo de dentro del DocumentRoot es accesible por HTTP", "Fuera del DocumentRoot, un archivo no se puede pedir por URL", "No deben meterse ahí credenciales, backups ni código fuente sin compilar"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué es el DocumentRoot?", o: ["El usuario con más permisos del servidor", "La carpeta raíz que publica el servidor web", "El archivo de configuración principal", "El puerto donde escucha el servidor"], c: 1 },
          { p: "¿Qué diferencia hay entre contenido estático y dinámico?", o: ["El estático se genera ejecutando un programa", "El dinámico se genera ejecutando un programa; el estático se envía tal cual está en el disco", "No hay diferencia real", "El dinámico solo existe en servidores Windows"], c: 1 },
          { p: "¿Dónde mirarías primero si una web no carga como esperas?", o: ["En el archivo de log de errores del servidor", "En el router de casa", "En el certificado SSL siempre", "No hay forma de saberlo"], c: 0 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Un servidor web escucha peticiones HTTP y responde. Si lo que pides es un archivo que existe tal cual en el disco (HTML, CSS, una imagen), es **contenido estático**: el servidor lo lee y lo envía. Si hace falta ejecutar un programa para generar la respuesta (PHP, por ejemplo), es **contenido dinámico**.",
            "Todo lo que el servidor publica vive dentro de una carpeta: el **DocumentRoot**. Las URL son relativas a esa carpeta; lo que está fuera no se puede pedir por HTTP, aunque esté en el mismo disco."
          ], otra: "Piensa en el DocumentRoot como el escaparate de una tienda: el cliente solo ve y puede pedir lo que está expuesto en el escaparate (dentro de la carpeta), nunca lo que hay en el almacén de atrás (fuera de ella), aunque los dos estén en el mismo local.", tema: "DocumentRoot, contenido estático y dinámico" },
          { t: "test", p: "El DocumentRoot es `/var/www/html`. ¿Puedes pedir por HTTP el archivo `/etc/apache2/apache2.conf`?", o: ["Sí, cualquier archivo del servidor es accesible", "No, está fuera del DocumentRoot", "Solo si tiene extensión .html", "Solo el usuario administrador"], c: 1 },
          { t: "explica", md: [
            "Para diagnosticar problemas, cada servidor escribe dos logs: el de **acceso** (una línea por petición) y el de **error** (qué ha fallado). `tail -f archivo.log` te deja viéndolo en directo mientras recargas la página en el navegador.",
            "Es la técnica más eficaz para depurar un servidor que no responde como esperas: en vez de adivinar, **miras exactamente qué dice el log en el momento del fallo**."
          ], tema: "los logs de acceso y error de un servidor web" },
          { t: "practica", titulo: "Levanta tu servidor y mira el log en directo", objetivo: "Practicar el flujo real de diagnóstico: cambiar algo, provocar el fallo y leerlo en el log.",
            pasos: [
              { md: "Arranca el contenedor de la práctica de los apuntes (o uno nuevo) y sigue su log en una segunda terminal:", cmd: "$ docker logs -f web4" },
              { md: "Desde otra terminal, pide una página que no existe y observa qué aparece en el log:", cmd: "$ curl -I http://localhost:8093/no-existe.html" }
            ],
            esperado: "En el log de acceso aparece una línea con el código 404 para esa petición: así es como se verían, en un servidor real, los intentos de acceder a páginas inexistentes." }
        ],
        reto: {
          titulo: "Diagnostica un despliegue roto",
          md: [
            "Tu compañero ha desplegado una web y te dice: «funciona en mi ordenador, pero en el servidor me da un error y no sé por qué». Escribe, con tus palabras, el proceso de tres o cuatro pasos que seguirías para averiguarlo (qué mirarías primero, segundo...), sin necesidad de tener el servidor delante.",
          ],
          criterios: ["Mencionas mirar el log de error antes que nada", "Distingues si el problema es de contenido estático o dinámico", "Mencionas comprobar la ruta/DocumentRoot", "El proceso tiene un orden razonable, de lo más probable a lo menos probable"],
          pista: "Empieza siempre por el log de error: casi siempre dice exactamente qué ha fallado (permiso denegado, archivo no encontrado, módulo que falta...).",
          solucion: "Un proceso razonable: 1) mirar el log de error del servidor para ver el mensaje exacto; 2) comprobar que el archivo/carpeta existe donde el servidor espera (DocumentRoot correcto, permisos de lectura); 3) si es contenido dinámico, comprobar que el módulo correspondiente (PHP, por ejemplo) está instalado y activo; 4) reproducir la petición con `curl -I` para ver el código de respuesta exacto."
        },
        cierre: "el servidor web publica lo que hay en el DocumentRoot; estático se envía tal cual, dinámico se ejecuta; y el log de error es tu primera herramienta de diagnóstico."
      }
    },

    /* =====================================================================
       2. VARIOS SITIOS EN UN SERVIDOR: HOSTS VIRTUALES
       ===================================================================== */
    {
      id: "virtual-hosts",
      titulo: "Varios sitios en un servidor: hosts virtuales",
      objetivos: [
        "Explicar por qué hace falta un host virtual para publicar varios sitios en un solo servidor.",
        "Distinguir el host virtual basado en nombre del basado en puerto.",
        "Crear y activar un host virtual en Apache."
      ],
      claves: ["Un servidor, una IP, pero varios sitios web distintos", "Host virtual basado en nombre: la cabecera Host decide qué sitio se sirve", "Host virtual basado en puerto: un sitio por puerto", "ServerName, DocumentRoot y puerto en cada host virtual", "a2ensite / a2dissite en Apache"],
      bloques: [
        { t: "md", md: "Náutica Bahía quiere publicar, en el **mismo servidor**, su web de reservas y un pequeño panel interno de gestión. Comprar un servidor para cada sitio sería un despropósito. La solución es el **host virtual** (*virtual host*): varios sitios web distintos, cada uno con su propio DocumentRoot, servidos desde el mismo servidor y la misma IP." },
        { t: "h", txt: "Cómo sabe el servidor a cuál mandar cada petición" },
        { t: "md", md: [
          "Recuerda de la UT3 que toda petición HTTP lleva una cabecera **`Host`** con el nombre al que se dirige. Es justo lo que usa el servidor para decidir: si llega una petición con `Host: reservas.nauticabahia.es`, la sirve el host virtual de reservas; si llega con `Host: panel.nauticabahia.es`, la sirve el otro. Es el **host virtual basado en nombre**, el más habitual.",
          "Existe otra variante, el **host virtual basado en puerto**: en vez de mirar el nombre, cada sitio escucha en un puerto distinto del mismo servidor (`:8080` para uno, `:8081` para otro). Se usa menos porque obliga a que el usuario escriba el puerto en la URL, pero es más sencilla de entender al principio."
        ] },
        { t: "tabla", cab: ["", "Basado en nombre", "Basado en puerto"], filas: [
          ["**Cómo distingue**", "Cabecera `Host` de la petición", "El puerto al que se conecta"],
          ["**URL del usuario**", "`http://reservas.nauticabahia.es/`", "`http://nauticabahia.es:8081/`"],
          ["**Necesita DNS/hosts**", "Sí, cada nombre debe resolver a la IP del servidor", "No necesariamente"],
          ["**Uso habitual**", "Es el estándar en producción", "Pruebas rápidas o sitios internos"]
        ] },
        { t: "test", p: "Un servidor tiene dos hosts virtuales basados en nombre: uno para `tienda.ejemplo.com` y otro para `blog.ejemplo.com`, los dos en el puerto 80 de la misma IP. Llega una petición con `Host: blog.ejemplo.com`. ¿Qué hace el servidor?", o: ["Da error, porque los dos sitios usan el mismo puerto", "Sirve el host virtual del blog, el único con ese ServerName", "Sirve siempre el primero que encuentra", "Pregunta al cliente cuál quiere"], c: 1, e: "El servidor compara la cabecera Host con el ServerName configurado en cada host virtual y elige el que coincide; por eso puede haber muchos sitios en el mismo puerto y la misma IP." },
        { t: "h", txt: "Un host virtual en Apache" },
        { t: "code", titulo: "/etc/apache2/sites-available/reservas.conf", code: `<VirtualHost *:80>
    ServerName reservas.nauticabahia.es
    DocumentRoot /var/www/reservas
    ErrorLog \${APACHE_LOG_DIR}/reservas-error.log
    CustomLog \${APACHE_LOG_DIR}/reservas-access.log combined
</VirtualHost>` },
        { t: "md", md: "Tres datos imprescindibles en cada host virtual: el **`ServerName`** (el nombre que debe coincidir con la cabecera Host), el **`DocumentRoot`** (su propia carpeta, distinta de la de otros sitios) y, normalmente, sus **propios logs** (para no mezclar los accesos de un sitio con los de otro)." },
        { t: "code", titulo: "Activar el host virtual", code: `$ sudo a2ensite reservas.conf
$ sudo systemctl reload apache2
$ sudo a2dissite reservas.conf   # para desactivarlo, sin borrar el archivo` },
        { t: "ordenar", p: "Ordena los pasos para publicar un segundo sitio en un Apache que ya funciona:", items: ["Crear la carpeta del nuevo DocumentRoot con su contenido", "Crear el archivo de host virtual en sites-available con ServerName y DocumentRoot propios", "Activarlo con a2ensite", "Recargar Apache con systemctl reload apache2"], e: "Primero el contenido, después la configuración que lo describe, después activarla, y por último recargar para que el servidor la lea (reload, no hace falta un restart completo)." },
        { t: "profundiza", titulo: "¿Y si no tengo un dominio real para probarlo?", bloques: [
          { t: "md", md: [
            "Para probar hosts virtuales basados en nombre sin comprar un dominio, se edita el archivo **`hosts`** del propio ordenador que hace las peticiones (en Windows, `C:\\Windows\\System32\\drivers\\etc\\hosts`; en Linux/macOS, `/etc/hosts`). Añadiendo una línea como `127.0.0.1 reservas.local`, ese nombre resuelve a tu propia máquina sin pasar por ningún DNS real.",
            "Es exactamente la técnica que usa el cliente en la práctica de la UT3 cuando apunta un nombre a un servidor que corre en Docker: el archivo `hosts` engaña al sistema para que piense que ese dominio existe y resuelve a la IP que tú decidas, sin tocar ningún servidor DNS."
          ] }
        ] },
        { t: "completar", p: "Completa la línea del host virtual que falta, sabiendo que debe comparar con la cabecera Host:", texto: "<VirtualHost *:80>\n    ___ reservas.nauticabahia.es\n    DocumentRoot /var/www/reservas\n</VirtualHost>", r: [["ServerName"]] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué cabecera usa el host virtual basado en nombre para decidir qué sitio servir?", o: ["User-Agent", "Host", "Content-Type", "Accept"], c: 1 },
          { p: "¿Qué dos datos imprescindibles tiene cada host virtual?", o: ["Usuario y contraseña", "ServerName y DocumentRoot", "IP y MAC", "Solo el puerto"], c: 1 },
          { p: "¿Para qué sirve editar el archivo hosts del propio ordenador?", o: ["Para acelerar la conexión", "Para que un nombre de dominio resuelva a una IP concreta sin usar DNS real, útil en pruebas", "Es obligatorio para cualquier servidor web", "Para cambiar la contraseña del servidor"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Un host virtual permite publicar varios sitios web distintos desde el mismo servidor y la misma IP. El tipo habitual es el **basado en nombre**: el servidor mira la cabecera **Host** de cada petición y la compara con el `ServerName` de cada host virtual configurado.",
            "Cada host virtual necesita su propio `ServerName` y su propio `DocumentRoot`; normalmente también sus propios logs, para no mezclar los accesos de un sitio con los de otro."
          ], otra: "Es como un edificio de oficinas con un solo portal (la IP): el cartero (la petición) lee el nombre de la empresa en el sobre (la cabecera Host) y lo lleva al despacho correcto (el host virtual con ese ServerName), aunque todos compartan la misma puerta de entrada.", tema: "hosts virtuales basados en nombre" },
          { t: "test", p: "¿Qué pasaría si dos hosts virtuales del mismo servidor tuvieran el mismo ServerName?", o: ["Nada, es lo normal", "Apache no podría distinguirlos: solo uno de ellos se serviría realmente, el que encuentre primero", "Se fusionarían en un solo sitio", "Se publicarían los dos a la vez en la misma respuesta"], c: 1 },
          { t: "practica", titulo: "Activar un host virtual nuevo", objetivo: "Crear, activar y comprobar un segundo sitio en el mismo servidor Apache.",
            pasos: [
              { md: "Crea el contenido del nuevo sitio:", cmd: "$ sudo mkdir -p /var/www/panel\n$ echo '<h1>Panel interno</h1>' | sudo tee /var/www/panel/index.html" },
              { md: "Crea el archivo de host virtual (edítalo con tu editor habitual, por ejemplo con nano):", cmd: "$ sudo nano /etc/apache2/sites-available/panel.conf" },
              { md: "Actívalo y recarga Apache:", cmd: "$ sudo a2ensite panel.conf\n$ sudo systemctl reload apache2" },
              { md: "Compruébalo indicando la cabecera Host manualmente con curl (sin necesidad de tener el DNS configurado):", cmd: "$ curl -H \"Host: panel.nauticabahia.es\" http://localhost/" }
            ],
            esperado: "El curl con la cabecera Host forzada devuelve el contenido del host virtual del panel, aunque se pida a localhost: así se puede probar un host virtual basado en nombre sin tocar el DNS ni el archivo hosts." }
        ],
        reto: {
          titulo: "Diseña los hosts virtuales de Náutica Bahía",
          md: [
            "Náutica Bahía quiere publicar en el mismo servidor tres cosas: la web pública de reservas (`www.nauticabahia.es`), un panel interno solo para empleados (`panel.nauticabahia.es`) y una pequeña documentación técnica (`docs.nauticabahia.es`). Describe, para cada una, el ServerName y el DocumentRoot que usarías, y explica por qué conviene que cada una tenga su propio log."
          ],
          criterios: ["Un ServerName distinto y coherente para cada sitio", "Un DocumentRoot distinto para cada sitio (sin solapar carpetas)", "Explicas por qué conviene separar los logs (diagnóstico, no mezclar tráfico de sitios distintos)"],
          pista: "Piensa en carpetas hermanas, como /var/www/reservas, /var/www/panel y /var/www/docs, cada una con su propio contenido.",
          solucion: "Por ejemplo: `www.nauticabahia.es` → `/var/www/reservas`; `panel.nauticabahia.es` → `/var/www/panel`; `docs.nauticabahia.es` → `/var/www/docs`. Separar los logs por sitio permite diagnosticar problemas de uno sin que se mezclen con el tráfico de los demás, y calcular el uso real de cada servicio por separado."
        },
        cierre: "el host virtual basado en nombre usa la cabecera Host para decidir qué sitio servir; cada uno necesita su ServerName y su DocumentRoot propios."
      }
    },

    /* =====================================================================
       3. EJECUTAR PHP EN EL SERVIDOR
       ===================================================================== */
    {
      id: "php-despliegue",
      titulo: "Ejecutar PHP en el servidor",
      objetivos: [
        "Explicar qué hace falta además del servidor web para ejecutar PHP.",
        "Distinguir mod_php de PHP-FPM.",
        "Aplicar permisos y buenas prácticas básicas al desplegar una aplicación PHP."
      ],
      claves: ["Apache no entiende PHP por sí mismo: necesita un intérprete", "mod_php: el intérprete vive dentro del propio Apache", "PHP-FPM: proceso aparte que Apache o Nginx consultan", "Permisos: el servidor necesita leer los archivos, pero no todo debe ser escribible", "La configuración sensible (contraseñas, claves) no va en el DocumentRoot"],
      bloques: [
        { t: "md", md: "Un Apache recién instalado sabe servir HTML, CSS e imágenes, pero **no sabe ejecutar PHP** por sí mismo: si pides un archivo `.php` tal cual, lo más probable es que el navegador te ofrezca descargarlo, porque Apache lo trata como un archivo de texto cualquiera. Hace falta añadir un **intérprete de PHP**." },
        { t: "h", txt: "Dos formas de añadir PHP" },
        { t: "tabla", cab: ["", "mod_php", "PHP-FPM"], filas: [
          ["**Dónde vive el intérprete**", "Dentro del propio proceso de Apache, como un módulo.", "En procesos aparte (*FastCGI Process Manager*), independientes del servidor web."],
          ["**Con qué servidores funciona**", "Solo con Apache.", "Con Apache y con Nginx (que no tiene módulos PHP propios)."],
          ["**Ventaja**", "Sencillo de configurar.", "Más eficiente y aísla mejor PHP del servidor web; si PHP se cae, Apache/Nginx sigue vivo."],
          ["**Uso habitual hoy**", "Entornos sencillos o de aprendizaje.", "La opción recomendada en producción."]
        ] },
        { t: "idea", md: "Con **Nginx**, que no tiene mod_php, la única opción es **PHP-FPM**: Nginx recibe la petición y, si es un `.php`, la reenvía al proceso PHP-FPM por un socket o un puerto, espera el resultado y lo devuelve al cliente. Es el mismo patrón de *proxy inverso* que ya conoces de la UT3, aplicado a PHP en vez de a Tomcat." },
        { t: "test", p: "Quieres servir una aplicación PHP con Nginx. ¿Qué necesitas obligatoriamente?", o: ["mod_php, igual que en Apache", "PHP-FPM, porque Nginx no puede ejecutar módulos PHP", "Nada especial, Nginx ejecuta PHP de forma nativa", "Cambiar la aplicación a otro lenguaje"], c: 1, e: "Nginx no tiene arquitectura de módulos como Apache, así que la ejecución de PHP siempre pasa por un proceso aparte: PHP-FPM." },
        { t: "h", txt: "Permisos: ni demasiado cerrado ni demasiado abierto" },
        { t: "md", md: "El usuario con el que corre el servidor web (en Ubuntu, suele ser `www-data`) necesita poder **leer** los archivos de la aplicación, y a veces **escribir** en carpetas concretas (subidas de archivos, cachés, logs de la propia aplicación). El error habitual es irse a un extremo: o todo es de lectura y la aplicación no puede guardar nada, o se da permiso de escritura a todo el DocumentRoot «para que funcione», lo que es un riesgo de seguridad serio." },
        { t: "cuidado", md: "Dar permisos de escritura a **todo** el DocumentRoot (algo como `chmod -R 777`) es uno de los errores de despliegue más comunes y más peligrosos: si alguien consigue subir un archivo ejecutable a una carpeta con permiso de escritura y esa carpeta es servida por el servidor web, puede llegar a ejecutar código en tu servidor. Da permiso de escritura **solo** a las carpetas concretas que de verdad lo necesitan (por ejemplo `uploads/` o `cache/`), nunca a todo el proyecto." },
        { t: "relacionar", p: "¿Dónde debería ir cada cosa al desplegar una aplicación PHP?", pares: [
          ["El código fuente de la aplicación", "Dentro del DocumentRoot, de solo lectura para el servidor"],
          ["Las contraseñas de la base de datos", "Fuera del DocumentRoot, en variables de entorno o un archivo no accesible por HTTP"],
          ["La carpeta de subidas de los usuarios", "Dentro del DocumentRoot, con permiso de escritura solo para esa carpeta"]
        ] },
        { t: "profundiza", titulo: "¿Por qué no se pueden poner las contraseñas directamente en el código PHP?", bloques: [
          { t: "md", md: [
            "Técnicamente se puede, y de hecho mucha gente empieza así: `$password = \"Nautica2026!\";` dentro de un archivo PHP. El problema aparece en el momento en que ese código se sube a un repositorio Git (como hiciste en la UT1): la contraseña queda **en el historial para siempre**, aunque luego se borre de la última versión, y cualquiera con acceso al repositorio puede verla.",
            "La alternativa estándar es leer la contraseña de una **variable de entorno** (`getenv('DB_PASSWORD')` en PHP) que se define fuera del código, en la configuración del servidor o en un archivo `.env` que **nunca** se sube a Git (se excluye con `.gitignore`, igual que viste con Docker Compose en la UT2). El código es el mismo en todos los entornos; lo que cambia es de dónde saca el valor en cada uno."
          ] }
        ] },
        { t: "abierta", p: "Un compañero ha desplegado su aplicación PHP dando permiso de escritura a todo el DocumentRoot «porque si no, no me funcionaba nada». Explícale qué está mal en ese razonamiento y qué haría falta cambiar.", modelo: "Dar permiso de escritura a todo el DocumentRoot es peligroso porque cualquier carpeta accesible por HTTP con permiso de escritura es un posible punto de entrada para subir y ejecutar código no deseado. El síntoma de «no me funcionaba nada» normalmente viene de que una o dos carpetas concretas (subidas, caché, logs) necesitan escritura y el resto no; la solución correcta es identificar exactamente esas carpetas y darles permiso solo a ellas, dejando el resto del código de solo lectura para el servidor.", claves: ["Identifica el riesgo de seguridad de 777 en todo el DocumentRoot", "Explica que el problema real es más concreto (carpetas específicas)", "Propone dar permisos solo a las carpetas que de verdad necesitan escritura"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Puede Apache ejecutar PHP recién instalado, sin nada más?", o: ["Sí, siempre", "No, necesita un intérprete de PHP (mod_php o PHP-FPM)", "Solo si el archivo se llama index.php", "Solo con Nginx"], c: 1 },
          { p: "¿Qué opción de ejecución de PHP funciona tanto con Apache como con Nginx?", o: ["mod_php", "PHP-FPM", "Ninguna, cada servidor necesita la suya exclusiva", "mod_nginx"], c: 1 },
          { p: "¿Dónde deberían ir las contraseñas de una aplicación, en vez de escritas directamente en el código?", o: ["En un comentario del código, bien visible", "En variables de entorno o un archivo excluido de Git", "En el README del proyecto", "No importa, si el repositorio es privado"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Apache no sabe ejecutar PHP por sí mismo: hace falta un intérprete. Hay dos formas: **mod_php** (el intérprete vive dentro del propio Apache; sencillo, pero solo para Apache) y **PHP-FPM** (procesos aparte, independientes del servidor web; funciona con Apache y con Nginx, y es la opción recomendada en producción).",
            "Con Nginx, que no tiene módulos PHP propios, PHP-FPM es la **única** opción: Nginx recibe la petición y, si es dinámica, la reenvía al proceso PHP-FPM, igual que vimos con el proxy inverso de la UT3."
          ], otra: "Piénsalo como un restaurante: Apache (o Nginx) es el camarero que atiende al cliente en la puerta. mod_php es como si el propio camarero también cocinara: rápido de montar, pero si se complica la cocina, se resiente la atención. PHP-FPM es tener un cocinero aparte en la cocina: el camarero le pasa el pedido, el cocinero lo prepara, y si la cocina tiene un problema, el camarero sigue atendiendo en la puerta.", tema: "mod_php frente a PHP-FPM" },
          { t: "test", p: "¿Qué pasa si un archivo .php se pide a un Apache sin ningún intérprete de PHP instalado?", o: ["Se ejecuta igualmente, más lento", "El servidor lo trata como texto plano o lo ofrece para descargar, sin ejecutarlo", "Devuelve siempre un 500", "Apache lo convierte automáticamente a HTML"], c: 1 },
          { t: "explica", md: [
            "El usuario del servidor web necesita poder leer los archivos de la aplicación, y solo escribir en las carpetas concretas que de verdad lo necesitan (subidas, caché). Dar permiso de escritura a todo el DocumentRoot es uno de los fallos de seguridad más comunes al desplegar.",
            "Y las contraseñas y claves nunca van escritas en el código que se sube a Git: se leen de variables de entorno o de un archivo excluido explícitamente con `.gitignore`."
          ], tema: "permisos de archivos y dónde van las contraseñas" },
          { t: "abierta", p: "Con tus palabras: ¿por qué PHP-FPM está más recomendado que mod_php en producción, aunque mod_php sea más sencillo de configurar?", modelo: "Porque PHP-FPM aísla el intérprete de PHP del propio servidor web en procesos aparte: si PHP se bloquea o se desborda, el servidor web (Apache o Nginx) sigue respondiendo, mientras que con mod_php un problema en PHP puede afectar directamente al proceso del servidor. Además, PHP-FPM funciona con Nginx y permite ajustar el número de procesos PHP de forma independiente al servidor web, lo que da más control en producción.", claves: ["PHP-FPM aísla PHP del servidor web en procesos aparte", "Si PHP falla, el servidor web puede seguir respondiendo", "PHP-FPM funciona también con Nginx, mod_php no"] }
        ],
        reto: {
          titulo: "Revisa un despliegue PHP antes de entregarlo",
          md: [
            "Te entregan una aplicación PHP para desplegar con esta nota del desarrollador: «he puesto la contraseña de la base de datos directamente en `config.php` para no complicarme, y le he dado `chmod -R 777` a toda la carpeta porque si no me daba error de permisos en algún sitio». Escribe qué cambiarías antes de poner esto en producción, y por qué."
          ],
          criterios: ["Identifica el problema de la contraseña en el código", "Identifica el problema de 777 en todo el DocumentRoot", "Propone una alternativa concreta para cada uno (variable de entorno / permisos solo donde haga falta)"],
          pista: "No basta con decir «está mal»: para cada problema, di exactamente qué harías en su lugar.",
          solucion: "La contraseña debería leerse de una variable de entorno o de un archivo `.env` excluido de Git, no estar escrita en `config.php`. El `chmod -R 777` debería sustituirse por permisos de lectura para el servidor en todo el código, y permiso de escritura **solo** en las carpetas concretas que realmente lo necesiten (por ejemplo `uploads/`), averiguando primero cuál es exactamente la carpeta que daba el error de permisos en vez de abrir todo el proyecto."
        },
        cierre: "Apache necesita un intérprete para ejecutar PHP (mod_php o, mejor, PHP-FPM); da permisos de escritura solo donde haga falta, y las contraseñas nunca van en el código."
      }
    },

    /* =====================================================================
       4. DESPLEGAR EN UNA PLATAFORMA REAL (RENDER)
       ===================================================================== */
    {
      id: "paas-render",
      titulo: "Desplegar en una plataforma real: PaaS",
      objetivos: [
        "Explicar qué es una PaaS y qué resuelve frente a configurar un servidor a mano.",
        "Describir el proceso de desplegar una aplicación PHP MVC en Render.",
        "Aplicar una lista de comprobación antes de dar por terminado un despliegue."
      ],
      claves: ["PaaS (Platform as a Service): la plataforma gestiona el servidor, tú entregas tu código", "Build command y start command", "Variables de entorno en el panel de la plataforma, no en el código", "HTTPS automático en la mayoría de las PaaS modernas", "Checklist final: probar, revisar logs, revisar seguridad"],
      bloques: [
        { t: "md", md: "Todo lo anterior de esta unidad (Apache, hosts virtuales, PHP-FPM, permisos) es exactamente lo que hace, por debajo, una **PaaS** (*Platform as a Service*) cuando le entregas tu código: la plataforma instala el servidor, lo configura y lo mantiene; tú solo te ocupas de tu aplicación. Es el enfoque que vas a usar en la práctica evaluable de esta unidad, desplegando una aplicación **PHP con patrón MVC** en **Render**." },
        { t: "h", txt: "Qué necesita saber la plataforma de tu aplicación" },
        { t: "tabla", cab: ["Dato", "Para qué lo usa la plataforma"], filas: [
          ["**Build command**", "El comando que prepara tu aplicación antes de arrancarla (instalar dependencias, por ejemplo con Composer si usas librerías PHP)."],
          ["**Start command**", "El comando que arranca tu aplicación una vez construida."],
          ["**Variables de entorno**", "Configuración que cambia según el entorno (contraseñas, claves, URLs de servicios externos), sin tocar el código."],
          ["**Puerto**", "La plataforma suele indicar en una variable de entorno el puerto en el que tu aplicación debe escuchar; no lo elige tu código a su gusto."]
        ] },
        { t: "idea", md: "La gran ventaja de una PaaS frente a configurar un servidor a mano es que **no tienes que tocar Apache, hosts virtuales ni PHP-FPM**: la plataforma ya lo tiene resuelto. A cambio, tienes menos control fino. Para este módulo, entender ambos mundos (el manual, de las secciones anteriores, y el de PaaS) te da una base sólida para cualquiera de los dos que encuentres en un trabajo real." },
        { t: "h", txt: "El proceso en Render, paso a paso" },
        { t: "md", md: [
          "1. Tu código vive en un **repositorio Git** (GitHub), igual que en la UT1: la plataforma se conecta a ese repositorio y despliega desde ahí.",
          "2. En el panel de Render, creas un nuevo **servicio web**, apuntando a tu repositorio.",
          "3. Configuras el **build command** y el **start command** según tu aplicación.",
          "4. Añades las **variables de entorno** que tu aplicación necesite (por ejemplo, la cadena de conexión a la base de datos), nunca escritas en el código.",
          "5. Render construye y arranca tu aplicación, y te da una URL pública con **HTTPS ya configurado automáticamente** — no tienes que gestionar certificados tú mismo, a diferencia de un servidor propio."
        ] },
        { t: "test", p: "¿Por qué las variables de entorno se configuran en el panel de Render y no se escriben en el código de la aplicación?", o: ["Porque Render no admite archivos de configuración", "Para que el mismo código funcione en distintos entornos sin modificarlo, y para no exponer datos sensibles en el repositorio", "Porque PHP no permite usar variables de entorno", "Es solo una preferencia estética"], c: 1, e: "Es la misma idea que viste con Docker Compose y con las contraseñas en PHP: separar el código (que no cambia) de la configuración (que sí cambia según el entorno), y mantener los secretos fuera del repositorio." },
        { t: "practica", titulo: "Checklist antes de entregar un despliegue en Render", objetivo: "Comprobar de forma sistemática que un despliegue está realmente listo, no solo que \"carga la página\".",
          antes: "Tu aplicación PHP MVC ya desplegada en Render (práctica evaluable de la unidad).",
          pasos: [
            { md: "Abre la URL pública que te da Render y navega por las páginas principales de tu aplicación, no solo la de inicio." },
            { md: "Revisa los **logs** del servicio en el panel de Render: ¿aparece algún error o advertencia al arrancar o al navegar?" },
            { md: "Comprueba que la URL pública usa **HTTPS** (candado en el navegador) y que no hay ningún dato sensible visible en el código fuente de las páginas (clic derecho → Ver código fuente)." },
            { md: "Comprueba que ninguna contraseña ni clave aparece en tu repositorio de GitHub (búscalas en el propio GitHub, en la pestaña de búsqueda del código)." }
          ],
          esperado: "La aplicación navega sin errores en los logs, la URL es HTTPS y no hay secretos visibles ni en el código fuente de las páginas ni en el repositorio.",
          comprobar: ["He navegado por varias páginas, no solo la de inicio", "He revisado los logs de Render buscando errores", "He comprobado que la URL es HTTPS", "He comprobado que no hay contraseñas en el repositorio de GitHub"],
          problemas: [["La aplicación carga pero falla al navegar a otra página", "Revisa los logs: casi siempre el error exacto (ruta no encontrada, variable de entorno que falta) aparece ahí."], ["No sé si he subido una contraseña por error", "Usa la búsqueda de código de GitHub dentro de tu repositorio con palabras como \"password\" o \"contraseña\" para comprobarlo."]]
        },
        { t: "profundiza", titulo: "Si algo tan automático como Render ya hace todo esto, ¿por qué aprender a hacerlo a mano?", bloques: [
          { t: "md", md: [
            "Porque una PaaS como Render es, por debajo, exactamente lo que has visto en esta unidad: un servidor web, hosts virtuales (o su equivalente interno) y un intérprete de PHP, todo automatizado. Cuando algo falla de una forma que la plataforma no explica bien, o cuando el trabajo real es administrar servidores propios de una empresa (no todas las empresas usan PaaS, sobre todo las que ya tienen su propia infraestructura), **entender qué pasa por debajo es lo que te permite diagnosticar y no quedarte bloqueado**.",
            "Es la misma relación que hay entre saber conducir con cambio automático y entender cómo funciona un motor: el automático es más cómodo el 95% de las veces, pero cuando pasa algo raro, quien entiende el motor sale antes del apuro."
          ] }
        ] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué es una PaaS?", o: ["Un lenguaje de programación", "Una plataforma que gestiona el servidor por ti; tú entregas tu código", "Un tipo de base de datos", "Un protocolo de red"], c: 1 },
          { p: "¿Dónde deben ir las contraseñas al desplegar en una PaaS como Render?", o: ["Escritas en el código de la aplicación", "En variables de entorno configuradas en el panel de la plataforma", "En un comentario del repositorio", "No hace falta protegerlas si el repositorio es privado"], c: 1 },
          { p: "¿Qué deberías revisar en el panel de Render si tu aplicación se comporta de forma rara?", o: ["Los logs del servicio", "El contrato del hosting", "Nada, Render no da esa información", "El historial de pagos"], c: 0 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Una PaaS (*Platform as a Service*) hace, por debajo, exactamente lo que has visto en esta unidad de forma manual: instala y configura un servidor web y el intérprete que haga falta. Tú solo entregas tu código y la configuración (build command, start command, variables de entorno), y la plataforma se encarga del resto.",
            "La URL pública que te da suele tener **HTTPS ya configurado**, sin que tengas que gestionar certificados tú."
          ], otra: "Es como la diferencia entre montarte tú el mueble de IKEA (servidor propio: tú atornillas cada pieza, pero decides exactamente cómo) y comprarlo ya montado (PaaS: llega listo, pero no eliges cómo está atornillado por dentro).", tema: "qué es una PaaS y qué necesita de tu aplicación" },
          { t: "test", p: "¿Qué comando le dice a la plataforma cómo preparar tu aplicación antes de arrancarla (por ejemplo, instalar dependencias)?", o: ["Start command", "Build command", "Deploy command", "Run command"], c: 1 },
          { t: "abierta", p: "Después de desplegar tu aplicación en Render, ¿qué comprobarías antes de considerar el despliegue terminado, además de que cargue la página de inicio?", modelo: "Navegaría por varias páginas de la aplicación, no solo la de inicio, para comprobar que las rutas internas funcionan. Revisaría los logs del servicio en Render buscando errores o advertencias. Comprobaría que la URL usa HTTPS. Y comprobaría, tanto en el código fuente de las páginas como en el propio repositorio de GitHub, que no hay ninguna contraseña ni clave visible.", claves: ["Navegar por más de una página", "Revisar los logs del servicio", "Comprobar HTTPS", "Comprobar que no hay secretos expuestos (ni en el código fuente ni en el repositorio)"] }
        ],
        reto: {
          titulo: "Redacta el checklist final de tu práctica evaluable",
          md: [
            "Vas a entregar tu práctica evaluable de despliegue en Render. Redacta tu propio checklist de 5 puntos que marcarías antes de dar por terminada la entrega, basándote en todo lo visto en esta unidad (servidor web, permisos, variables de entorno, PaaS)."
          ],
          criterios: ["Al menos un punto sobre comprobar que la aplicación funciona de verdad (no solo la portada)", "Al menos un punto sobre seguridad (secretos, permisos o similar)", "Al menos un punto sobre revisar logs o algún tipo de diagnóstico", "Los 5 puntos son concretos, no genéricos ('que funcione bien')"],
          pista: "Repasa la práctica de checklist de los apuntes de esta sección: puedes adaptarla, pero hazla tuya y específica de tu aplicación.",
          solucion: "Un checklist razonable: 1) la aplicación responde en la URL pública con HTTPS; 2) se ha navegado por todas las rutas principales, no solo la portada; 3) no hay contraseñas ni claves ni en el código ni en el repositorio de GitHub; 4) los logs de Render no muestran errores al arrancar ni al navegar; 5) las variables de entorno necesarias están configuradas en el panel, no en el código."
        },
        cierre: "una PaaS automatiza lo que hiciste a mano en esta unidad (servidor, permisos, configuración); las variables de entorno sustituyen a las contraseñas en el código, y un despliegue no está terminado hasta comprobar logs, seguridad y navegación real, no solo la portada."
      }
    }
  ],

  cuestionario: [
    /* p: pregunta · o: opciones · c: índice de la correcta (empieza en 0) · e: explicación · s: sección para repasar */
    { s: "servidor-web", p: "¿Qué es el DocumentRoot de un servidor web?", o: ["El usuario administrador del servidor", "La carpeta raíz que el servidor publica por HTTP", "El archivo de log principal", "El puerto de escucha"], c: 1 },
    { s: "servidor-web", p: "Un archivo está fuera del DocumentRoot. ¿Se puede pedir por HTTP?", o: ["Sí, siempre", "No, por definición no es accesible por esa vía", "Solo si tiene permisos 777", "Solo los archivos .html"], c: 1 },
    { s: "servidor-web", p: "¿Qué diferencia hay entre contenido estático y dinámico?", o: ["El dinámico se lee directamente del disco", "El estático se envía tal cual; el dinámico se genera ejecutando un programa", "No hay diferencia práctica", "El dinámico solo existe en Nginx"], c: 1 },
    { s: "servidor-web", p: "¿Cuál es la primera herramienta de diagnóstico ante un servidor que no responde como se espera?", o: ["Reinstalar el sistema operativo", "El log de error del servidor", "Cambiar de servidor web", "Reiniciar el router"], c: 1 },
    { s: "servidor-web", p: "¿Qué comando arranca y habilita Apache para que se inicie también al arrancar el sistema?", o: ["systemctl start apache2", "systemctl enable --now apache2", "apt install apache2", "a2ensite apache2"], c: 1 },
    { s: "virtual-hosts", p: "¿Qué cabecera HTTP usa un host virtual basado en nombre para decidir qué sitio servir?", o: ["Host", "User-Agent", "Referer", "Accept-Language"], c: 0 },
    { s: "virtual-hosts", p: "¿Qué dos datos son imprescindibles en la configuración de un host virtual?", o: ["Usuario y contraseña del servidor", "ServerName y DocumentRoot", "IP pública y MAC", "Certificado y clave privada, siempre"], c: 1 },
    { s: "virtual-hosts", p: "¿Qué comando activa un host virtual ya creado en Apache (Ubuntu/Debian)?", o: ["a2ensite", "a2dissite", "systemctl enable", "apt activate"], c: 0 },
    { s: "virtual-hosts", p: "¿Para qué sirve editar el archivo hosts del propio ordenador?", o: ["Para acelerar la navegación en general", "Para que un nombre resuelva a una IP concreta sin pasar por DNS real, útil en pruebas", "Es obligatorio en cualquier servidor web", "Para cambiar la IP pública del servidor"], c: 1 },
    { s: "virtual-hosts", p: "Dos hosts virtuales basados en nombre comparten el mismo puerto y la misma IP. ¿Es correcto?", o: ["No, es imposible", "Sí, es justamente el caso normal de este tipo de host virtual", "Solo si uno de ellos usa HTTPS", "Solo en Nginx, no en Apache"], c: 1 },
    { s: "virtual-hosts", p: "¿Qué ventaja tiene separar los logs de cada host virtual?", o: ["Ninguna, es solo una costumbre", "Permite diagnosticar y medir cada sitio sin mezclar su tráfico con el de otros", "Hace que el servidor arranque más rápido", "Es obligatorio por ley"], c: 1 },
    { s: "php-despliegue", p: "¿Puede Apache ejecutar archivos .php recién instalado, sin ningún módulo adicional?", o: ["Sí, de forma nativa", "No, necesita un intérprete de PHP", "Solo si el archivo se llama index.php", "Solo con permisos 777"], c: 1 },
    { s: "php-despliegue", p: "¿Qué forma de ejecutar PHP funciona tanto con Apache como con Nginx?", o: ["mod_php", "PHP-FPM", "mod_nginx", "Ninguna de las dos funciona con Nginx"], c: 1 },
    { s: "php-despliegue", p: "¿Por qué dar chmod -R 777 a todo el DocumentRoot es una mala práctica?", o: ["Porque ralentiza el servidor siempre", "Porque abre la posibilidad de que se suba y ejecute código no deseado en cualquier carpeta", "Porque Apache no lo permite", "No lo es, es la forma recomendada"], c: 1 },
    { s: "php-despliegue", p: "¿Dónde deberían leerse las contraseñas de una aplicación, en vez de escribirlas en el código?", o: ["En un archivo README visible", "En variables de entorno o un archivo excluido de Git", "En un comentario del propio código", "Da igual si el repositorio es privado"], c: 1 },
    { s: "php-despliegue", p: "¿Qué carpetas deberían tener permiso de escritura para el servidor web?", o: ["Todo el DocumentRoot, por si acaso", "Solo las concretas que de verdad lo necesiten (subidas, caché...)", "Ninguna, nunca", "Solo la carpeta raíz del sistema"], c: 1 },
    { s: "paas-render", p: "¿Qué es una PaaS?", o: ["Un lenguaje de programación para la web", "Una plataforma que gestiona el servidor por ti, a partir de tu código", "Un protocolo de transferencia de archivos", "Un tipo de base de datos"], c: 1 },
    { s: "paas-render", p: "¿Qué comando le dice a la plataforma cómo preparar la aplicación antes de arrancarla?", o: ["Start command", "Build command", "Deploy command", "Init command"], c: 1 },
    { s: "paas-render", p: "¿Dónde se configuran las variables de entorno de una aplicación desplegada en Render?", o: ["En el código de la aplicación", "En el panel de la plataforma", "En el navegador del usuario", "No se pueden configurar"], c: 1 },
    { s: "paas-render", p: "¿Qué suele dar automáticamente una PaaS como Render en la URL pública, sin que tengas que configurarlo tú?", o: ["HTTPS", "Una base de datos gratuita ilimitada", "Un dominio .com gratuito para siempre", "Acceso root al servidor"], c: 0 },
    { s: "paas-render", p: "Además de comprobar que carga la página de inicio, ¿qué deberías revisar antes de dar por terminado un despliegue?", o: ["Nada más, si carga la portada ya está listo", "Los logs, que no haya secretos expuestos, y navegar por otras páginas de la aplicación", "Solo el precio del plan de hosting", "Solo el nombre de dominio"], c: 1 }
  ]
});
