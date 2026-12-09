/*
 * UT6 · Servicios de red: DNS y LDAP
 * Contenido de la unidad. Cómo editarlo: ver GUIA_PROFESOR.md
 */
DAW.unidad({
 "id": "ut6",
 "secciones": [
  {
   "id": "dns",
   "titulo": "DNS: de un nombre a una dirección",
   "objetivos": [
    "Explicar cómo se resuelve un nombre y qué papel tienen la caché y el TTL.",
    "Distinguir servidor autoritativo y recursivo.",
    "Reconocer los registros SOA, NS, A, CNAME, MX, TXT y PTR."
   ],
   "claves": [
    "DNS: base de datos distribuida y jerárquica que traduce nombres en IP",
    "Resolutor (recursivo) frente a servidor autoritativo",
    "Caché y TTL: cuánto tiempo se reutiliza una respuesta",
    "Registros: SOA, NS, A/AAAA, CNAME, MX, TXT, PTR",
    "Puerto 53"
   ],
   "bloques": [
    {
     "t": "md",
     "md": [
      "Los equipos se comunican por IP, pero las personas usamos nombres. En Náutica Bahía, quien escribe `tienda.nauticabahia.es` espera llegar a la tienda sin saber en qué IP está. De esa traducción se encarga el **DNS**, una base de datos **distribuida y jerárquica**: la raíz (`.`), los dominios de primer nivel (`.es`), los dominios de las organizaciones (`nauticabahia.es`) y sus subdominios.",
      "Tu equipo pregunta a un **resolutor**. Si no tiene la respuesta en su **caché**, recorre la jerarquía hasta llegar a los **servidores autoritativos** de la zona, que son los que conocen la respuesta, y la guarda durante su **TTL**."
     ]
    },
    {
     "t": "tabla",
     "cab": [
      "",
      "Servidor autoritativo",
      "Servidor recursivo (resolutor)"
     ],
     "filas": [
      [
       "**Qué hace**",
       "Responde con los datos de su zona.",
       "Busca la respuesta por ti, recorriendo la jerarquía."
      ],
      [
       "**Caché**",
       "No la necesita: tiene los datos originales.",
       "Sí: guarda las respuestas durante su TTL."
      ],
      [
       "**Ejemplo**",
       "El BIND de la empresa con la zona `nautica.local`.",
       "El DNS de tu proveedor o uno público."
      ]
     ]
    },
    {
     "t": "h",
     "txt": "Registros más habituales"
    },
    {
     "t": "tabla",
     "cab": [
      "Registro",
      "Para qué sirve"
     ],
     "filas": [
      [
       "`SOA`",
       "Origen de la zona: servidor principal, contacto, número de serie y tiempos."
      ],
      [
       "`NS`",
       "Servidores de nombres autoritativos de la zona."
      ],
      [
       "`A` / `AAAA`",
       "Nombre → IPv4 / IPv6."
      ],
      [
       "`CNAME`",
       "Alias: un nombre apunta a otro nombre (no a una IP)."
      ],
      [
       "`MX`",
       "Servidor de correo, con prioridad (menor = preferido)."
      ],
      [
       "`TXT`",
       "Texto libre: verificaciones y políticas de correo."
      ],
      [
       "`PTR`",
       "IP → nombre (resolución inversa)."
      ]
     ]
    },
    {
     "t": "idea",
     "md": "El **TTL** explica por qué un cambio de DNS «tarda en verse»: las cachés siguen usando la respuesta antigua hasta que caduca. Antes de una migración, los profesionales **bajan el TTL** unos días antes."
    },
    {
     "t": "test",
     "p": "¿Qué registro DNS se usa para crear un alias que apunta a otro nombre?",
     "o": [
      "A",
      "CNAME",
      "MX",
      "PTR"
     ],
     "c": 1,
     "e": "CNAME hace que un nombre apunte a otro nombre. A apunta a una IPv4, MX al correo y PTR hace la resolución inversa."
    },
    {
     "t": "relacionar",
     "p": "Relaciona cada registro con su función:",
     "pares": [
      [
       "A",
       "Nombre → dirección IPv4"
      ],
      [
       "MX",
       "Servidor de correo con prioridad"
      ],
      [
       "PTR",
       "Dirección → nombre (zona inversa)"
      ],
      [
       "NS",
       "Servidores autoritativos de la zona"
      ]
     ]
    },
    {
     "t": "completar",
     "p": "Completa: la respuesta de un DNS se reutiliza desde la ___ hasta que se agota su TTL.",
     "texto": "la respuesta se reutiliza desde la ___",
     "r": [
      [
       "caché",
       "cache",
       "caché del resolutor"
      ]
     ]
    },
    {
     "t": "abierta",
     "p": "Cambias la IP del servidor web en la zona, pero algunos usuarios siguen llegando a la IP antigua durante horas. Explica por qué y cómo lo habrías evitado.",
     "modelo": "Porque los resolutores y equipos de los usuarios tienen la respuesta antigua en caché hasta que se agota su TTL. Se evita bajando el TTL del registro con antelación (por ejemplo a 300 segundos) unos días antes del cambio y subiéndolo de nuevo después."
    }
   ],
   "tutor": {
    "diagnostico": [
     {
      "p": "¿Qué traduce el DNS?",
      "o": [
       "Nombres en direcciones IP",
       "Contraseñas en hashes",
       "IP privadas en IP públicas",
       "Archivos en carpetas"
      ],
      "c": 0
     },
     {
      "p": "¿Qué es el TTL?",
      "o": [
       "El puerto del servidor",
       "El tiempo que una respuesta puede permanecer en caché",
       "El número de registros de la zona",
       "El nombre del servidor principal"
      ],
      "c": 1
     },
     {
      "p": "¿Qué servidor tiene los datos originales de una zona?",
      "o": [
       "El recursivo",
       "El de caché del navegador",
       "El autoritativo",
       "El de correo"
      ],
      "c": 2
     }
    ],
    "pasos": [
     {
      "t": "explica",
      "base": true,
      "md": [
       "El DNS funciona como una gran agenda repartida: nadie la tiene entera, pero todos saben a quién preguntar. Un **resolutor** pregunta por ti y recuerda lo que averigua (**caché**) durante el **TTL**.",
       "Los datos de cada dominio los guarda su servidor **autoritativo**, en un fichero de **zona** con **registros** (A, CNAME, MX, NS, SOA, TXT, PTR)."
      ],
      "otra": "Es como preguntar a recepción por el despacho de alguien: si ya lo han preguntado antes, te lo dicen de memoria (caché); si no, llaman al departamento correspondiente (autoritativo). Lo que apuntan en la libreta caduca cuando pasa el TTL.",
      "tema": "DNS"
     },
     {
      "t": "test",
      "p": "Un cambio de registro tarda en verse en algunos equipos. ¿Cuál es la causa más probable?",
      "o": [
       "El servidor autoritativo está apagado",
       "Las cachés usan la respuesta antigua hasta que caduca su TTL",
       "El registro SOA ha desaparecido",
       "Falta un registro PTR"
      ],
      "c": 1
     },
     {
      "t": "abierta",
      "p": "Explica con tus palabras la diferencia entre un servidor autoritativo y uno recursivo.",
      "modelo": "El autoritativo tiene los datos de una zona y responde con autoridad; el recursivo (resolutor) busca la respuesta preguntando por la jerarquía en nombre del cliente y la guarda en caché."
     }
    ],
    "reto": {
     "titulo": "Diseña los registros de una web",
     "md": [
      "Náutica Bahía quiere que `nauticabahia.es` y `tienda.nauticabahia.es` lleguen al mismo servidor (IP 192.168.1.20) y que el correo lo reciba `mail.nauticabahia.es` (192.168.1.30). Escribe los registros necesarios."
     ],
     "criterios": [
      "Un A para el servidor web y otro para el de correo",
      "`tienda` como CNAME (alias) del nombre del servidor, no como otra IP",
      "Un MX con prioridad que apunta a un nombre, no a una IP"
     ],
     "pista": "El MX apunta a un nombre; ese nombre necesita su propio registro A.",
     "solucion": "`@ IN A 192.168.1.20` · `tienda IN CNAME @` (o a `www`) · `mail IN A 192.168.1.30` · `@ IN MX 10 mail.nauticabahia.es.` (con el punto final)."
    },
    "cierre": "El DNS traduce nombres en IP mediante una jerarquía de servidores; las cachés guardan las respuestas durante su TTL y cada zona se describe con registros."
   }
  },
  {
   "id": "bind",
   "titulo": "BIND: montar y comprobar una zona",
   "objetivos": [
    "Describir la configuración de una zona en BIND.",
    "Escribir un fichero de zona con SOA, NS, A, CNAME y MX.",
    "Comprobar y recargar la zona, y consultarla con dig."
   ],
   "claves": [
    "named.conf declara las zonas y su fichero",
    "Los nombres completos acaban en punto",
    "El número de serie del SOA debe subir con cada cambio",
    "named-checkconf y named-checkzone antes de recargar",
    "dig @servidor para preguntar directamente"
   ],
   "bloques": [
    {
     "t": "md",
     "md": "**BIND** es el servidor DNS más extendido. Su configuración (`named.conf`) declara cada zona y el fichero donde están sus registros. En la práctica de esta unidad lo ejecutas en un contenedor del proyecto `nautica-infra`."
    },
    {
     "t": "code",
     "titulo": "Declarar la zona en named.conf",
     "code": "zone \"nautica.local\" {\n    type master;\n    file \"/etc/bind/zones/db.nautica.local\";\n};"
    },
    {
     "t": "code",
     "titulo": "Fichero de zona",
     "code": "$TTL 3600\n@   IN SOA ns1.nautica.local. admin.nautica.local. (\n        2026111801 3600 900 604800 300 )\n    IN NS ns1.nautica.local.\n    IN MX 10 mail.nautica.local.\nns1    IN A     192.168.1.10\nwww    IN A     192.168.1.20\ntienda IN CNAME www"
    },
    {
     "t": "cuidado",
     "md": "Dos fallos que se repiten siempre: **olvidar el punto final** en un nombre completo (sin punto, BIND le añade el nombre de la zona) y **no subir el número de serie** del SOA tras un cambio."
    },
    {
     "t": "code",
     "titulo": "Comprobar, recargar y consultar",
     "code": "$ named-checkconf /etc/bind/named.conf\n$ named-checkzone nautica.local /etc/bind/zones/db.nautica.local\n$ rndc reload\n$ dig @127.0.0.1 www.nautica.local A +short\n$ dig @127.0.0.1 -x 192.168.1.20 +short"
    },
    {
     "t": "test",
     "p": "¿Qué comando valida el fichero de una zona antes de recargar BIND?",
     "o": [
      "named-checkconf",
      "named-checkzone",
      "rndc reload",
      "ldapsearch"
     ],
     "c": 1,
     "e": "named-checkzone valida una zona concreta; named-checkconf valida la configuración general."
    },
    {
     "t": "ordenar",
     "p": "Ordena los pasos para publicar un cambio en una zona:",
     "items": [
      "Editar el fichero de zona y subir el número de serie",
      "Ejecutar named-checkzone",
      "Ejecutar rndc reload",
      "Consultar con dig @servidor"
     ],
     "e": "Primero el cambio (con la serie subida), luego la comprobación, después la recarga y por último la consulta que demuestra que funciona."
    },
    {
     "t": "profundiza",
     "titulo": "La zona inversa: por qué se escribe al revés",
     "bloques": [
      {
       "t": "md",
       "md": [
        "La zona inversa convierte una IP en un nombre mediante registros **PTR**. Para la red `192.168.1.0/24` la zona se llama `1.168.192.in-addr.arpa`: la dirección se escribe **al revés** porque en el DNS lo más específico va a la izquierda y lo más general a la derecha, al contrario que en las IP.",
        "Con la zona cargada, `dig -x 192.168.1.20` devuelve el nombre asociado."
       ]
      }
     ]
    },
    {
     "t": "practica",
     "titulo": "Añade un registro y compruébalo",
     "objetivo": "Practicar el ciclo editar → comprobar → recargar → consultar.",
     "pasos": [
      {
       "md": "En la zona de tu proyecto añade `blog IN CNAME www` y sube el número de serie."
      },
      {
       "md": "Ejecuta `named-checkzone` y `rndc reload` dentro del contenedor `dns`."
      },
      {
       "md": "Consulta `dig @127.0.0.1 -p 5353 blog.nautica.local` desde tu equipo y comprueba que responde con el alias y la IP de `www`."
      }
     ],
     "esperado": "`dig` devuelve el CNAME hacia `www` y la IP de `www`. Si no responde, revisa el punto final y el número de serie."
    }
   ],
   "tutor": {
    "diagnostico": [
     {
      "p": "¿Qué comando recarga la configuración de BIND sin reiniciar el servicio?",
      "o": [
       "rndc reload",
       "dig",
       "ldapadd",
       "a2ensite"
      ],
      "c": 0
     },
     {
      "p": "En un fichero de zona, ¿qué significa que un nombre completo acabe en punto?",
      "o": [
       "Que es un comentario",
       "Que es un nombre absoluto: no se le añade el de la zona",
       "Que es un alias",
       "Que es una IP"
      ],
      "c": 1
     },
     {
      "p": "¿Para qué se usa `dig @127.0.0.1`?",
      "o": [
       "Para cifrar la consulta",
       "Para preguntar directamente a ese servidor",
       "Para cargar el LDIF",
       "Para listar las zonas"
      ],
      "c": 1
     }
    ],
    "pasos": [
     {
      "t": "explica",
      "base": true,
      "md": [
       "BIND se configura en dos niveles: **named.conf** (qué zonas sirve y dónde está su fichero) y el **fichero de zona** (los registros).",
       "Cada vez que cambias un registro hay que subir el **número de serie** del SOA, comprobar con `named-checkzone`, recargar con `rndc reload` y consultar con `dig @servidor`."
      ],
      "otra": "Es como corregir un documento oficial: cambias el texto, subes el número de versión, pasas el corrector y solo entonces lo publicas.",
      "tema": "BIND"
     },
     {
      "t": "test",
      "p": "Has añadido un registro y `dig` sigue devolviendo la respuesta antigua. ¿Qué revisarías primero?",
      "o": [
       "Que has subido el número de serie y recargado la zona",
       "Que el contenedor tiene memoria",
       "Que el LDAP funciona",
       "Que existe el registro MX"
      ],
      "c": 0
     },
     {
      "t": "abierta",
      "p": "¿Por qué es mejor probar con `dig @servidor` que con el navegador?",
      "modelo": "Porque dig pregunta directamente al servidor indicado y muestra la respuesta tal cual, sin pasar por las cachés del navegador ni del sistema, que pueden devolver datos antiguos."
     }
    ],
    "reto": {
     "titulo": "Encuentra los dos errores",
     "md": [
      "Un compañero ha escrito `ns1 IN A 192.168.1.10`, `tienda IN CNAME www.nautica.local` (sin punto final) y ha cambiado un registro sin tocar la serie. Explica qué problemas habrá y cómo corregirlos."
     ],
     "criterios": [
      "Detectas que el CNAME sin punto queda como `www.nautica.local.nautica.local.`",
      "Propones añadir el punto final",
      "Explicas que hay que subir el número de serie y recargar"
     ],
     "pista": "Fíjate en el punto final y en el contador del SOA.",
     "solucion": "`tienda IN CNAME www.nautica.local.` (con punto) o simplemente `www`; subir el número de serie del SOA; ejecutar `named-checkzone` y `rndc reload`."
    },
    "cierre": "Se declara la zona, se escribe el fichero con SOA/NS/A/CNAME/MX, se sube la serie, se comprueba, se recarga y se consulta con dig @servidor."
   }
  },
  {
   "id": "ldap",
   "titulo": "LDAP: un directorio de usuarios",
   "objetivos": [
    "Explicar la estructura de un directorio LDAP (DIT, DN, atributos, objectClass).",
    "Crear usuarios y grupos con un fichero LDIF.",
    "Explicar cómo una aplicación autentica con un bind."
   ],
   "claves": [
    "Directorio: base de datos en árbol, mucha lectura y poca escritura",
    "DN: nombre único de una entrada",
    "objectClass: define atributos obligatorios y permitidos",
    "LDIF: formato de texto para cargar entradas",
    "Bind: autenticación con DN y contraseña",
    "LDAPS (636) / StartTLS frente a LDAP en claro (389)"
   ],
   "bloques": [
    {
     "t": "md",
     "md": "Un **directorio** es una base de datos en forma de árbol, pensada para leer mucho y escribir poco, que guarda personas, grupos y recursos de una organización. **LDAP** es el protocolo para consultarlo y **OpenLDAP** la implementación libre más usada."
    },
    {
     "t": "code",
     "titulo": "El árbol de Náutica Bahía",
     "code": "dc=nautica,dc=local                 <- raiz (dominio)\n|-- ou=people                       <- unidad organizativa\n|   |-- uid=ana                     <- entrada (una persona)\n|   +-- uid=luis\n+-- ou=groups\n    +-- cn=desarrollo               <- grupo: member = DN de cada miembro"
    },
    {
     "t": "tabla",
     "cab": [
      "Concepto",
      "Qué es"
     ],
     "filas": [
      [
       "**Entrada**",
       "Un nodo del árbol; se identifica por su **DN**."
      ],
      [
       "**DN**",
       "Nombre único: `uid=ana,ou=people,dc=nautica,dc=local`."
      ],
      [
       "**Atributos**",
       "Datos de la entrada: `cn`, `sn`, `mail`, `userPassword`."
      ],
      [
       "**objectClass**",
       "Define qué atributos son obligatorios y permitidos (`inetOrgPerson`, `groupOfNames`)."
      ],
      [
       "**LDIF**",
       "Texto con una línea `atributo: valor`; las entradas se separan por una línea en blanco."
      ]
     ]
    },
    {
     "t": "code",
     "titulo": "Cargar y consultar",
     "code": "$ ldapadd    -x -D \"cn=admin,dc=nautica,dc=local\" -W -f personas.ldif\n$ ldapsearch -x -b \"dc=nautica,dc=local\" \"(uid=ana)\"\n$ ldapwhoami -x -D \"uid=ana,ou=people,dc=nautica,dc=local\" -W"
    },
    {
     "t": "idea",
     "md": "Las aplicaciones **no guardan contraseñas**: delegan en el directorio con un **bind**. Intentan conectarse con el DN del usuario y la contraseña que ha escrito; si el directorio acepta, el usuario es quien dice ser. Los **grupos** sirven para la **autorización** (por ejemplo, los miembros de `admins` entran en la zona de administración)."
    },
    {
     "t": "cuidado",
     "md": "LDAP en el puerto **389** manda la contraseña **sin cifrar**. En producción se usa **LDAPS** (636) o **StartTLS**. Y la contraseña de administración nunca va en el repositorio: va en un `.env` que no se sube a Git."
    },
    {
     "t": "test",
     "p": "En LDAP, ¿qué es el DN de una entrada?",
     "o": [
      "Su contraseña",
      "Su nombre único dentro del árbol",
      "El nombre del servidor",
      "El puerto de consulta"
     ],
     "c": 1,
     "e": "El DN identifica una entrada de forma única recorriendo el árbol hasta la raíz."
    },
    {
     "t": "completar",
     "p": "Completa: para comprobar que una contraseña es correcta, la aplicación hace un ___ contra el directorio con el DN del usuario.",
     "texto": "hace un ___ contra el directorio",
     "r": [
      [
       "bind"
      ]
     ]
    },
    {
     "t": "abierta",
     "p": "Explica la diferencia entre autenticación y autorización usando como ejemplo un usuario de LDAP y un grupo.",
     "modelo": "La autenticación comprueba quién es el usuario (el bind con su DN y contraseña). La autorización decide qué puede hacer: se obtiene de los grupos a los que pertenece, por ejemplo, ser miembro del grupo admins le da acceso a la zona de administración."
    },
    {
     "t": "practica",
     "titulo": "Añade un usuario y comprueba su bind",
     "objetivo": "Crear una entrada con LDIF y verificar su autenticación.",
     "pasos": [
      {
       "md": "Añade a `personas.ldif` un usuario `marta` (objectClass `inetOrgPerson`, con `cn`, `sn` y `mail`) y cárgalo con `ldapadd`."
      },
      {
       "md": "Fija su contraseña con `ldappasswd` y añádela como `member` al grupo `desarrollo`."
      },
      {
       "md": "Comprueba el bind con `ldapwhoami` usando su DN y su contraseña, y después con una contraseña errónea."
      }
     ],
     "esperado": "Con la contraseña correcta, `ldapwhoami` devuelve el DN del usuario; con una errónea, `Invalid credentials`."
    }
   ],
   "tutor": {
    "diagnostico": [
     {
      "p": "¿Qué es LDAP?",
      "o": [
       "Un protocolo para consultar un directorio de usuarios",
       "Un servidor web",
       "Un formato de imagen",
       "Un tipo de registro DNS"
      ],
      "c": 0
     },
     {
      "p": "¿Qué define un objectClass?",
      "o": [
       "La contraseña",
       "Los atributos obligatorios y permitidos de una entrada",
       "El puerto",
       "El número de serie"
      ],
      "c": 1
     },
     {
      "p": "¿Qué puerto usa LDAPS?",
      "o": [
       "389",
       "636",
       "53",
       "22"
      ],
      "c": 1
     }
    ],
    "pasos": [
     {
      "t": "explica",
      "base": true,
      "md": [
       "Un directorio LDAP organiza la información en un **árbol**. Cada nodo es una **entrada** con un **DN** único y unos **atributos**, y su **objectClass** dice cuáles son obligatorios.",
       "Las aplicaciones comprueban a los usuarios con un **bind**, y usan los **grupos** (`groupOfNames`, con atributos `member`) para decidir permisos."
      ],
      "otra": "Es como el censo de una empresa: cada persona tiene una ficha con su dirección completa (DN), y para comprobar quién eres te piden que demuestres que conoces tu clave, no que te la lean.",
      "tema": "LDAP"
     },
     {
      "t": "test",
      "p": "Un grupo tiene un `member` con el DN mal escrito. ¿Qué ocurre?",
      "o": [
       "LDAP rechaza el grupo",
       "El directorio lo acepta, pero no coincide con ninguna persona",
       "Se borra el usuario",
       "Todos pasan a ser miembros"
      ],
      "c": 1
     },
     {
      "t": "abierta",
      "p": "¿Por qué es peligroso usar LDAP en el puerto 389 sin cifrar?",
      "modelo": "Porque en un bind la contraseña viaja en claro por la red y cualquiera que intercepte el tráfico podría leerla. Se soluciona con LDAPS (636) o StartTLS."
     }
    ],
    "reto": {
     "titulo": "Diseña el árbol de una empresa",
     "md": [
      "Dibuja el árbol LDAP de una empresa con dos grupos (`desarrollo`, `admins`) y tres personas. Escribe el DN de una de ellas y explica cómo la harías administradora."
     ],
     "criterios": [
      "Usas `ou=people` y `ou=groups` bajo la raíz",
      "Escribes un DN correcto con `uid=...,ou=people,dc=...`",
      "La haces administradora añadiendo su DN como `member` del grupo `admins`"
     ],
     "pista": "La pertenencia a un grupo se guarda en el grupo, no en la persona.",
     "solucion": "`uid=ana,ou=people,dc=empresa,dc=local`; en `cn=admins,ou=groups,dc=empresa,dc=local` se añade `member: uid=ana,ou=people,dc=empresa,dc=local`."
    },
    "cierre": "LDAP guarda usuarios y grupos en un árbol; las aplicaciones autentican con un bind y autorizan según los grupos; en producción, siempre cifrado."
   }
  }
 ],
 "testUnaPagina": true,
 "cuestionario": [
  {
   "s": "dns",
   "n": "f",
   "p": "¿Para qué sirve el DNS?",
   "o": [
    "Para cifrar las conexiones web",
    "Para traducir nombres de dominio en direcciones IP",
    "Para guardar los usuarios de una organización",
    "Para transferir archivos entre equipos"
   ],
   "c": 1,
   "e": "El DNS es la «agenda» que convierte el nombre que escribe la persona en la IP que usan los equipos. Cifrar es cosa de TLS, guardar usuarios es cosa de LDAP y transferir archivos, de FTP/SFTP."
  },
  {
   "s": "dns",
   "n": "f",
   "p": "¿Qué registro DNS se usa para crear un alias de un nombre que apunta a otro nombre?",
   "o": [
    "A",
    "MX",
    "CNAME",
    "PTR"
   ],
   "c": 2,
   "e": "CNAME hace que un nombre apunte a otro nombre. A apunta a una IPv4, MX indica el servidor de correo y PTR hace la resolución inversa."
  },
  {
   "s": "dns",
   "n": "f",
   "p": "¿Qué indica un registro MX?",
   "o": [
    "El servidor de correo del dominio, con una prioridad",
    "La dirección IPv6 de un servidor",
    "El servidor DNS autoritativo de la zona",
    "El texto de verificación del dominio"
   ],
   "c": 0,
   "e": "MX (Mail eXchanger) señala quién recibe el correo del dominio; el de menor prioridad numérica es el preferido. Los servidores DNS de la zona se indican con NS y los textos con TXT."
  },
  {
   "s": "dns",
   "n": "f",
   "p": "¿Qué es el TTL de una respuesta DNS?",
   "o": [
    "El número de servidores que han respondido",
    "El tiempo durante el cual puede guardarse en caché",
    "El número de serie de la zona",
    "El tiempo que tarda el servidor en arrancar"
   ],
   "c": 1,
   "e": "El TTL (tiempo de vida) dice cuánto tiempo puede una caché reutilizar la respuesta sin volver a preguntar. Por eso un cambio de registro tarda en verse. No hay que confundirlo con el número de serie del SOA."
  },
  {
   "s": "dns",
   "n": "n",
   "p": "¿Cuál es la diferencia entre un servidor DNS autoritativo y uno recursivo (resolutor)?",
   "o": [
    "El autoritativo guarda en caché las respuestas de otros; el recursivo tiene los datos de la zona",
    "El autoritativo responde con los datos de su zona; el recursivo busca la respuesta por ti y la guarda en caché",
    "El autoritativo solo resuelve nombres inversos; el recursivo solo directos",
    "No hay diferencia: son dos nombres del mismo servicio"
   ],
   "c": 1,
   "e": "El autoritativo es quien «manda» sobre una zona. El recursivo hace el recorrido (raíz, dominio de primer nivel, autoritativo) y cachea. BIND puede hacer ambas cosas, aunque en empresa se suelen separar."
  },
  {
   "s": "dns",
   "n": "n",
   "p": "Has modificado un registro en el fichero de zona. ¿Qué debes hacer además de recargar el servidor?",
   "o": [
    "Borrar la caché del navegador del cliente",
    "Cambiar el TTL a 0 en todos los registros",
    "Subir el número de serie del SOA",
    "Reiniciar el sistema operativo del servidor"
   ],
   "c": 2,
   "e": "El número de serie del SOA es lo que indica a secundarios y herramientas que hay una versión nueva de la zona. Si no sube, es habitual que el cambio no se propague."
  },
  {
   "s": "bind",
   "n": "n",
   "p": "En un fichero de zona de «nautica.local» escribes «ns1.nautica.local» sin el punto final. ¿Qué ocurre?",
   "o": [
    "Funciona igual, el punto final es opcional",
    "BIND lo rechaza siempre y no arranca",
    "Al nombre se le añade el de la zona y queda «ns1.nautica.local.nautica.local.»",
    "Se interpreta como una dirección IP"
   ],
   "c": 2,
   "e": "Los nombres completos terminan en punto; sin él, BIND los considera relativos y les añade el origen de la zona. Es uno de los fallos más frecuentes."
  },
  {
   "s": "bind",
   "n": "n",
   "p": "Antes de recargar BIND tras editar una zona, ¿qué comando comprueba que el fichero de zona es correcto?",
   "o": [
    "named-checkzone",
    "named-checkconf",
    "rndc reload",
    "ldapsearch"
   ],
   "c": 0,
   "e": "named-checkzone valida el fichero de una zona concreta. named-checkconf valida named.conf (la configuración general), rndc reload recarga y ldapsearch es de LDAP."
  },
  {
   "s": "bind",
   "n": "n",
   "p": "¿Por qué se usa «dig @127.0.0.1 www.nautica.local» en lugar de «dig www.nautica.local»?",
   "o": [
    "Para que la consulta vaya cifrada",
    "Para obtener siempre el registro MX",
    "Para preguntar directamente a ese servidor y no al resolutor del sistema, que puede tener cachés",
    "Para evitar escribir el punto final"
   ],
   "c": 2,
   "e": "Con @servidor la consulta va directa al servidor que estás probando. Sin él, dig usa el resolutor del sistema, que puede devolver otra respuesta o una antigua."
  },
  {
   "s": "bind",
   "n": "n",
   "p": "Para resolver la IP 192.168.1.20 a un nombre, ¿en qué zona se define el registro PTR?",
   "o": [
    "1.168.192.in-addr.arpa",
    "192.168.1.in-addr.arpa",
    "nautica.local",
    "arpa.in-addr.1.168.192.local"
   ],
   "c": 0,
   "e": "La zona inversa escribe la red al revés (1.168.192) porque en el DNS lo más específico va a la izquierda, y cuelga de in-addr.arpa."
  },
  {
   "s": "ldap",
   "n": "f",
   "p": "En LDAP, ¿qué es el DN (Distinguished Name) de una entrada?",
   "o": [
    "La contraseña de la entrada",
    "Su nombre único dentro del árbol, p. ej. uid=ana,ou=people,dc=nautica,dc=local",
    "El nombre del servidor LDAP",
    "El formato de texto usado para cargar entradas"
   ],
   "c": 1,
   "e": "El DN identifica a una entrada de forma única recorriendo el árbol desde la entrada hasta la raíz. El formato de texto para cargar entradas es el LDIF."
  },
  {
   "s": "ldap",
   "n": "n",
   "p": "¿Qué define el objectClass de una entrada LDAP, por ejemplo inetOrgPerson?",
   "o": [
    "Qué atributos son obligatorios y cuáles están permitidos",
    "La contraseña de la entrada",
    "La posición de la entrada en el árbol",
    "El puerto por el que se consulta"
   ],
   "c": 0,
   "e": "El objectClass funciona como el «esquema» de la entrada: inetOrgPerson exige, por ejemplo, cn y sn y permite mail y userPassword. La posición la da el DN."
  },
  {
   "s": "ldap",
   "n": "n",
   "p": "Una aplicación quiere autenticar a un usuario contra LDAP. ¿Cómo lo hace?",
   "o": [
    "Lee el atributo userPassword y compara la contraseña ella misma",
    "Pide al administrador que le diga la contraseña",
    "Descarga todo el directorio y busca al usuario",
    "Intenta un bind con el DN del usuario y la contraseña que ha escrito; si el directorio acepta, es quien dice ser"
   ],
   "c": 3,
   "e": "El bind delega la comprobación en el directorio: la aplicación nunca guarda ni ve contraseñas almacenadas. Es la base de la autenticación centralizada."
  },
  {
   "s": "ldap",
   "n": "n",
   "p": "¿Cuál es el riesgo de usar LDAP en el puerto 389 sin cifrar y cómo se evita?",
   "o": [
    "Que el directorio se llena; se evita con un TTL",
    "Que no se pueden crear grupos; se evita con otro objectClass",
    "Que solo funciona en local; se evita con un CNAME",
    "La contraseña viaja en claro; se usa LDAPS (636) o StartTLS"
   ],
   "c": 3,
   "e": "En LDAP sin cifrar un bind envía la contraseña tal cual por la red. En producción se usa LDAPS en el 636 o se negocia TLS con StartTLS."
  },
  {
   "s": "ldap",
   "n": "d",
   "p": "En el LDIF, un grupo groupOfNames tiene un «member» con el DN mal escrito (uid=ana,ou=people,dc=nautica,dc=local con un error en «ou»). ¿Qué consecuencia tiene?",
   "o": [
    "ldapadd rechaza la entrada completa",
    "El directorio lo acepta, pero no coincide con ninguna entrada: ana no aparece como miembro y no obtiene el rol",
    "ana obtiene todos los roles del directorio",
    "El grupo se crea vacío y se borra solo"
   ],
   "c": 1,
   "e": "Un member es un texto con un DN: LDAP no comprueba que exista. Por eso el error pasa desapercibido hasta que una búsqueda por pertenencia (member={0}) no devuelve ese grupo, y el servidor de aplicaciones no concede el rol."
  },
  {
   "s": "dns",
   "n": "f",
   "p": "¿Qué puerto usa el DNS por defecto?",
   "o": [
    "389",
    "53",
    "80",
    "22"
   ],
   "c": 1,
   "e": "El DNS escucha en el 53 (UDP y TCP). El 389 es LDAP, el 80 HTTP y el 22 SSH/SFTP."
  },
  {
   "s": "dns",
   "n": "n",
   "p": "¿Qué indican los registros NS de una zona?",
   "o": [
    "Dónde está el servidor de correo",
    "A qué IP apunta cada alias",
    "Qué servidores de nombres son autoritativos para esa zona",
    "El tiempo de vida de las respuestas"
   ],
   "c": 2,
   "e": "Los NS delegan: dicen quién responde con autoridad por la zona. El correo lo indica MX y el tiempo de vida el TTL."
  },
  {
   "s": "bind",
   "n": "n",
   "p": "En el named.conf de un servidor autoritativo se pone «recursion no». ¿Qué consigue?",
   "o": [
    "Que solo responda por sus propias zonas y no resuelva nombres de otros dominios para los clientes",
    "Que no use caché nunca",
    "Que ya no necesite el número de serie",
    "Que solo acepte consultas inversas"
   ],
   "c": 0,
   "e": "Un servidor autoritativo expuesto no debería hacer de resolutor para cualquiera: desactivar la recursión reduce el riesgo de abuso y separa funciones."
  },
  {
   "s": "ldap",
   "n": "f",
   "p": "¿Qué comando carga en el directorio las entradas de un fichero LDIF?",
   "o": [
    "ldapsearch",
    "ldappasswd",
    "ldapwhoami",
    "ldapadd"
   ],
   "c": 3,
   "e": "ldapadd lee un LDIF y crea las entradas. ldapsearch consulta, ldappasswd cambia contraseñas y ldapwhoami comprueba con quién estás conectado (un bind)."
  },
  {
   "s": "ldap",
   "n": "n",
   "p": "¿Dónde debe guardarse la contraseña de administración del LDAP en un proyecto con Docker Compose?",
   "o": [
    "Escrita directamente en docker-compose.yml, en el repositorio",
    "En un archivo .env que no se sube a Git, referenciado desde el compose",
    "En el nombre del contenedor",
    "En el README, para no olvidarla"
   ],
   "c": 1,
   "e": "Los secretos van fuera del repositorio. El compose hace referencia a variables (${LDAP_ADMIN_PASSWORD}) y el .env se incluye en el .gitignore."
  }
 ]
});
