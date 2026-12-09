/*
 * UT7 · Despliegue en servidores de aplicaciones
 * Contenido de la unidad. Cómo editarlo: ver GUIA_PROFESOR.md
 */
DAW.unidad({
 "id": "ut7",
 "secciones": [
  {
   "id": "tomcat",
   "titulo": "Servidor de aplicaciones: Tomcat y despliegue de WAR",
   "objetivos": [
    "Distinguir servidor web y servidor de aplicaciones.",
    "Describir los componentes de Tomcat.",
    "Desplegar una aplicación con un WAR de varias formas, también automatizada."
   ],
   "claves": [
    "Servidor de aplicaciones: ejecuta código; el servidor web entrega ficheros",
    "Connector → Engine → Host → Context",
    "WAR: ZIP con WEB-INF/web.xml; su nombre fija la ruta",
    "ROOT.war se publica en la raíz",
    "Manager de texto para automatizar",
    "Tomcat 10 usa jakarta.*"
   ],
   "bloques": [
    {
     "t": "md",
     "md": "Un servidor web sirve ficheros; un **servidor de aplicaciones** *ejecuta* aplicaciones (en Java: servlets, JSP, aplicaciones Spring) y gestiona sus sesiones y su seguridad. Esta unidad la haces sobre el **mismo proyecto de la UT6** (`nautica-infra`): tu DNS dará nombre a la aplicación y tu LDAP aportará los usuarios."
    },
    {
     "t": "tabla",
     "cab": [
      "",
      "Servidor web (Nginx, Apache)",
      "Servidor de aplicaciones (Tomcat)"
     ],
     "filas": [
      [
       "**Qué hace**",
       "Entrega ficheros estáticos, proxy, TLS.",
       "Ejecuta código, sesiones, seguridad de aplicación."
      ],
      [
       "**Contenido**",
       "HTML, CSS, imágenes.",
       "WAR/JSP/servlets, aplicaciones Spring."
      ],
      [
       "**Posición habitual**",
       "Delante, de cara al público.",
       "Detrás, no expuesto directamente."
      ]
     ]
    },
    {
     "t": "md",
     "md": "Tomcat es un **contenedor de servlets**: un **Connector** (entrada HTTP), un **Engine** que procesa las peticiones, uno o varios **Host** (dominios virtuales) y, dentro de cada uno, las aplicaciones (**Context**). Las **válvulas** (*Valve*) son filtros configurables: registro de accesos, filtrado por IP, informe de errores."
    },
    {
     "t": "h",
     "txt": "Cuatro formas de desplegar un WAR"
    },
    {
     "t": "tabla",
     "cab": [
      "Forma",
      "Cómo",
      "Cuándo"
     ],
     "filas": [
      [
       "**Copiar a `webapps/`**",
       "Autodespliegue (`autoDeploy`, `unpackWARs`).",
       "Pruebas rápidas."
      ],
      [
       "**Manager web**",
       "Subir el WAR en `/manager/html`.",
       "Despliegue manual puntual."
      ],
      [
       "**Manager de texto**",
       "`curl` a `/manager/text/deploy`.",
       "**Automatizar** en un script."
      ],
      [
       "**Integración continua**",
       "Una tarea construye y despliega con el manager de texto o por SFTP.",
       "Equipos y despliegues frecuentes."
      ]
     ]
    },
    {
     "t": "code",
     "titulo": "Desplegar y listar con el manager de texto",
     "code": "$ curl -u deploy -T nautica.war \"http://localhost:8090/manager/text/deploy?path=/nautica&update=true\"\n$ curl -u deploy \"http://localhost:8090/manager/text/list\""
    },
    {
     "t": "idea",
     "md": "**El nombre del WAR fija la ruta**: `nautica.war` se publica en `/nautica`. Solo `ROOT.war` se publica en la raíz. Si tras desplegar tienes un 404, revisa primero la ruta y el registro `catalina`."
    },
    {
     "t": "cuidado",
     "md": "**Tomcat 10 usa los paquetes `jakarta.*`**, no `javax.*`. Una aplicación antigua puede no ser compatible y fallar al desplegarse: hay que migrarla o usar Tomcat 9."
    },
    {
     "t": "test",
     "p": "Copias `nautica.war` a `webapps/`. ¿En qué ruta queda la aplicación?",
     "o": [
      "/",
      "/nautica",
      "/webapps/nautica",
      "/nautica.war"
     ],
     "c": 1,
     "e": "El nombre del WAR fija el contexto."
    },
    {
     "t": "relacionar",
     "p": "Relaciona cada componente de Tomcat con su función:",
     "pares": [
      [
       "Connector",
       "Recibe las peticiones HTTP (por ejemplo, el puerto 8080)"
      ],
      [
       "Engine",
       "Procesa las peticiones"
      ],
      [
       "Host",
       "Dominio virtual que agrupa aplicaciones"
      ],
      [
       "Context",
       "Una aplicación web desplegada"
      ]
     ]
    },
    {
     "t": "practica",
     "titulo": "Despliega la versión 1 y la versión 2",
     "objetivo": "Probar el ciclo de despliegue y actualización con el manager de texto.",
     "pasos": [
      {
       "md": "Con el servicio `tomcat` de tu proyecto en marcha, despliega `wars/nautica-v1.war` con `curl` y comprueba `/nautica/` en `http://localhost:8090/`."
      },
      {
       "md": "Actualiza a `nautica-v2.war` con `update=true` y vuelve a comprobar."
      },
      {
       "md": "Ejecuta `/manager/text/list` y anota qué aplicaciones hay desplegadas."
      }
     ],
     "esperado": "Tras cada despliegue, `curl` devuelve `OK - Desplegada la aplicación...` y la página de `/nautica/` muestra la versión correspondiente."
    },
    {
     "t": "abierta",
     "p": "¿Por qué conviene desplegar con el manager de texto y no con el manager web cuando el despliegue se repite a menudo?",
     "modelo": "Porque el manager de texto se invoca con una orden HTTP (curl), que se puede incluir en un script o en una tarea de integración continua, lo que lo hace repetible y sin intervención manual, mientras que el manager web exige hacerlo a mano desde el navegador."
    }
   ],
   "tutor": {
    "diagnostico": [
     {
      "p": "¿Qué es un WAR?",
      "o": [
       "Una aplicación web empaquetada",
       "Un registro de errores",
       "Un usuario de Tomcat",
       "Una zona DNS"
      ],
      "c": 0
     },
     {
      "p": "Despliegas `tienda.war`. ¿En qué ruta se publica?",
      "o": [
       "/",
       "/tienda",
       "/webapps",
       "/war"
      ],
      "c": 1
     },
     {
      "p": "¿Qué servidor suele ir delante, de cara al público?",
      "o": [
       "Tomcat",
       "El servidor web (proxy)",
       "El LDAP",
       "El DNS"
      ],
      "c": 1
     }
    ],
    "pasos": [
     {
      "t": "explica",
      "base": true,
      "md": [
       "**Tomcat** ejecuta aplicaciones Java empaquetadas en **WAR**. Cada WAR se publica en la ruta que marca su nombre (`ROOT.war` en la raíz).",
       "Se puede desplegar copiándolo, con el **Manager web** o con el **Manager de texto** (la forma automatizable)."
      ],
      "otra": "Un WAR es como un mueble en caja plana con sus instrucciones; Tomcat es el local donde se monta, y el nombre de la caja decide en qué sala se coloca.",
      "tema": "Tomcat"
     },
     {
      "t": "test",
      "p": "Quieres automatizar los despliegues desde un script. ¿Qué forma eliges?",
      "o": [
       "Manager web",
       "Manager de texto con curl",
       "Copiar por escritorio remoto",
       "Editar server.xml a mano"
      ],
      "c": 1
     },
     {
      "t": "abierta",
      "p": "Despliegas un WAR y recibes un 404. ¿Qué compruebas primero?",
      "modelo": "Que la ruta usada coincide con el nombre del WAR (nautica.war se publica en /nautica) y el registro catalina por si ha fallado el despliegue."
     }
    ],
    "reto": {
     "titulo": "Plan de despliegue sin tocar el navegador",
     "md": [
      "Escribe, en 3 o 4 líneas, el comando o la secuencia de comandos con los que desplegarías `nautica-v2.war` sustituyendo la versión anterior y comprobarías que responde."
     ],
     "criterios": [
      "Usas el manager de texto con `update=true`",
      "Verificas con `curl` o con `/manager/text/list`",
      "No escribes la contraseña en claro en el script"
     ],
     "pista": "`-u deploy` pide la contraseña; también puede leerse de una variable de entorno.",
     "solucion": "`curl -u deploy:$DEPLOY_PASS -T nautica-v2.war \"http://localhost:8090/manager/text/deploy?path=/nautica&update=true\"` y después `curl -s -o /dev/null -w \"%{http_code}\" http://localhost:8090/nautica/` (debe dar 200)."
    },
    "cierre": "Tomcat ejecuta WAR: el nombre fija la ruta y el manager de texto permite automatizar el despliegue."
   }
  },
  {
   "id": "seguridad",
   "titulo": "Usuarios, realms, seguridad y sesiones",
   "objetivos": [
    "Definir usuarios y roles en Tomcat.",
    "Conectar Tomcat con LDAP mediante un JNDIRealm.",
    "Aplicar medidas de seguridad (válvulas, roles, cookies) y entender las sesiones."
   ],
   "claves": [
    "tomcat-users.xml: usuarios y roles de UserDatabaseRealm",
    "manager-gui frente a manager-script",
    "JNDIRealm: usuarios y roles desde LDAP",
    "El rol de web.xml debe coincidir con el nombre del grupo",
    "RemoteAddrValve, ErrorReportValve",
    "JSESSIONID y session-timeout; HttpOnly"
   ],
   "bloques": [
    {
     "t": "md",
     "md": [
      "En `conf/tomcat-users.xml` se definen **roles** y **usuarios**. Para el Manager hay roles separados: `manager-gui` (interfaz web) y `manager-script` (orden de texto). Se aplica el **mínimo privilegio**: un usuario por función, contraseñas fuertes y el fichero fuera de Git.",
      "Un **Realm** es la fuente de usuarios y roles: `UserDatabaseRealm` lee `tomcat-users.xml`, `JNDIRealm` consulta un directorio **LDAP** y `CombinedRealm` combina varios."
     ]
    },
    {
     "t": "code",
     "titulo": "Realm contra el LDAP de la UT6",
     "code": "<Realm className=\"org.apache.catalina.realm.JNDIRealm\"\n       connectionURL=\"ldap://ldap:389\"\n       userPattern=\"uid={0},ou=people,dc=nautica,dc=local\"\n       roleBase=\"ou=groups,dc=nautica,dc=local\"\n       roleName=\"cn\" roleSearch=\"(member={0})\" />"
    },
    {
     "t": "idea",
     "md": "Tomcat comprueba la contraseña con un **bind** (UT6) y obtiene los roles de los **grupos** de los que el usuario es miembro. En el `web.xml` de la aplicación, el rol de `security-constraint` debe **coincidir con el nombre del grupo** (`cn`) que devuelve el realm."
    },
    {
     "t": "tabla",
     "cab": [
      "Medida",
      "Para qué"
     ],
     "filas": [
      [
       "`RemoteAddrValve`",
       "Restringir el Manager a determinadas direcciones."
      ],
      [
       "`ErrorReportValve`",
       "Ocultar versión y detalles en las páginas de error."
      ],
      [
       "`HttpOnly` en la cookie",
       "Que los scripts no puedan leer la cookie de sesión."
      ],
      [
       "Quitar aplicaciones de ejemplo",
       "Reducir la superficie de ataque."
      ],
      [
       "No publicar el 8080",
       "Que solo el proxy llegue a Tomcat."
      ]
     ]
    },
    {
     "t": "md",
     "md": "**Sesiones.** Tomcat identifica a cada visitante con una cookie (`JSESSIONID`) y guarda sus datos en memoria. El tiempo de inactividad se fija con `session-timeout` (minutos) en el `web.xml`. Con varios servidores hay que compartir o replicar las sesiones, o fijar al usuario a un servidor."
    },
    {
     "t": "test",
     "p": "Accedes al Manager con usuario y rol correctos y recibes 403. Tomcat está en Docker. ¿Cuál es la causa más probable?",
     "o": [
      "Falta manager-script",
      "La válvula de acceso por IP no admite tu dirección",
      "El WAR está mal empaquetado",
      "El session-timeout es corto"
     ],
     "c": 1,
     "e": "Un 403 con credenciales válidas apunta al filtrado por dirección; desde Docker llegas con una IP interna, no con 127.0.0.1."
    },
    {
     "t": "completar",
     "p": "Completa: la cookie con la que Tomcat identifica la sesión de cada visitante se llama ___.",
     "texto": "se llama ___",
     "r": [
      [
       "JSESSIONID",
       "jsessionid"
      ]
     ]
    },
    {
     "t": "abierta",
     "p": "Diferencia un error 401 de un error 403 al acceder a una zona protegida de Tomcat.",
     "modelo": "El 401 indica que no se ha autenticado o que las credenciales o el rol son incorrectos; el 403 indica que el usuario está identificado pero no se le permite el acceso (por ejemplo, por una válvula de dirección o por no tener el rol requerido)."
    },
    {
     "t": "practica",
     "titulo": "Entra con un usuario de LDAP",
     "objetivo": "Comprobar que Tomcat autentica y autoriza contra el LDAP de la UT6.",
     "pasos": [
      {
       "md": "Configura el JNDIRealm en `server.xml` apuntando al servicio `ldap` de tu proyecto y reinicia Tomcat."
      },
      {
       "md": "Protege `/admin/*` con `security-constraint` para el rol `admins` (el grupo del LDAP)."
      },
      {
       "md": "Entra con un usuario miembro del grupo y con otro que no lo sea."
      }
     ],
     "esperado": "El miembro del grupo accede (200); el que no lo es recibe 403, y con una contraseña incorrecta, 401."
    }
   ],
   "tutor": {
    "diagnostico": [
     {
      "p": "¿Qué es un Realm?",
      "o": [
       "Un servidor DNS",
       "La fuente de usuarios y roles",
       "Un tipo de WAR",
       "Un puerto"
      ],
      "c": 1
     },
     {
      "p": "¿Para qué sirve manager-script?",
      "o": [
       "Acceder al Manager web",
       "Usar la API de texto del Manager (curl)",
       "Crear zonas DNS",
       "Cifrar el HTTPS"
      ],
      "c": 1
     },
     {
      "p": "¿Qué cookie identifica la sesión?",
      "o": [
       "JSESSIONID",
       "SESSION_DNS",
       "LDAPCOOKIE",
       "TOMID"
      ],
      "c": 0
     }
    ],
    "pasos": [
     {
      "t": "explica",
      "base": true,
      "md": [
       "Un **Realm** responde a dos preguntas: ¿quién eres? (contraseña) y ¿qué puedes hacer? (roles). Con `JNDIRealm` las dos se contestan en tu LDAP: la contraseña con un **bind** y los roles con los **grupos**.",
       "La aplicación declara qué rol necesita cada ruta en su `web.xml`, y ese rol debe llamarse como el grupo."
      ],
      "otra": "Es como una discoteca: el portero (el Realm) mira tu documento en el registro (LDAP) y la lista de invitados (grupos) decide a qué zona entras.",
      "tema": "Realms y roles"
     },
     {
      "t": "test",
      "p": "El web.xml exige el rol «admins» y el usuario existe en LDAP, pero recibe 403. ¿Qué compruebas?",
      "o": [
       "Que el usuario es miembro del grupo cuyo cn es admins",
       "El TTL de la zona DNS",
       "Que existe un registro MX",
       "El puerto 53"
      ],
      "c": 0
     },
     {
      "t": "abierta",
      "p": "¿Por qué no se deja la contraseña del usuario de despliegue escrita en el repositorio?",
      "modelo": "Porque cualquiera con acceso al repositorio (incluso a su historial) podría usarla para desplegar o administrar el servidor; las credenciales se guardan fuera de Git, en variables de entorno o secretos."
     }
    ],
    "reto": {
     "titulo": "Un 401 que no debería salir",
     "md": [
      "Un usuario de LDAP escribe bien su contraseña y recibe 401 al entrar en `/manager/html`. Da tres causas posibles y cómo las comprobarías."
     ],
     "criterios": [
      "Mencionas el rol (manager-gui) que no tiene",
      "Mencionas el realm mal configurado (userPattern, connectionURL)",
      "Propones revisar el registro de Tomcat o hacer un ldapwhoami"
     ],
     "pista": "Un 401 es de identificación: usuario, contraseña o rol.",
     "solucion": "Falta el rol `manager-gui` (grupo LDAP o tomcat-users.xml); el JNDIRealm tiene mal el `userPattern` o la URL; el usuario no está en el directorio. Se comprueba con `ldapwhoami` y mirando `catalina.log`."
    },
    "cierre": "Los realms dan usuarios y roles (archivo o LDAP); el rol de la aplicación debe coincidir con el grupo; se completa con válvulas, cookies seguras y un tiempo de sesión razonable."
   }
  },
  {
   "id": "proxy",
   "titulo": "Proxy inverso, pruebas y despliegue automático",
   "objetivos": [
    "Explicar la función de un proxy inverso con HTTPS delante de Tomcat.",
    "Distinguir pruebas de funcionamiento y de rendimiento e interpretar k6.",
    "Describir un despliegue automático con verificación y vuelta atrás."
   ],
   "claves": [
    "Proxy inverso: termina HTTPS, oculta Tomcat, filtra rutas",
    "X-Forwarded-Proto y X-Real-IP",
    "Funcionamiento (curl, health check) y rendimiento (k6)",
    "VU, p95, umbral",
    "Despliegue automático: construir, desplegar, verificar y volver atrás",
    "Contraseñas nunca en el script"
   ],
   "bloques": [
    {
     "t": "md",
     "md": "Se coloca **Nginx** delante de Tomcat: termina el **HTTPS**, oculta Tomcat y filtra rutas (`/manager/` prohibido). Tomcat deja de estar expuesto: solo el proxy lo alcanza."
    },
    {
     "t": "code",
     "titulo": "Proxy a Tomcat",
     "code": "location / {\n    proxy_pass http://tomcat:8080;\n    proxy_set_header Host              $host;\n    proxy_set_header X-Real-IP         $remote_addr;\n    proxy_set_header X-Forwarded-Proto $scheme;\n}"
    },
    {
     "t": "idea",
     "md": "Entre el proxy y Tomcat la conexión es HTTP. Las cabeceras `X-Forwarded-*` son la única forma de que la aplicación sepa que el cliente usó **HTTPS** y cuál es su **IP real**."
    },
    {
     "t": "h",
     "txt": "Probar: funcionamiento y rendimiento"
    },
    {
     "t": "tabla",
     "cab": [
      "",
      "Funcionamiento",
      "Rendimiento"
     ],
     "filas": [
      [
       "**Pregunta**",
       "¿Responde lo esperado?",
       "¿Aguanta la carga?"
      ],
      [
       "**Herramienta**",
       "`curl`, health check.",
       "`k6`, JMeter, Apache Bench."
      ],
      [
       "**Mide**",
       "Código HTTP, autenticación correcta e incorrecta.",
       "Peticiones por segundo, tiempo de respuesta (media y p95), % de errores."
      ]
     ]
    },
    {
     "t": "md",
     "md": "Con **k6** se simulan **usuarios virtuales (VU)** durante un tiempo y se fijan **umbrales** (por ejemplo, errores < 1 % y p95 < 500 ms): la prueba **falla** si no se cumplen. El **p95** es el tiempo que no supera el 95 % de las peticiones."
    },
    {
     "t": "h",
     "txt": "Despliegue automático"
    },
    {
     "t": "md",
     "md": "Un script (o una tarea de integración continua) debe **construir**, **desplegar**, **verificar** (health check) y, si falla, **avisar** o **volver** a la versión anterior. La contraseña del usuario de despliegue **nunca** va en el script: se lee de una variable de entorno o de un secreto de la plataforma."
    },
    {
     "t": "test",
     "p": "En k6, ¿qué significa «p95 < 500 ms»?",
     "o": [
      "La media es 95 ms",
      "El 95 % de las peticiones responde en menos de 500 ms",
      "Hay 95 usuarios virtuales",
      "El 95 % devuelve un 500"
     ],
     "c": 1,
     "e": "El percentil 95 es el tiempo que no supera el 95 % de las peticiones."
    },
    {
     "t": "ordenar",
     "p": "Ordena el ciclo de un despliegue automático:",
     "items": [
      "Construir el WAR",
      "Desplegarlo con el manager de texto",
      "Verificar con un health check",
      "Avisar o volver a la versión anterior si falla"
     ],
     "e": "Se construye, se despliega, se verifica y solo si la verificación falla se avisa o se vuelve atrás."
    },
    {
     "t": "practica",
     "titulo": "Prueba tu aplicación detrás del proxy",
     "objetivo": "Comprobar HTTPS, el bloqueo de /manager/ y el rendimiento.",
     "pasos": [
      {
       "md": "Con el proxy en marcha, `curl -sk https://localhost:8443/nautica/` debe dar 200."
      },
      {
       "md": "Comprueba que `curl -sk -o /dev/null -w \"%{http_code}\" https://localhost:8443/manager/html` da 403."
      },
      {
       "md": "Ejecuta k6 con 10 y con 50 usuarios virtuales y compara p95 y % de errores."
      }
     ],
     "esperado": "200 en la aplicación, 403 en el Manager y una tabla comparando p95 y errores con 10 y 50 VU."
    },
    {
     "t": "abierta",
     "p": "Tu script de despliegue sube el WAR y el health check falla. ¿Qué debe hacer?",
     "modelo": "Avisar del fallo y volver a la versión anterior en lugar de dejar la aplicación rota, devolviendo un código de error. La contraseña se lee de una variable de entorno, no del script."
    }
   ],
   "tutor": {
    "diagnostico": [
     {
      "p": "¿Qué hace un proxy inverso?",
      "o": [
       "Recibe al público y reenvía a la aplicación",
       "Ejecuta los servlets",
       "Guarda los usuarios",
       "Resuelve nombres"
      ],
      "c": 0
     },
     {
      "p": "¿Qué mide k6?",
      "o": [
       "Peticiones por segundo, tiempos y errores bajo carga",
       "La sintaxis del zone file",
       "La contraseña del LDAP",
       "El tamaño del WAR"
      ],
      "c": 0
     },
     {
      "p": "¿Qué es un health check?",
      "o": [
       "Una comprobación de que la aplicación responde tras desplegar",
       "Un tipo de registro DNS",
       "Un rol de Tomcat",
       "Un cortafuegos"
      ],
      "c": 0
     }
    ],
    "pasos": [
     {
      "t": "explica",
      "base": true,
      "md": [
       "El **proxy inverso** es la puerta de entrada: recibe el HTTPS, oculta Tomcat y decide qué rutas se pueden pedir.",
       "Las **pruebas** responden a dos preguntas: ¿funciona? (curl, health check) y ¿aguanta? (k6, con umbrales). Y el **despliegue automático** cierra el ciclo con una verificación y una salida si falla."
      ],
      "otra": "El proxy es la recepción de un edificio: nadie sube a las oficinas (Tomcat) sin pasar por ella, y recepción decide quién entra a qué planta.",
      "tema": "Proxy y pruebas"
     },
     {
      "t": "test",
      "p": "¿Qué cabecera permite a la aplicación saber que el cliente usó HTTPS si el proxy habla HTTP con Tomcat?",
      "o": [
       "Host",
       "X-Forwarded-Proto",
       "Content-Type",
       "Accept"
      ],
      "c": 1
     },
     {
      "t": "abierta",
      "p": "¿Por qué no se prueba el rendimiento contra el servidor de producción?",
      "modelo": "Porque una prueba de carga puede saturar el servicio y afectar a los usuarios reales; se hace en un entorno de pruebas parecido a producción, vigilando los registros."
     }
    ],
    "reto": {
     "titulo": "Umbrales razonables",
     "md": [
      "Propón tres umbrales para una prueba k6 de la aplicación Náutica con 50 usuarios y explica por qué los eliges."
     ],
     "criterios": [
      "Un umbral de errores (por ejemplo < 1 %)",
      "Un umbral de tiempo con p95",
      "Justificas que la prueba debe fallar si no se cumplen"
     ],
     "pista": "Piensa en lo que notaría un usuario: errores y lentitud.",
     "solucion": "`http_req_failed < 1 %`, `http_req_duration p(95) < 500 ms` y una tasa mínima de peticiones. La prueba debe fallar si se superan para detectarlo en la integración continua antes de llegar a producción."
    },
    "cierre": "Un proxy con HTTPS protege y oculta Tomcat; se prueba el funcionamiento y el rendimiento con umbrales, y el despliegue automático construye, despliega, verifica y vuelve atrás si falla."
   }
  }
 ],
 "testUnaPagina": true,
 "cuestionario": [
  {
   "s": "tomcat",
   "n": "f",
   "p": "¿Qué diferencia principal hay entre un servidor web (Nginx) y un servidor de aplicaciones (Tomcat)?",
   "o": [
    "El web ejecuta servlets; el de aplicaciones solo entrega HTML",
    "El servidor de aplicaciones ejecuta el código de la aplicación; el web entrega ficheros y hace de proxy",
    "Ninguna: son el mismo software con distinto nombre",
    "El web solo funciona con HTTPS; el de aplicaciones, con HTTP"
   ],
   "c": 1,
   "e": "Nginx sirve estáticos, hace proxy y termina TLS. Tomcat ejecuta servlets/JSP/aplicaciones Java y gestiona sesiones. Habitualmente el web va delante y Tomcat detrás."
  },
  {
   "s": "tomcat",
   "n": "f",
   "p": "¿Qué es un archivo WAR?",
   "o": [
    "Un registro de accesos de Tomcat",
    "Un fichero de configuración del proxy",
    "Una copia de seguridad de la base de datos",
    "Una aplicación web empaquetada (un ZIP con WEB-INF/web.xml y el contenido)"
   ],
   "c": 3,
   "e": "El WAR es la unidad de despliegue de una aplicación Java web. Tomcat lo despliega copiándolo a webapps o con el Manager."
  },
  {
   "s": "tomcat",
   "n": "f",
   "p": "Se copia nautica.war a webapps/ de Tomcat. ¿En qué ruta queda publicada la aplicación?",
   "o": [
    "/ (la raíz)",
    "/webapps/nautica",
    "/nautica.war/index",
    "/nautica"
   ],
   "c": 3,
   "e": "El nombre del WAR fija el contexto: nautica.war se publica en /nautica. Solo ROOT.war se publica en la raíz."
  },
  {
   "s": "tomcat",
   "n": "n",
   "p": "¿Cómo se publica una aplicación en la raíz del servidor (http://servidor:8090/) en lugar de en una subruta?",
   "o": [
    "Poniendo el WAR en la carpeta conf/",
    "Cambiando el puerto del Connector a 80",
    "Llamando ROOT.war al fichero",
    "Añadiendo manager-gui al usuario"
   ],
   "c": 2,
   "e": "El contexto raíz se consigue con ROOT.war. El puerto del Connector no cambia la ruta, y los roles de usuario no tienen que ver con el contexto."
  },
  {
   "s": "seguridad",
   "n": "f",
   "p": "¿En qué fichero se definen por defecto los usuarios y roles de Tomcat (UserDatabaseRealm)?",
   "o": [
    "conf/tomcat-users.xml",
    "conf/server.xml",
    "webapps/ROOT/index.html",
    "logs/catalina.out"
   ],
   "c": 0,
   "e": "tomcat-users.xml contiene los usuarios y roles que lee el UserDatabaseRealm. server.xml define la estructura (Connector, Engine, Host, Realm...)."
  },
  {
   "s": "seguridad",
   "n": "n",
   "p": "¿Qué diferencia hay entre los roles manager-gui y manager-script?",
   "o": [
    "manager-gui da acceso a la interfaz web; manager-script, a la API de texto (curl)",
    "manager-gui permite desplegar y manager-script solo listar",
    "Son equivalentes; basta con uno",
    "manager-script da acceso a la base de datos"
   ],
   "c": 0,
   "e": "Son roles separados siguiendo el mínimo privilegio: el navegador necesita manager-gui; las órdenes /manager/text/... con curl necesitan manager-script."
  },
  {
   "s": "seguridad",
   "n": "n",
   "p": "¿Para qué sirve el JNDIRealm de Tomcat?",
   "o": [
    "Para balancear la carga entre dos Tomcat",
    "Para cifrar el tráfico entre el proxy y Tomcat",
    "Para guardar las sesiones en disco",
    "Para consultar un directorio LDAP y comprobar usuarios y roles"
   ],
   "c": 3,
   "e": "El JNDIRealm hace un bind contra el LDAP para validar la contraseña y busca los grupos del usuario para obtener sus roles."
  },
  {
   "s": "seguridad",
   "n": "n",
   "p": "El web.xml de la aplicación exige el rol «admins» para /admin/*. ¿Qué debe cumplirse para que un usuario de LDAP entre?",
   "o": [
    "Que el usuario esté en tomcat-users.xml con manager-gui",
    "Que el realm devuelva un rol con ese mismo nombre (el cn de un grupo del que es miembro)",
    "Que el usuario tenga el atributo mail",
    "Que el grupo se llame distinto en LDAP y en web.xml"
   ],
   "c": 1,
   "e": "El rol del web.xml debe coincidir con el nombre del grupo (roleName=cn) que devuelve el realm. Si no coincide, hay 403 aunque la contraseña sea correcta."
  },
  {
   "s": "tomcat",
   "n": "n",
   "p": "Quieres automatizar el despliegue de un WAR desde un script. ¿Qué forma es la más adecuada?",
   "o": [
    "Subir el WAR a mano con el Manager web",
    "Copiar el WAR por el escritorio remoto",
    "El manager de texto con curl (/manager/text/deploy?path=...&update=true)",
    "Reiniciar Tomcat con el WAR dentro de conf/"
   ],
   "c": 2,
   "e": "El manager de texto se maneja con una orden HTTP, que es lo que se puede meter en un script o en una tarea de integración continua. update=true permite sustituir la versión anterior."
  },
  {
   "s": "proxy",
   "n": "n",
   "p": "¿Qué función cumple un proxy inverso (Nginx) delante de Tomcat?",
   "o": [
    "Ejecuta los servlets en lugar de Tomcat",
    "Guarda las contraseñas de los usuarios",
    "Termina el HTTPS, oculta Tomcat y filtra rutas como /manager/",
    "Sustituye al servidor DNS"
   ],
   "c": 2,
   "e": "El proxy recibe al público, cifra, reenvía a la aplicación y puede prohibir rutas. Tomcat deja de estar expuesto directamente."
  },
  {
   "s": "proxy",
   "n": "d",
   "p": "Nginx reenvía a Tomcat sin la cabecera X-Forwarded-Proto. ¿Qué problema puede tener la aplicación?",
   "o": [
    "Cree que la petición llegó por HTTP y puede generar enlaces o redirecciones sin HTTPS",
    "No puede abrir ninguna sesión",
    "Tomcat rechaza la conexión con un 401",
    "No se puede ejecutar el WAR"
   ],
   "c": 0,
   "e": "Entre el proxy y Tomcat va HTTP; la cabecera X-Forwarded-Proto es la única forma de que la aplicación sepa que el cliente usó HTTPS (y X-Real-IP, su IP real)."
  },
  {
   "s": "seguridad",
   "n": "f",
   "p": "¿Qué es JSESSIONID?",
   "o": [
    "El identificador de un WAR",
    "El usuario administrador por defecto",
    "El nombre del realm LDAP",
    "La cookie con la que Tomcat identifica la sesión de cada visitante"
   ],
   "c": 3,
   "e": "Tomcat guarda los datos de la sesión en memoria y los asocia al visitante mediante esa cookie. Conviene marcarla HttpOnly."
  },
  {
   "s": "proxy",
   "n": "n",
   "p": "En una prueba de carga con k6, ¿qué significa «p95 < 500 ms»?",
   "o": [
    "El 95 % de las peticiones responde en menos de 500 ms",
    "La media de todas las peticiones es 95 ms",
    "Se simulan 95 usuarios durante 500 ms",
    "El 95 % de las peticiones debe devolver el código 500"
   ],
   "c": 0,
   "e": "El percentil 95 es el tiempo que no supera el 95 % de las peticiones. Se usa como umbral para que la prueba falle si el servicio se ralentiza."
  },
  {
   "s": "seguridad",
   "n": "d",
   "p": "Accedes al Manager con un usuario y rol correctos, pero recibes 403. Tomcat corre en Docker y accedes desde tu equipo. ¿Cuál es la causa más probable?",
   "o": [
    "Falta el rol manager-script",
    "El WAR está mal empaquetado",
    "La válvula de acceso por IP (RemoteAddrValve) no admite la dirección con la que llegas, que es una IP interna de Docker",
    "El session-timeout es demasiado corto"
   ],
   "c": 2,
   "e": "Un 401 significa credenciales o rol incorrectos; un 403 con usuario válido apunta al filtrado por dirección. Desde Docker no se llega con 127.0.0.1, sino con la IP de la red de Docker."
  },
  {
   "s": "proxy",
   "n": "d",
   "p": "Tu script de despliegue sube el WAR y el health check falla. ¿Cuál es el comportamiento correcto?",
   "o": [
    "Dejar la versión rota y continuar con la siguiente tarea",
    "Borrar Tomcat y reinstalarlo",
    "Escribir la contraseña en el script para reintentar sin pedirla",
    "Avisar y volver a la versión anterior; la contraseña se lee de una variable de entorno, no del script"
   ],
   "c": 3,
   "e": "Un despliegue automático debe construir, desplegar, verificar y, si falla, avisar o volver atrás. Las credenciales nunca van dentro del script."
  },
  {
   "s": "tomcat",
   "n": "f",
   "p": "En la arquitectura de Tomcat, ¿qué es un Context?",
   "o": [
    "El puerto del Connector",
    "La fuente de usuarios y roles",
    "Una aplicación web desplegada dentro de un Host",
    "El fichero de registro de accesos"
   ],
   "c": 2,
   "e": "Connector (entrada HTTP) → Engine → Host (dominio virtual) → Context (cada aplicación). La fuente de usuarios es el Realm."
  },
  {
   "s": "tomcat",
   "n": "n",
   "p": "Una aplicación antigua usa paquetes javax.servlet y falla al desplegarla en Tomcat 10.1. ¿Qué es lo más probable?",
   "o": [
    "Tomcat 10 usa los paquetes jakarta.*; la aplicación debe migrarse o usarse con Tomcat 9",
    "El WAR tiene el nombre incorrecto",
    "Falta el rol manager-gui",
    "El proxy no envía X-Forwarded-Proto"
   ],
   "c": 0,
   "e": "Desde Tomcat 10 el espacio de nombres es jakarta.*, no javax.*. Es una incompatibilidad típica al desplegar aplicaciones antiguas."
  },
  {
   "s": "seguridad",
   "n": "n",
   "p": "¿Qué consigue marcar la cookie de sesión como HttpOnly?",
   "o": [
    "Que solo viaje por HTTPS",
    "Que caduque a los 5 minutos",
    "Que se guarde en el servidor LDAP",
    "Que los scripts del navegador (JavaScript) no puedan leerla, dificultando su robo"
   ],
   "c": 3,
   "e": "HttpOnly protege la cookie frente a scripts (XSS). Para que solo viaje por HTTPS se usa la marca Secure; el tiempo lo fija el session-timeout."
  },
  {
   "s": "proxy",
   "n": "f",
   "p": "¿Qué tipo de prueba mide peticiones por segundo, tiempo de respuesta y porcentaje de errores bajo carga simulada?",
   "o": [
    "Una prueba de funcionamiento con curl",
    "Un named-checkzone",
    "Una prueba de rendimiento, por ejemplo con k6",
    "Un bind de LDAP"
   ],
   "c": 2,
   "e": "El rendimiento se mide simulando usuarios virtuales durante un tiempo. Con curl se comprueba que responde lo esperado, pero no cuánto aguanta."
  },
  {
   "s": "proxy",
   "n": "n",
   "p": "¿Qué debe hacer, en orden, un despliegue automático bien hecho?",
   "o": [
    "Desplegar, borrar la versión anterior y apagar el servidor",
    "Construir, desplegar, verificar (health check) y avisar o volver atrás si falla",
    "Verificar, construir y desplegar",
    "Desplegar y confiar en que funciona"
   ],
   "c": 1,
   "e": "Un despliegue automático cierra el ciclo con una verificación y una salida si falla; sin eso, un error llega a producción sin que nadie lo vea."
  }
 ]
});
