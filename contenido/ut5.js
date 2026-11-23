/*
 * UT5 · Servidores de transferencia de archivos
 * Contenido de la unidad. Cómo editarlo: ver GUIA_PROFESOR.md
 */
DAW.unidad({
  id: "ut5",
  secciones: [

    /* =====================================================================
       1. FTP, FTPS Y SFTP: TRES SIGLAS QUE NO SON LO MISMO
       ===================================================================== */
    {
      id: "protocolos",
      titulo: "FTP, FTPS y SFTP: tres siglas que no son lo mismo",
      objetivos: [
        "Explicar para qué sirve un servidor de transferencia de archivos.",
        "Distinguir FTP, FTPS y SFTP.",
        "Justificar por qué FTP en claro no debería usarse hoy en día."
      ],
      claves: ["Transferencia de archivos: subir/bajar archivos a un servidor, sin pasar por una aplicación web", "FTP: protocolo antiguo, en texto claro, sin cifrar", "FTPS: FTP sobre TLS (cifrado añadido al protocolo antiguo)", "SFTP: protocolo distinto, sobre SSH, cifrado desde el diseño", "Puerto 21 (FTP/FTPS control), puerto 22 (SSH/SFTP)"],
      bloques: [
        { t: "md", md: [
          "Hasta ahora has desplegado aplicaciones que se publican con HTTP. Pero hay otra necesidad muy habitual en una empresa como Náutica Bahía: que alguien (el diseñador, el community manager, un proveedor) **suba o baje archivos** a un servidor sin pasar por ninguna aplicación web — fotos de los kayaks, copias de seguridad, documentos. Para eso existen los **servidores de transferencia de archivos**.",
          "El nombre histórico de este servicio es **FTP** (*File Transfer Protocol*), y es tan antiguo como la propia web. El problema es que FTP se diseñó en los años 70, cuando nadie pensaba en seguridad: **viaja todo en texto claro**, usuario y contraseña incluidos."
        ] },
        { t: "cuidado", md: "Con **FTP** puro, cualquiera que intercepte el tráfico de la red (por ejemplo, en una wifi pública) puede leer el usuario y la contraseña tal cual, sin ningún cifrado. Por eso **no se debe usar FTP en claro para nada que importe** hoy en día. Lo ves en esta unidad para que lo reconozcas y sepas explicar por qué se sustituye, no para que lo despliegues en producción." },
        { t: "h", txt: "Las dos alternativas seguras" },
        { t: "tabla", cab: ["", "FTPS", "SFTP"], filas: [
          ["**Qué es**", "El mismo protocolo FTP, añadiéndole cifrado TLS por encima.", "Un protocolo distinto, que viaja **dentro** de una conexión SSH."],
          ["**Puerto**", "21 para control (igual que FTP), más un cifrado TLS añadido.", "22, el mismo que usa SSH."],
          ["**Relación con FTP**", "Es FTP «parcheado» con seguridad.", "No tiene relación técnica con FTP, solo el parecido en el nombre."],
          ["**Uso hoy**", "Todavía se ve en algunos entornos heredados.", "La opción más recomendada y la más sencilla de asegurar."]
        ] },
        { t: "idea", md: "Es un error muy común pensar que SFTP es «FTP con una S de seguro», como FTPS. **No lo es**: SFTP (*SSH File Transfer Protocol*) es un protocolo completamente distinto que corre sobre SSH, el mismo programa que usarías para conectarte por terminal a un servidor remoto. Si un servidor ya tiene SSH funcionando (algo muy habitual), activar SFTP es casi inmediato." },
        { t: "test", p: "¿Qué protocolo de transferencia de archivos NO tiene relación técnica directa con FTP, aunque se parezca en el nombre?", o: ["FTPS", "SFTP", "FTP activo", "FTP pasivo"], c: 1, e: "FTPS es FTP con TLS añadido: sigue siendo FTP por debajo. SFTP es un protocolo distinto que viaja sobre SSH; solo coincide en el nombre y en que ambos sirven para transferir archivos." },
        { t: "relacionar", p: "Relaciona cada protocolo con su descripción:", pares: [
          ["FTP", "Protocolo original, sin ningún cifrado"],
          ["FTPS", "FTP con una capa de cifrado TLS añadida"],
          ["SFTP", "Protocolo distinto, que viaja dentro de una conexión SSH"]
        ] },
        { t: "profundiza", titulo: "¿Por qué FTP necesita dos conexiones (control y datos) y SFTP no?", bloques: [
          { t: "md", md: [
            "FTP se diseñó con una conexión de **control** (puerto 21, donde se envían los comandos y las credenciales) separada de la conexión de **datos** (donde viaja el contenido del archivo). Esto obliga a abrir un segundo puerto para cada transferencia, y es la razón por la que FTP se complica mucho al pasar por cortafuegos o traducción de direcciones (NAT): existen dos variantes, **activo** (el cliente abre el puerto de datos) y **pasivo** (el servidor lo abre, más compatible con los cortafuegos de hoy), precisamente para intentar resolver ese problema.",
            "**SFTP**, al viajar dentro de una única conexión SSH, no tiene ese problema: todo (autenticación, comandos y datos) va por el mismo canal cifrado, en el mismo puerto. Es una de las razones prácticas, además de la seguridad, por las que hoy se prefiere SFTP: es más sencillo de configurar detrás de cortafuegos y routers con NAT."
          ] }
        ] },
        { t: "abierta", p: "Un proveedor te pide acceso FTP (sin TLS) para subir archivos a tu servidor. ¿Qué le responderías y qué alternativa le propondrías?", modelo: "Le explicaría que FTP sin cifrar envía usuario y contraseña en texto claro, por lo que cualquiera que intercepte la conexión podría robar esas credenciales, y que no es una práctica aceptable. Le propondría usar SFTP (si el servidor ya tiene SSH, es sencillo de activar) o, si necesita mantener el flujo de trabajo FTP por algún motivo concreto, al menos FTPS, que añade cifrado al mismo protocolo que ya conoce.", claves: ["Explica el riesgo de FTP en claro (credenciales interceptables)", "Propone SFTP como alternativa recomendada", "Menciona FTPS como alternativa si hace falta mantener el flujo FTP"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿FTP viaja cifrado por defecto?", o: ["Sí, siempre", "No, viaja en texto claro, incluidas las credenciales", "Solo el usuario, no la contraseña", "Solo si el archivo pesa menos de 1 MB"], c: 1 },
          { p: "¿SFTP es FTP con una S de 'seguro' añadida al mismo protocolo?", o: ["Sí, es exactamente lo mismo con cifrado", "No, es un protocolo distinto que viaja sobre SSH", "Sí, pero solo en Linux", "No existe tal protocolo"], c: 1 },
          { p: "¿Qué puerto usa típicamente SFTP?", o: ["21", "22, el mismo que SSH", "80", "443"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Un servidor de transferencia de archivos permite subir y bajar archivos sin pasar por una aplicación web. El protocolo clásico, **FTP**, viaja en texto claro: credenciales y contenido, sin cifrar. Por eso hoy se usan sus dos sucesores seguros:",
            "- **FTPS**: el mismo FTP, con una capa de cifrado TLS añadida por encima.\n- **SFTP**: un protocolo distinto, que viaja dentro de una conexión SSH (puerto 22); no tiene relación técnica con FTP, solo coincide el nombre."
          ], otra: "FTP es como enviar una postal: todo el mundo que la maneje por el camino puede leerla. FTPS es meter esa misma postal dentro de un sobre cerrado. Y SFTP ni siquiera usa postales: es como hacer una llamada telefónica cifrada (SSH) y dictar el contenido por ahí, un canal completamente distinto desde el principio.", tema: "FTP, FTPS y SFTP" },
          { t: "test", p: "Un servidor ya tiene SSH funcionando para que los administradores se conecten por terminal. ¿Qué implica esto para activar SFTP?", o: ["Nada, son servicios completamente independientes que no se relacionan", "Que activar SFTP suele ser casi inmediato, porque viaja sobre el mismo SSH", "Que hay que desactivar SSH primero", "Que FTP se activa automáticamente también"], c: 1 },
          { t: "abierta", p: "Explica con tus palabras por qué FTP en texto claro es un riesgo de seguridad concreto, no solo 'una mala práctica' en abstracto.", modelo: "Porque cualquiera que pueda interceptar el tráfico de red entre el cliente y el servidor (por ejemplo, en una red wifi compartida o un punto intermedio de la red) puede leer directamente el usuario y la contraseña, ya que no van cifrados. Eso significa que un atacante no necesita 'romper' ninguna protección: simplemente lee el tráfico tal cual circula.", claves: ["Menciona la interceptación del tráfico de red", "Explica que las credenciales van sin cifrar, legibles tal cual", "No hace falta 'romper' nada, solo interceptar y leer"] }
        ],
        reto: {
          titulo: "Explícaselo a alguien que insiste en usar FTP",
          md: [
            "Un compañero de prácticas te dice: «da igual, FTP es más sencillo y lo llevo usando toda la vida, además mi servidor está en una red privada, no hace falta cifrar nada». Redacta una respuesta de 3 o 4 frases, sin tecnicismos innecesarios, que le convenza o al menos le haga reconsiderarlo."
          ],
          criterios: ["No te limitas a decir 'está mal', explicas el riesgo concreto", "Abordas específicamente el argumento de 'está en una red privada' (las redes privadas también pueden ser interceptadas, y no siempre son tan privadas como se cree)", "Propones una alternativa concreta (SFTP) sin complicarle mucho la vida"],
          pista: "El argumento de «red privada, no hace falta cifrar» es muy común y muy débil: piensa en quién más usa esa misma red (otros dispositivos, otros usuarios, un posible atacante que ya haya entrado a un solo equipo de esa red).",
          solucion: "Una respuesta razonable: «Aunque esté en una red privada, cualquier dispositivo de esa misma red (o uno que consiga entrar) podría ver tu contraseña sin cifrar, porque FTP la envía tal cual. Si tu servidor ya tiene SSH, activar SFTP es casi tan sencillo como FTP y resuelve el problema del todo, sin complicarte la vida. No es tecnicismo: es la diferencia entre que tu contraseña se vea o no se vea.»"
        },
        cierre: "FTP viaja sin cifrar; FTPS es FTP con TLS añadido; SFTP es un protocolo distinto sobre SSH, y es hoy la opción recomendada por seguridad y por sencillez."
      }
    },

    /* =====================================================================
       2. UN SERVIDOR FTP CLÁSICO, PASO A PASO
       ===================================================================== */
    {
      id: "servidor-ftp",
      titulo: "Un servidor FTP clásico, paso a paso",
      objetivos: [
        "Describir la configuración básica de un servidor FTP.",
        "Explicar la diferencia entre modo activo y modo pasivo.",
        "Reconocer por qué el modo pasivo es más habitual hoy en día."
      ],
      claves: ["vsftpd: uno de los servidores FTP más usados en Linux", "Conexión de control (puerto 21) y conexión de datos, separadas", "Modo activo: el cliente abre el puerto de datos", "Modo pasivo: el servidor abre el puerto de datos, más compatible con cortafuegos/NAT", "Acceso anónimo frente a usuarios autenticados"],
      bloques: [
        { t: "md", md: "Aunque en la práctica de esta unidad vas a trabajar con SFTP (la opción recomendada hoy), entender cómo se configura un **servidor FTP clásico** te sirve para reconocer su funcionamiento si te lo encuentras en un entorno real, y para entender de dónde vienen conceptos como el **modo pasivo**, que también aparecen en otros protocolos." },
        { t: "h", txt: "vsftpd, un servidor FTP típico en Linux" },
        { t: "code", titulo: "Instalar vsftpd en Ubuntu Server", code: `$ sudo apt update
$ sudo apt install -y vsftpd
$ sudo systemctl enable --now vsftpd
$ sudo nano /etc/vsftpd.conf` },
        { t: "tabla", cab: ["Opción de vsftpd.conf", "Qué controla"], filas: [
          ["`anonymous_enable`", "Si se permite el acceso sin usuario ni contraseña (en producción, casi siempre `NO`)."],
          ["`local_enable`", "Si los usuarios del propio sistema Linux pueden conectarse por FTP."],
          ["`write_enable`", "Si se permite subir o modificar archivos, no solo descargarlos."],
          ["`chroot_local_user`", "Si cada usuario queda encerrado en su propia carpeta, sin poder salir de ahí (lo ves en la siguiente sección)."],
          ["`pasv_min_port` / `pasv_max_port`", "El rango de puertos que el servidor ofrece para el modo pasivo."]
        ] },
        { t: "h", txt: "Modo activo frente a modo pasivo" },
        { t: "md", md: "FTP separa la conexión de **control** (comandos, puerto 21) de la conexión de **datos** (el contenido del archivo en sí). La pregunta es: ¿quién abre esa segunda conexión de datos?" },
        { t: "tabla", cab: ["", "Modo activo", "Modo pasivo"], filas: [
          ["**Quién abre el puerto de datos**", "El cliente, y el servidor se conecta a él.", "El servidor, dentro de un rango de puertos configurado, y el cliente se conecta a él."],
          ["**Problema típico**", "El cortafuegos del cliente suele bloquear conexiones entrantes no solicitadas: falla con frecuencia detrás de NAT/router doméstico.", "Funciona mucho mejor detrás de NAT y cortafuegos modernos, por eso es el modo por defecto en casi todos los clientes actuales."]
        ] },
        { t: "idea", md: "Si alguna vez ves un FTP que «se conecta pero se queda colgado al listar archivos o al subir uno», casi siempre es un problema de **modo activo contra un cortafuegos/NAT** que bloquea la conexión de datos entrante. Cambiar a modo pasivo (y abrir el rango de puertos pasivos en el cortafuegos del servidor) suele resolverlo." },
        { t: "test", p: "Un cliente FTP se conecta y ve el listado de bienvenida, pero se queda colgado al intentar listar los archivos de una carpeta. ¿Cuál es la causa más probable?", o: ["La contraseña es incorrecta", "Un problema de modo activo/pasivo con el cortafuegos o el NAT, al abrir la conexión de datos", "El servidor no tiene espacio en disco", "El archivo de bienvenida está mal configurado"], c: 1, e: "La conexión de control (ver la bienvenida) funciona, pero la de datos (listar archivos ya necesita una segunda conexión) falla: el síntoma clásico de un problema de modo activo/pasivo." },
        { t: "ordenar", p: "Ordena, de más a menos habitual hoy en día, estos modos/protocolos de transferencia según su recomendación de uso:", items: ["SFTP (sobre SSH)", "FTPS (FTP con TLS)", "FTP en modo pasivo (sin cifrar, pero compatible con cortafuegos)", "FTP en modo activo (sin cifrar y con problemas de cortafuegos)"], e: "SFTP es la opción recomendada hoy; FTPS es una alternativa cuando hace falta mantener FTP por compatibilidad; el FTP sin cifrar, si se usa por algún motivo, es preferible en modo pasivo; y el modo activo sin cifrar es la combinación menos recomendable de todas." },
        { t: "profundiza", titulo: "¿Por qué el rango de puertos pasivos hay que configurarlo también en el cortafuegos?", bloques: [
          { t: "md", md: [
            "Cuando el servidor FTP funciona en modo pasivo, le dice al cliente «conéctate a mí por este puerto» (uno dentro del rango `pasv_min_port`-`pasv_max_port`). Si el servidor tiene un cortafuegos propio (como `ufw` en Ubuntu) que solo deja pasar el puerto 21, esa segunda conexión de datos se bloqueará igualmente, aunque el protocolo esté bien configurado.",
            "Por eso, al configurar un servidor FTP en modo pasivo hace falta abrir **dos cosas**: el puerto 21 (control) y **todo el rango de puertos pasivos** elegido (por ejemplo, `ufw allow 21/tcp` y `ufw allow 21000:21010/tcp` si ese fuera el rango). Cuanto más estrecho sea el rango, menos puertos hay que abrir, pero menos conexiones simultáneas de datos puede atender el servidor a la vez."
          ] }
        ] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué controla la opción anonymous_enable de vsftpd?", o: ["Si se permite el acceso sin usuario ni contraseña", "La velocidad de transferencia", "El idioma del servidor", "El número de usuarios simultáneos"], c: 0 },
          { p: "En modo activo, ¿quién abre la conexión de datos?", o: ["El servidor", "El cliente", "Ninguno, se reutiliza la de control", "Un tercero"], c: 1 },
          { p: "¿Por qué el modo pasivo es más habitual hoy que el activo?", o: ["Es más rápido transfiriendo datos", "Funciona mejor detrás de cortafuegos y NAT, muy habituales en redes actuales", "Es el único que soporta archivos grandes", "El modo activo ya no existe"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "FTP separa la conexión de **control** (puerto 21, comandos) de la conexión de **datos** (el contenido de lo que se transfiere). En **modo activo**, es el cliente quien abre esa segunda conexión; en **modo pasivo**, es el servidor quien la abre dentro de un rango de puertos configurado.",
            "El modo activo falla muy a menudo porque el cortafuegos del cliente bloquea conexiones entrantes no solicitadas. El modo pasivo es mucho más compatible con los routers y cortafuegos actuales, y por eso es el que usan por defecto casi todos los clientes FTP hoy."
          ], otra: "Modo activo es como si, al pedir una pizza, fueras tú quien tuviera que ir a buscarla y abrirle la puerta al repartidor en tu propia casa a una hora que él decide (y tu portero/cortafuegos no siempre le deja pasar). Modo pasivo es que tú llamas y el repartidor espera en un punto de recogida fijo (el rango de puertos del servidor) al que simplemente te acercas tú.", tema: "modo activo y modo pasivo en FTP" },
          { t: "test", p: "¿Qué hay que abrir en el cortafuegos del servidor para que el modo pasivo funcione de verdad, además del puerto 21?", o: ["Nada más, el 21 es suficiente", "El rango completo de puertos pasivos configurado en el servidor", "El puerto 80", "El puerto 22"], c: 1 },
          { t: "abierta", p: "Con tus palabras: ¿por qué un FTP que funciona bien mostrando la bienvenida puede fallar justo al listar archivos o subir uno?", modelo: "Porque ver la bienvenida solo usa la conexión de control (puerto 21), que es la primera en establecerse y suele funcionar sin problema. Listar archivos o transferir uno necesita una segunda conexión, la de datos, que en modo activo abre el cliente y en modo pasivo abre el servidor; si esa segunda conexión choca con un cortafuegos o NAT no configurado para ella, la transferencia se queda colgada aunque la conexión de control siga funcionando perfectamente.", claves: ["Distingue conexión de control de conexión de datos", "La bienvenida solo necesita la de control", "El fallo ocurre en la segunda conexión (listar/transferir), típico de un problema de modo activo/pasivo"] }
        ],
        reto: {
          titulo: "Diagnostica un FTP que se queda colgado",
          md: [
            "Un usuario te dice: «me conecto bien al FTP, veo el mensaje de bienvenida, pero cuando intento ver la lista de archivos se queda cargando para siempre y al final da error de tiempo agotado». Explica, con tus palabras, qué es lo más probable que esté pasando y qué dos cosas comprobarías para solucionarlo."
          ],
          criterios: ["Identificas que es un problema de la conexión de datos, no de la de control", "Mencionas modo activo/pasivo como causa probable", "Propones comprobar el cortafuegos (del cliente o del servidor, según el modo) como solución"],
          pista: "La bienvenida ya funciona: eso descarta un problema de usuario/contraseña o de que el puerto 21 esté bloqueado del todo.",
          solucion: "Lo más probable es un problema de modo activo/pasivo: la conexión de control (puerto 21) funciona bien, por eso se ve la bienvenida, pero la conexión de datos necesaria para listar archivos se bloquea por un cortafuegos o un NAT. Comprobaría: 1) si el cliente está en modo activo, probar a forzar modo pasivo (casi todos los clientes lo permiten); 2) si sigue sin funcionar en modo pasivo, comprobar que el cortafuegos del servidor tiene abierto el rango completo de puertos pasivos configurados, no solo el puerto 21."
        },
        cierre: "FTP tiene conexión de control y de datos separadas; en modo activo el cliente abre la de datos, en pasivo la abre el servidor (más compatible hoy); y hay que abrir en el cortafuegos tanto el puerto 21 como el rango pasivo completo."
      }
    },

    /* =====================================================================
       3. USUARIOS, PERMISOS Y LA JAULA CHROOT
       ===================================================================== */
    {
      id: "usuarios-permisos",
      titulo: "Usuarios, permisos y la jaula chroot",
      objetivos: [
        "Explicar qué es una jaula chroot y qué problema resuelve.",
        "Aplicar permisos de lectura/escritura adecuados a distintos tipos de usuario.",
        "Diseñar una estructura de usuarios y carpetas para varios clientes de un mismo servidor."
      ],
      claves: ["Cada usuario de transferencia de archivos, su propia carpeta", "chroot: el usuario no puede ver ni salir de su carpeta asignada", "Sin chroot, un usuario podría navegar por todo el sistema de archivos del servidor", "Permisos de solo lectura frente a lectura y escritura según el tipo de usuario", "El principio de mínimo privilegio aplicado a la transferencia de archivos"],
      bloques: [
        { t: "md", md: "Imagina que Náutica Bahía da acceso de transferencia de archivos a tres personas distintas: el diseñador (sube fotos e imágenes), un proveedor externo (solo necesita subir sus facturas a una carpeta concreta) y el propio administrador (necesita ver todo). **No todos deberían tener el mismo acceso**, y ninguno debería poder salirse de lo que le corresponde. Esta sección trata de cómo conseguirlo." },
        { t: "h", txt: "El problema sin jaula: ver todo el servidor" },
        { t: "md", md: "Por defecto, un usuario del sistema que se conecta por FTP o SFTP puede navegar por **cualquier carpeta del servidor a la que tenga permiso de lectura**, no solo la suya. Si el proveedor externo tiene una cuenta de usuario normal del sistema, en teoría podría intentar navegar hasta `/etc`, `/home/otro-usuario` o cualquier otra carpeta legible, aunque no tenga ningún motivo para estar ahí." },
        { t: "cuidado", md: "Dar acceso de transferencia de archivos a alguien externo **sin limitar su carpeta** es exactamente el mismo tipo de error que dar permisos de escritura a todo el DocumentRoot en la UT4: se le está dando mucho más acceso del que necesita para hacer su trabajo. El principio que debe guiar siempre estas decisiones es el de **mínimo privilegio**: cada usuario, solo lo que necesita, ni un paso más." },
        { t: "h", txt: "chroot: encerrar al usuario en su propia carpeta" },
        { t: "md", md: "La solución estándar es el **chroot** (*change root*): a cada usuario se le asigna una carpeta que, desde su punto de vista, **se convierte en la raíz de todo el sistema de archivos**. No puede ver, ni siquiera saber que existe, nada por encima de esa carpeta. Es como ponerle una «jaula»: dentro puede moverse con normalidad, pero no puede salir." },
        { t: "tabla", cab: ["Usuario", "Carpeta asignada (chroot)", "Permisos"], filas: [
          ["Diseñador", "/srv/transferencias/diseno", "Lectura y escritura"],
          ["Proveedor externo", "/srv/transferencias/proveedor-x/facturas", "Solo escritura (sube, no necesita ver lo que ya hay)"],
          ["Administrador", "Todo el servidor (no usa esta vía, se conecta por SSH con su propio usuario)", "—"]
        ] },
        { t: "test", p: "Un usuario con chroot a `/srv/transferencias/proveedor-x` intenta subir un nivel con `cd ..`. ¿Qué pasa?", o: ["Sube un nivel con normalidad, como en cualquier sistema", "No puede: para ese usuario, esa carpeta ES la raíz; no hay nada por encima a lo que subir", "Da un error de contraseña", "El servidor se reinicia"], c: 1, e: "La gracia del chroot es justamente esa: desde dentro de la jaula, esa carpeta se comporta como la raíz absoluta del sistema de archivos (`/`); no existe ningún «por encima» al que poder subir." },
        { t: "relacionar", p: "Relaciona cada situación con el principio que aplica:", pares: [
          ["Un proveedor solo puede subir archivos a su propia carpeta, sin ver las de otros", "chroot + permisos mínimos"],
          ["Dar acceso root por FTP a un diseñador que solo sube fotos", "Lo contrario al principio de mínimo privilegio"],
          ["Cada cliente de la empresa tiene su propia carpeta aislada de las demás", "Separación de usuarios"]
        ] },
        { t: "profundiza", titulo: "¿El chroot también protege de un usuario que roba una contraseña ajena?", bloques: [
          { t: "md", md: [
            "No del todo, y es importante no confundir las dos cosas. El chroot limita **lo que un usuario legítimo puede ver y hacer dentro del sistema de archivos** una vez autenticado correctamente; no es una medida contra el robo de contraseñas en sí. Si alguien roba la contraseña del proveedor externo, podrá hacer todo lo que el proveedor podría hacer (subir archivos a su carpeta), pero no más, precisamente **gracias** al chroot: el daño queda limitado a esa carpeta.",
            "Por eso el chroot es un complemento a la seguridad de las contraseñas (contraseñas fuertes, o mejor aún, claves SSH como verás en la siguiente sección), no un sustituto. La defensa en profundidad consiste en combinar varias medidas: autenticación fuerte + permisos mínimos + aislamiento (chroot), de forma que si una capa falla, las demás sigan limitando el daño."
          ] }
        ] },
        { t: "completar", p: "Completa el concepto: una jaula ___ hace que, para un usuario concreto, su carpeta asignada se comporte como si fuera la raíz absoluta del sistema de archivos.", texto: "una jaula ___ hace que...", r: [["chroot"]] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué es una jaula chroot?", o: ["Una contraseña especialmente segura", "Una carpeta que, para un usuario, se convierte en la raíz de todo el sistema de archivos", "Un tipo de cifrado", "Un protocolo de transferencia"], c: 1 },
          { p: "¿Qué principio justifica dar a cada usuario solo el acceso que necesita, ni más?", o: ["Principio de máxima disponibilidad", "Principio de mínimo privilegio", "Principio de redundancia", "Principio de escalabilidad"], c: 1 },
          { p: "¿El chroot protege contra el robo de una contraseña?", o: ["Sí, totalmente, nadie puede entrar sin la contraseña correcta", "No del todo: limita el daño SI alguien entra, pero no evita que entre con una contraseña robada", "No tiene relación con la seguridad", "Solo funciona con SFTP, no con FTP"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "Sin ninguna restricción, un usuario que se conecta por FTP o SFTP puede navegar por cualquier carpeta del servidor a la que tenga permiso de lectura, no solo la que le corresponde. La **jaula chroot** resuelve esto: asigna a cada usuario una carpeta que, desde su punto de vista, se convierte en la **raíz absoluta** del sistema de archivos. No puede salir de ahí, ni siquiera sabe que existe algo por encima.",
            "Esto, combinado con dar a cada usuario solo los permisos (lectura, escritura) que realmente necesita, es aplicar el **principio de mínimo privilegio**: cada cual, solo lo que le hace falta para su trabajo."
          ], otra: "Es como el vestuario de un gimnasio con taquillas: cada socio tiene acceso a su propia taquilla (su carpeta, con sus permisos), pero no puede entrar en la sala de máquinas del personal ni en las taquillas de los demás, aunque esté dentro del mismo edificio (el servidor).", tema: "chroot y mínimo privilegio" },
          { t: "test", p: "Un proveedor externo solo necesita subir archivos a una carpeta, nunca descargarlos ni verlos. ¿Qué permisos le darías?", o: ["Lectura y escritura completas, por si acaso", "Solo escritura en esa carpeta concreta, nada más", "Acceso de administrador, para que no dé problemas", "Ningún permiso, mejor que use el correo"], c: 1 },
          { t: "practica", titulo: "Diseña el aislamiento de usuarios", objetivo: "Aplicar chroot y permisos mínimos a un caso con varios tipos de usuario.",
            pasos: [
              { md: "En un papel o documento, dibuja la estructura de carpetas para tres usuarios: diseñador (lectura/escritura en su carpeta de imágenes), proveedor (solo escritura en una carpeta de facturas) y un cliente VIP al que se le entregan documentos (solo lectura en su propia carpeta)." },
              { md: "Para cada uno, anota qué carpeta sería su jaula chroot y qué pasaría si intentara acceder a la carpeta de otro usuario." }
            ],
            esperado: "Tres carpetas separadas, cada una como raíz chroot de su usuario correspondiente, con el permiso mínimo que necesita cada uno (escritura, lectura, o ambas) y sin ninguna forma de llegar a la carpeta de los demás." }
        ],
        reto: {
          titulo: "Revisa un acceso mal diseñado",
          md: [
            "Te encuentras un servidor donde el administrador ha creado un único usuario «externos» con contraseña compartida entre el diseñador, dos proveedores y un cliente, con acceso de lectura y escritura a toda la carpeta `/srv/transferencias` (que contiene las subcarpetas de todos ellos, sin chroot). Explica qué problemas de seguridad tiene este diseño y cómo lo rediseñarías."
          ],
          criterios: ["Identificas el problema de compartir una sola contraseña entre varias personas/empresas distintas", "Identificas el problema de no tener chroot (cualquiera ve las carpetas de los demás)", "Identificas el problema de dar lectura/escritura a todos cuando no todos necesitan lo mismo", "Propones un diseño concreto con un usuario por persona/empresa, cada uno con su chroot y sus permisos mínimos"],
          pista: "Piensa en cada problema por separado: autenticación (contraseña compartida), aislamiento (chroot) y permisos (lectura/escritura).",
          solucion: "Problemas: una sola contraseña compartida entre partes que no deberían confiar entre sí (si una se filtra, todos se ven afectados y no se puede saber quién hizo qué); sin chroot, cualquiera de ellos puede ver y potencialmente modificar los archivos de los demás; y dar lectura/escritura a todos cuando, por ejemplo, un proveedor solo debería poder escribir. Rediseño: un usuario independiente por cada persona/empresa, cada uno con su propia contraseña (o clave SSH), su propia carpeta chroot, y permisos ajustados a lo que de verdad necesita cada uno (solo escritura, solo lectura, o ambas, según el caso)."
        },
        cierre: "la jaula chroot limita a cada usuario a su propia carpeta como si fuera la raíz del sistema; combinada con permisos mínimos, aplica el principio de dar a cada usuario solo lo que necesita."
      }
    },

    /* =====================================================================
       4. SFTP EN LA PRÁCTICA
       ===================================================================== */
    {
      id: "sftp-practica",
      titulo: "SFTP en la práctica",
      objetivos: [
        "Levantar un servidor SFTP con Docker.",
        "Transferir archivos usando un cliente SFTP.",
        "Aplicar una lista de comprobación de seguridad a un servidor de transferencia de archivos."
      ],
      claves: ["SFTP: un solo puerto (22), un solo canal cifrado", "Autenticación por contraseña frente a autenticación por clave pública/privada", "Clientes habituales: FileZilla, WinSCP, el comando sftp", "Checklist final: cifrado, aislamiento, permisos, usuarios, logs"],
      bloques: [
        { t: "md", md: "Toca ponerlo en marcha. Vas a levantar un servidor SFTP real con Docker, conectarte con un cliente y comprobar que el chroot y los permisos funcionan tal como se han explicado en las secciones anteriores." },
        { t: "h", txt: "Por qué autenticar con clave y no solo con contraseña" },
        { t: "md", md: [
          "SSH (y por tanto SFTP) admite dos formas de autenticación: por **contraseña** (lo que ya conoces) y por **clave pública/privada**. En la clave pública/privada, generas un par de claves: la **privada** se queda en tu ordenador y nunca se comparte; la **pública** se copia al servidor. El servidor puede comprobar que quien se conecta tiene la clave privada correspondiente, sin que la contraseña viaje nunca por la red, ni siquiera cifrada.",
          "Además, una clave privada suele ser mucho más larga y difícil de adivinar por fuerza bruta que cualquier contraseña razonable de memorizar. Por eso, en servidores reales, lo habitual es **desactivar la autenticación por contraseña** en SSH/SFTP y aceptar solo claves."
        ] },
        { t: "test", p: "¿Qué ventaja tiene autenticarse por clave pública/privada frente a usuario y contraseña?", o: ["Es más lento pero más vistoso", "La clave privada nunca viaja por la red, y es mucho más difícil de adivinar por fuerza bruta que una contraseña típica", "No hace falta ningún tipo de autenticación", "Solo funciona con FTP, no con SFTP"], c: 1, e: "La contraseña, aunque viaje cifrada, al final es un secreto que se transmite; la clave privada nunca se envía: el servidor solo comprueba una prueba criptográfica de que la tienes, sin que salga de tu ordenador." },
        { t: "practica", titulo: "Levanta un servidor SFTP con Docker y conéctate", objetivo: "Comprobar en la práctica el aislamiento por usuario (chroot) usando un servidor SFTP real.",
          antes: "Docker Desktop arrancado. Trabaja en una carpeta nueva, por ejemplo `ut5-sftp/`.",
          pasos: [
            { md: "Crea una carpeta que hará de almacén para un usuario llamado `proveedor`:", cmd: "$ mkdir -p datos/proveedor" },
            { md: "Arranca un servidor SFTP con un usuario y contraseña de prueba (el puerto 2222 evita chocar con el 22 de tu propio sistema y con el 8080/8081 de otras asignaturas):", cmd: "$ docker run -d --name sftp5 -p 2222:22 -v \"$(pwd)/datos/proveedor:/home/proveedor/subida\" atmoz/sftp proveedor:Nautica2026!:1001" },
            { md: "Conéctate con el comando sftp (te pedirá la contraseña: Nautica2026!):", cmd: "$ sftp -P 2222 proveedor@localhost" },
            { md: "Dentro de la sesión sftp, comprueba dónde estás y sube un archivo de prueba:", cmd: "sftp> pwd\nsftp> cd subida\nsftp> put archivo-de-prueba.txt\nsftp> ls\nsftp> exit" },
            { md: "Comprueba desde fuera que el archivo ha llegado a tu carpeta local (la jaula chroot del usuario proveedor es /home/proveedor, y subida/ está montada desde tu carpeta datos/proveedor):", cmd: "$ ls datos/proveedor" },
            { md: "Intenta, dentro de una nueva sesión sftp, subir un nivel por encima de tu carpeta de inicio. Observa qué ocurre:", cmd: "sftp> cd /\nsftp> ls" },
            { md: "Limpia cuando termines:", cmd: "$ docker rm -f sftp5" }
          ],
          esperado: "La conexión pide la contraseña del usuario proveedor (nunca en texto claro, va por SSH). El archivo subido aparece en tu carpeta local datos/proveedor, confirmando que el bind mount conecta la jaula del usuario con una carpeta real de tu equipo. Al hacer cd / y ls, lo que ves es la raíz DE LA JAULA del usuario, no la raíz real del sistema: ahí se ve el chroot en acción.",
          comprobar: ["Me he conectado por sftp con el puerto 2222", "He subido un archivo y lo he visto aparecer en mi carpeta local", "He comprobado que cd / dentro de la sesión muestra la jaula del usuario, no el sistema completo"],
          problemas: [["`docker: Error response from daemon: port is already allocated`", "Cambia el puerto 2222 por otro libre, por ejemplo 2223, tanto en el docker run como en el comando sftp."], ["Pide una clave en vez de contraseña, o falla la autenticación", "Revisa que has escrito exactamente usuario:contraseña:UID en el docker run, con los dos puntos tal cual."]]
        },
        { t: "h", txt: "Clientes gráficos" },
        { t: "md", md: "En el día a día, mucha gente no usa el comando `sftp` sino un cliente gráfico como **FileZilla** o **WinSCP**: ambos permiten arrastrar y soltar archivos entre tu ordenador y el servidor, guardando la conexión (host, puerto, usuario, y la clave privada si usas autenticación por clave) para no tener que escribirlo cada vez. Por debajo, usan exactamente el mismo protocolo SFTP que acabas de usar por comandos." },
        { t: "profundiza", titulo: "¿Tiene sentido seguir usando FTP/FTPS en 2026?", bloques: [
          { t: "md", md: [
            "Casi nunca para una instalación nueva: si vas a montar un servidor de transferencia de archivos desde cero hoy, SFTP es la opción por defecto, salvo que tengas un motivo técnico muy concreto (por ejemplo, un programa antiguo de un cliente que solo sabe hablar FTP y no se puede cambiar a corto plazo).",
            "Donde sí se sigue viendo FTP/FTPS es en sistemas **heredados** (*legacy*): aplicaciones o integraciones ya montadas hace años que funcionan y que migrar tendría un coste o un riesgo que, de momento, no compensa. Reconocer esto es parte del trabajo real: no se trata de «FTP es malo, bórralo siempre», sino de saber cuándo migrar es prioritario (datos sensibles, acceso desde redes no controladas) y cuándo es un cambio que puede esperar."
          ] }
        ] },
        { t: "abierta", p: "Resume en 3-4 frases el checklist de seguridad que aplicarías antes de dar por terminado el despliegue de un servidor de transferencia de archivos para un cliente real.", modelo: "Usaría SFTP en vez de FTP/FTPS siempre que sea posible. Crearía un usuario independiente por persona o empresa, cada uno con su propia jaula chroot y solo los permisos (lectura/escritura) que necesite. Preferiría autenticación por clave pública/privada antes que por contraseña, y si hay que usar contraseña, que sea fuerte y única por usuario. Y revisaría los logs del servidor periódicamente para detectar intentos de acceso sospechosos.", claves: ["Prioriza SFTP sobre FTP/FTPS", "Un usuario por persona/empresa, con chroot y permisos mínimos", "Menciona autenticación por clave como preferible a contraseña", "Menciona revisar logs"] }
      ],
      tutor: {
        diagnostico: [
          { p: "¿Qué ventaja de seguridad tiene la autenticación por clave pública/privada frente a usuario y contraseña?", o: ["Es más rápida de escribir", "La clave privada nunca viaja por la red y es mucho más difícil de adivinar", "No requiere ningún tipo de servidor", "Solo funciona con FTP"], c: 1 },
          { p: "¿Qué puerto usa por defecto SFTP?", o: ["21", "22", "80", "443"], c: 1 },
          { p: "¿Debería seguir usándose FTP sin cifrar en una instalación nueva en 2026?", o: ["Sí, siempre, es más sencillo", "Casi nunca; SFTP es la opción por defecto salvo un motivo técnico muy concreto", "Solo los fines de semana", "Solo si el servidor está en la nube"], c: 1 }
        ],
        pasos: [
          { t: "explica", base: true, md: [
            "SFTP viaja por un único canal cifrado (SSH, puerto 22), a diferencia de FTP, que necesita conexión de control y de datos separadas. Para autenticarse, admite usuario y contraseña, pero lo recomendado es la **clave pública/privada**: la clave privada nunca sale de tu ordenador, y el servidor solo necesita la pública para comprobar que eres quien dices ser.",
            "Un servidor SFTP bien configurado combina todo lo visto en esta unidad: cifrado (SFTP en sí), aislamiento (chroot) y permisos mínimos por usuario."
          ], otra: "Es como la diferencia entre decir tu contraseña del banco por teléfono a alguien que dice ser el banco (contraseña, siempre algo arriesgado) y firmar un documento con tu huella digital, que nunca entregas a nadie pero que cualquiera puede verificar que es tuya (clave privada/pública).", tema: "autenticación por clave en SFTP" },
          { t: "test", p: "En el servidor SFTP de Docker de la práctica, al hacer cd / dentro de la sesión del usuario, ¿qué ves exactamente?", o: ["Todo el sistema de archivos real del contenedor, sin restricciones", "La raíz de la jaula chroot de ese usuario, no el sistema completo", "Un error siempre", "La carpeta de otro usuario"], c: 1 },
          { t: "practica", titulo: "Comprueba el aislamiento con un segundo usuario", objetivo: "Confirmar que dos usuarios SFTP distintos no pueden verse entre sí.",
            pasos: [
              { md: "Arranca un segundo servidor SFTP (u otro contenedor con otro usuario), por ejemplo en el puerto 2223, con un usuario distinto, p. ej. 'disenador'.", cmd: "$ docker run -d --name sftp5b -p 2223:22 -v \"$(pwd)/datos/disenador:/home/disenador/subida\" atmoz/sftp disenador:Nautica2026!:1002" },
              { md: "Conéctate como 'disenador' e intenta acceder a la carpeta del usuario 'proveedor' del otro contenedor:", cmd: "$ sftp -P 2223 disenador@localhost" }
            ],
            esperado: "No hay forma de llegar a los archivos del otro usuario desde esta sesión: cada jaula chroot es completamente independiente, incluso en contenedores distintos." }
        ],
        reto: {
          titulo: "Propón el diseño completo para Náutica Bahía",
          md: [
            "Náutica Bahía necesita dar acceso de transferencia de archivos a: su diseñador (sube y actualiza fotos), un proveedor de catering para eventos (solo sube facturas, una vez al mes) y el administrador del sistema (necesita ver y gestionar todo). Diseña la solución completa: protocolo, usuarios, autenticación, chroot y permisos para cada uno, y justifica cada decisión."
          ],
          criterios: ["Elige SFTP y lo justifica (seguridad, sencillez)", "Un usuario distinto para cada perfil, con su propia jaula chroot", "Permisos ajustados a cada caso (el proveedor, solo escritura; el diseñador, lectura/escritura en su carpeta; el administrador, acceso completo pero por su vía propia, no mezclado con los demás)", "Propone autenticación por clave al menos para el administrador, idealmente para todos"],
          pista: "No hace falta que los tres usen exactamente el mismo mecanismo de autenticación: el proveedor, que accede poco, puede justificar una solución distinta a la del administrador, que accede a diario.",
          solucion: "Protocolo: SFTP para todos, por seguridad y sencillez (ya hay SSH disponible). Usuarios: tres cuentas independientes, 'diseño', 'proveedor-catering' y el usuario administrador habitual del sistema (que no necesita pasar por esta vía, ya tiene su propio acceso SSH con privilegios). Chroot: 'diseño' en su propia carpeta de imágenes con lectura/escritura; 'proveedor-catering' en una carpeta de facturas con solo escritura (no necesita ver lo que ya hay). Autenticación: por clave pública/privada para 'diseño' (acceso frecuente) y, como mínimo, contraseña fuerte y única para 'proveedor-catering' (acceso puntual), idealmente también por clave si el proveedor puede gestionarla."
        },
        cierre: "SFTP cifra todo el canal en un solo puerto; la autenticación por clave es más segura que por contraseña; y un buen diseño combina SFTP, chroot y permisos mínimos para cada usuario."
      }
    }
  ],

  cuestionario: [
    /* p: pregunta · o: opciones · c: índice de la correcta (empieza en 0) · e: explicación · s: sección para repasar */
    { s: "protocolos", p: "¿FTP viaja cifrado por defecto?", o: ["Sí, siempre", "No, viaja en texto claro", "Solo las contraseñas", "Solo los archivos pequeños"], c: 1 },
    { s: "protocolos", p: "¿SFTP es FTP con una capa de cifrado añadida, igual que FTPS?", o: ["Sí, exactamente lo mismo", "No, SFTP es un protocolo distinto que viaja sobre SSH", "Sí, pero solo en Windows", "No, SFTP no existe"], c: 1 },
    { s: "protocolos", p: "¿Qué puerto usa típicamente SFTP?", o: ["21", "22", "80", "443"], c: 1 },
    { s: "protocolos", p: "¿Por qué FTP necesita abrir dos conexiones (control y datos)?", o: ["Por diseño histórico, separando comandos del contenido transferido", "Para ir más rápido siempre", "Es un error de configuración, no debería pasar", "Solo ocurre en modo pasivo"], c: 0 },
    { s: "protocolos", p: "¿Qué protocolo es la opción recomendada hoy para una instalación nueva?", o: ["FTP", "FTPS", "SFTP", "Telnet"], c: 2 },
    { s: "servidor-ftp", p: "¿Qué software es un servidor FTP típico en Linux?", o: ["vsftpd", "nginx", "mysql", "systemd"], c: 0 },
    { s: "servidor-ftp", p: "En modo activo, ¿quién abre la conexión de datos?", o: ["El servidor", "El cliente", "Un tercero externo", "No se abre ninguna, se reutiliza la de control"], c: 1 },
    { s: "servidor-ftp", p: "¿Por qué el modo pasivo es más compatible con los cortafuegos actuales?", o: ["Porque no usa ningún puerto", "Porque es el servidor quien abre la conexión de datos, no el cliente", "Porque va más rápido", "Porque no necesita autenticación"], c: 1 },
    { s: "servidor-ftp", p: "Un FTP muestra bien la bienvenida pero se cuelga al listar archivos. ¿Causa más probable?", o: ["Contraseña incorrecta", "Problema de modo activo/pasivo con el cortafuegos o NAT", "El servidor no tiene espacio en disco", "El cliente no soporta FTP"], c: 1 },
    { s: "servidor-ftp", p: "Al usar modo pasivo, ¿qué hay que abrir en el cortafuegos del servidor, además del puerto 21?", o: ["Nada más", "El rango completo de puertos pasivos configurado", "El puerto 80", "El puerto 443"], c: 1 },
    { s: "usuarios-permisos", p: "¿Qué es una jaula chroot?", o: ["Una contraseña reforzada", "Una carpeta que, para un usuario, se convierte en la raíz de todo el sistema de archivos", "Un tipo de cifrado de red", "Un protocolo de transferencia alternativo"], c: 1 },
    { s: "usuarios-permisos", p: "¿Qué principio justifica dar a cada usuario solo el acceso mínimo necesario?", o: ["Principio de redundancia", "Principio de mínimo privilegio", "Principio de alta disponibilidad", "Principio de escalabilidad horizontal"], c: 1 },
    { s: "usuarios-permisos", p: "¿El chroot evita que alguien entre con una contraseña robada?", o: ["Sí, totalmente", "No: limita lo que puede hacer SI entra, pero no evita la entrada en sí", "Solo en SFTP", "Solo si el usuario es administrador"], c: 1 },
    { s: "usuarios-permisos", p: "Un proveedor externo solo necesita subir archivos, nunca verlos ni descargarlos. ¿Qué permiso es el más adecuado?", o: ["Lectura y escritura completas", "Solo escritura en su carpeta", "Acceso de administrador", "Ningún acceso"], c: 1 },
    { s: "usuarios-permisos", p: "¿Qué pasa si varias personas comparten un único usuario y contraseña de transferencia de archivos?", o: ["Es una buena práctica de ahorro de recursos", "Si se filtra la contraseña, afecta a todos a la vez, y no se puede saber quién hizo cada acción", "No tiene ninguna desventaja", "Solo es un problema con FTP, no con SFTP"], c: 1 },
    { s: "sftp-practica", p: "¿Qué ventaja de seguridad tiene la autenticación por clave pública/privada frente a usuario y contraseña?", o: ["Es más rápida de teclear", "La clave privada nunca viaja por la red y es más difícil de forzar que una contraseña típica", "No requiere ningún servidor SSH", "Solo funciona con FTP"], c: 1 },
    { s: "sftp-practica", p: "En SSH/SFTP, ¿qué clave se copia al servidor y cuál se queda siempre en el ordenador del usuario?", o: ["Se copian las dos al servidor", "La pública se copia al servidor; la privada nunca sale del ordenador del usuario", "La privada se copia al servidor; la pública se queda en el usuario", "No hay distinción entre las dos"], c: 1 },
    { s: "sftp-practica", p: "¿Tiene sentido seguir usando FTP sin cifrar para una instalación nueva en una empresa hoy?", o: ["Sí, siempre que sea posible", "Casi nunca, salvo un motivo técnico muy concreto (por ejemplo, un sistema heredado)", "Sí, si el servidor está en una red privada", "Solo si los archivos son pequeños"], c: 1 },
    { s: "sftp-practica", p: "¿Qué programas son clientes gráficos habituales para SFTP?", o: ["FileZilla y WinSCP", "Apache y Nginx", "Docker y Git", "vsftpd y OpenSSH"], c: 0 },
    { s: "sftp-practica", p: "En el servidor Docker atmoz/sftp, el formato usuario:contraseña:UID sirve para…", o: ["Configurar el puerto del servidor", "Crear el usuario y su contraseña en el propio arranque del contenedor", "Elegir el modo activo o pasivo", "Activar el cifrado TLS"], c: 1 }
  ]
});
