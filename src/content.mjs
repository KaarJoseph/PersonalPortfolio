// Todo el texto del portafolio vive aquí, en español e inglés.
// Después de editar: node src/build.mjs

export const SITE = "https://kaarjoseph.netlify.app";
export const LINKS = {
  whatsapp: "https://wa.me/593990323510",
  phone: "+593 990 323 510",
  email: "kaarunkuch@gmail.com",
  linkedin: "https://www.linkedin.com/in/kaar-joseph-5612481a2/",
  github: "https://github.com/KaarJoseph",
  instagram: "https://www.instagram.com/kaar_joseph/",
  cv: "https://drive.google.com/file/d/1MydlO8qS-vZJWzt2sCFDsdR1TgqkCZrW/view?usp=sharing",
};

// Tecnologías: [icono en assets/site/tech, nombre]
export const TECH = [
  [{ es: "Lenguajes", en: "Languages" }, [["ts", "TypeScript"], ["js", "JavaScript"], ["python", "Python"], ["java", "Java"], ["go", "Go"], ["cpp", "C++"], ["dart", "Dart"], ["html", "HTML"], ["css", "CSS"]]],
  [{ es: "Web y móvil", en: "Web and mobile" }, [["nextjs", "Next.js"], ["react", "React"], ["angular", "Angular"], ["tailwind", "Tailwind CSS"], ["framer", "Framer Motion"], ["flutter", "Flutter"], ["androidstudio", "Android"]]],
  [{ es: "Servidor", en: "Backend" }, [["nodejs", "Node.js"], ["nestjs", "NestJS"], ["fastapi", "FastAPI"], ["django", "Django"], ["flask", "Flask"], ["spring", "Spring Boot"], ["prisma", "Prisma"]]],
  [{ es: "Bases de datos", en: "Databases" }, [["postgres", "PostgreSQL"], ["mysql", "MySQL"], ["mongodb", "MongoDB"], ["sqlite", "SQLite"], ["redis", "Redis"], ["supabase", "Supabase"], ["firebase", "Firebase"], ["oracle", "Oracle"]]],
  [{ es: "Inteligencia artificial y datos", en: "AI and data" }, [["tensorflow", "TensorFlow"], ["pytorch", "PyTorch"], ["opencv", "OpenCV"], ["jupyter", "Jupyter"], ["anaconda", "Anaconda"], ["selenium", "Selenium"]]],
  [{ es: "Nube y despliegue", en: "Cloud and deployment" }, [["docker", "Docker"], ["aws", "AWS"], ["gcp", "Google Cloud"], ["digitalocean", "DigitalOcean"], ["vercel", "Vercel"], ["netlify", "Netlify"], ["render", "Render"], ["githubactions", "GitHub Actions"], ["linux", "Linux"]]],
  [{ es: "Herramientas", en: "Tools" }, [["git", "Git"], ["github", "GitHub"], ["pnpm", "pnpm"], ["turborepo", "Turborepo"], ["vscode", "VS Code"], ["visualstudio", "Visual Studio"], ["eclipse", "Eclipse"]]],
];

// Proyectos principales. `screens` son capturas en assets/site/pantallas
export const PROJECTS = [
  {
    slug: "trazza", cat: "emp mov", name: "TRAZZA", bg: "#0A1325", fg: "#FFFFFF", logo: "logos/trazza-claro.svg", logoW: 300,
    screens: { phone: "trazza-1.webp", phone2: "trazza-2.webp" }, back: "trazza.webp", glow: "#C79A3A",
    stack: ["TypeScript", "NestJS", "Next.js", "Flutter", "PostgreSQL", "PostGIS", "Prisma", "Docker"],
    es: {
      kind: "Trazabilidad agrícola, producto de Nantar Tech", status: "En desarrollo",
      lead: "Acompaña al cacao, el café y otros cultivos desde la parcela hasta el comprador, con el pago y la transformación en el medio.",
      features: [["Origen", "Fichas de productores, parcelas en el mapa y labores del cultivo."], ["Acopio y pago", "Recepción con pesaje, precios, liquidaciones y comprobantes."], ["Lotes y calidad", "Inventario, transformación, análisis y certificaciones de cada lote."], ["Exportación", "Expediente de origen para mercados que exigen trazabilidad, como el EUDR."]],
      role: "Lo construimos completo en Nantar Tech: panel web, aplicación de campo que funciona sin conexión y base de datos geográfica. Sus textos están en español y shuar chicham.",
      keys: "cacao café agricultura trazabilidad qr exportación eudr campo app móvil",
    },
    en: {
      kind: "Agricultural traceability, a Nantar Tech product", status: "In development",
      lead: "Follows cacao, coffee and other crops from the plot to the buyer, with payment and processing in between.",
      features: [["Origin", "Producer records, plots on the map and crop work."], ["Collection and payment", "Weighed intake, prices, settlements and receipts."], ["Lots and quality", "Inventory, processing, analysis and certifications for each lot."], ["Export", "Origin file for markets that require traceability, such as the EUDR."]],
      role: "We built all of it at Nantar Tech: web panel, a field app that works offline and a geographic database. It speaks Spanish and Shuar Chicham.",
      keys: "cacao coffee agriculture traceability qr export eudr field mobile app",
    },
  },
  {
    slug: "conversa", cat: "emp web", name: "Conversa", bg: "#FFC247", fg: "#1B2440", logo: "logos/conversa-tinta.svg", logoW: 300,
    screens: { pc: "conversa-pc.webp", phone: "conversa-movil.webp" }, back: "conversa.webp", glow: "#FFC247",
    stack: ["React", "NestJS", "Node.js", "TypeScript", "PostgreSQL", "Prisma", "Socket.IO", "Tailwind CSS", "Docker"],
    es: {
      kind: "Atención y ventas por WhatsApp, producto de Nantar Tech", status: "En desarrollo. YUSA será la primera empresa en usarla",
      lead: "Una bandeja compartida para que todo un equipo atienda y venda por WhatsApp, unida a la ficha de cada cliente, el catálogo y la venta.",
      features: [["Bandeja compartida", "Mensajes, fotos, audios y documentos atendidos por todo el equipo."], ["Reparto del trabajo", "Departamentos, permisos y asignación entre quienes están conectados."], ["Clientes y ventas", "Contactos, oportunidades, pedidos y catálogo en el mismo lugar."], ["Datos separados", "Sirve a muchas empresas a la vez y ninguna ve la información de otra."]],
      role: "Producto, identidad, arquitectura y desarrollo completos en Nantar Tech, con pruebas automáticas de separación entre empresas en cada cambio.",
      keys: "crm whatsapp chat atención al cliente ventas omnicanal mensajes",
    },
    en: {
      kind: "Customer service and sales over WhatsApp, a Nantar Tech product", status: "In development. YUSA will be the first company to use it",
      lead: "A shared inbox that lets a whole team serve and sell over WhatsApp, connected to each customer's record, the catalog and the sale.",
      features: [["Shared inbox", "Messages, photos, audio and documents handled by the whole team."], ["Work distribution", "Departments, permissions and assignment among whoever is online."], ["Customers and sales", "Contacts, opportunities, orders and catalog in one place."], ["Separate data", "It serves many companies at once and none sees another's information."]],
      role: "Full product, identity, architecture and development at Nantar Tech, with automated company-separation tests on every change.",
      keys: "crm whatsapp chat customer service sales omnichannel messages",
    },
  },
  {
    slug: "pandora", cat: "emp web", name: "Pandora Soft ERP", bg: "#20242C", fg: "#FFFFFF", logo: "logos/pandora.png", logoW: 230,
    screens: { logo: true }, glow: "#E0784A",
    stack: ["Next.js", "NestJS", "TypeScript", "Prisma", "PostgreSQL", "Redis", "BullMQ"],
    es: {
      kind: "Plataforma empresarial, FSO Group", status: "Trabajo actual",
      lead: "Reúne la gestión comercial, contable y tributaria de cada empresa en una sola plataforma, con facturación electrónica bajo la normativa del SRI.",
      features: [["Datos aislados", "La información de cada empresa vive separada y protegida."], ["Facturación electrónica", "Cumplimiento tributario integrado al flujo contable."], ["Roles y auditoría", "Cada acción queda registrada y se puede rastrear."], ["Procesos en segundo plano", "Las tareas pesadas no detienen el trabajo del equipo."]],
      role: "Desarrollo full stack de la plataforma, con aislamiento de datos y facturación electrónica. El código es privado.",
      keys: "erp crm contabilidad facturación electrónica sri empresa multiempresa",
    },
    en: {
      kind: "Enterprise platform, FSO Group", status: "Current work",
      lead: "Brings each company's sales, accounting and tax management into one platform, with electronic invoicing under Ecuador's SRI rules.",
      features: [["Isolated data", "Each company's information is kept separate and protected."], ["Electronic invoicing", "Tax compliance built into the accounting flow."], ["Roles and audit trail", "Every action is logged and traceable."], ["Background processing", "Heavy tasks never hold up the team's work."]],
      role: "Full-stack development of the platform, with data isolation and electronic invoicing. The code is private.",
      keys: "erp crm accounting electronic invoicing sri multi-company enterprise",
    },
  },
  {
    slug: "yusa", cat: "web", name: "YUSA", bg: "#1C1B17", fg: "#FFFFFF", logo: "logos/yusa-claro.svg", logoW: 210,
    screens: { pc: "yusa-pc.webp", phone: "yusa-movil.webp" }, back: "yusa.webp", glow: "#D8573C", url: "https://yusaecology.com",
    stack: ["Next.js", "NestJS", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Docker"],
    es: {
      kind: "Comercio electrónico, Corporación UNSA", status: "En producción",
      lead: "Tienda en línea de piezas tejidas a mano por artesanas shuar de Morona Santiago. Muestra cada pieza junto con la historia de quienes la hacen.",
      features: [["Catálogo", "Artesanía, bolsos y productos orgánicos, con inventario administrado por su equipo."], ["Posicionamiento", "Datos estructurados, mapa del sitio y textos propios por producto para Google."], ["Compra", "Un flujo de compra diseñado desde cero para la tienda."], ["Servidor propio", "Publicada con Docker en infraestructura administrada por nosotros."]],
      role: "Arquitectura, diseño, desarrollo de la tienda y del servidor, y publicación.",
      keys: "tienda en línea ecommerce artesanía shuar ventas online gualaquiza",
    },
    en: {
      kind: "E-commerce, Corporación UNSA", status: "In production",
      lead: "Online store for pieces handwoven by Shuar artisans in Morona Santiago. It presents each piece with the story of the people who make it.",
      features: [["Catalog", "Crafts, bags and organic products, with stock managed by their own team."], ["Positioning", "Structured data, a sitemap and original text per product for Google."], ["Checkout", "A purchase flow designed from scratch for the store."], ["Own server", "Published with Docker on infrastructure we manage."]],
      role: "Architecture, design, store and server development, and deployment.",
      keys: "online store ecommerce shuar crafts gualaquiza",
    },
  },
  {
    slug: "bioshuar", cat: "web ia", name: "BioShuar", bg: "#EEF5E3", fg: "#10201F", logo: "logos/bioshuar.svg", logoW: 220,
    screens: { pc: "bioshuar-pc.webp", phone: "bioshuar-movil.webp" }, back: "bioshuar.webp", glow: "#8DC63F", url: "https://bioshuar.netlify.app",
    stack: ["Astro", "JavaScript", "PostgreSQL", "Netlify", "Python", "OpenCV"],
    es: {
      kind: "Cultura, turismo y cacao, Corporación UNSA", status: "En producción",
      lead: "Centro de conocimiento cultural y turístico shuar en Bomboiza, Gualaquiza. Su sitio recibe reservas, y ahí aplicamos redes neuronales al cuidado del cacao.",
      features: [["Turismo vivencial", "Visitas, rutas agroturísticas, camping cultural y reservas en línea."], ["Diagnóstico de cacao", "Redes neuronales que reconocen enfermedades del cultivo a partir de imágenes."], ["Captura en campo", "Aplicaciones móviles para registrar datos directamente en la parcela."], ["Conectividad", "Red, puntos de acceso Wi-Fi y portales cautivos."]],
      role: "Sitio web, modelos de aprendizaje profundo, aplicaciones de captura e infraestructura de red.",
      keys: "turismo gualaquiza bomboiza reservas cultura shuar cacao ia",
    },
    en: {
      kind: "Culture, tourism and cacao, Corporación UNSA", status: "In production",
      lead: "Shuar cultural knowledge and tourism center in Bomboiza, Gualaquiza. Its site takes bookings, and it is also where we apply neural networks to cacao care.",
      features: [["Immersive tourism", "Visits, agritourism routes, cultural camping and online bookings."], ["Cacao diagnosis", "Neural networks that recognize crop diseases from images."], ["Field capture", "Mobile apps to record data directly on the plot."], ["Connectivity", "Network, Wi-Fi access points and captive portals."]],
      role: "Website, deep learning models, capture apps and network infrastructure.",
      keys: "tourism gualaquiza bomboiza bookings shuar culture cacao ai",
    },
  },
];

const gh = (r) => `https://github.com/KaarJoseph/${r}`;
// Certificados: [nombre, quién lo emite, fecha, enlace a la credencial]. Si la lista está vacía, el bloque no aparece
export const CERTS = [
  ["Fundamentos de AWS: Cloud, Serverless y Operación", "Commit Academy", { es: "septiembre de 2026", en: "September 2026" }, "https://www.commitacademy.io/app/verify-certificate/cert_zzWSioPSIL"],
  ["No-code Machine Learning and Generative AI on AWS", "Amazon Web Services (AWS)", { es: "septiembre de 2026", en: "September 2026" }],
  [{ es: "Colaborador en proyectos tecnológicos y comunitarios", en: "Contributor to technology and community projects" }, "Corporación UNSA"],
];

export const MORE = [
  { id: "ikiam", cat: "ia mov", name: "IKIAM", url: gh("IKIAM"), stack: ["Flutter", "C++", "TensorFlow", "FastAPI", "Python"],
    es: "App móvil que diagnostica enfermedades del cacao, como la monilia, con aprendizaje profundo y la cámara del teléfono. Prototipo de investigación.", en: "Mobile app that diagnoses cacao diseases, such as monilia, with deep learning and the phone's camera. Research prototype." },
  { id: "volk", cat: "ia", name: { es: "Voz para el robot Volk", en: "A voice for the Volk robot" }, stack: ["Python", "PyTorch", "Coqui TTS"],
    es: "Tesis de grado en la Universidad Politécnica Salesiana: texto a voz en español latinoamericano para un asistente robótico.", en: "Degree thesis at Universidad Politécnica Salesiana: Latin American Spanish text-to-speech for a robotic assistant." },
  { id: "mensajeria-financiera", cat: "emp", name: { es: "Mensajería financiera", en: "Financial messaging" }, stack: ["Go", "Python", "Node.js", "TypeScript"],
    es: "Mensajería por eventos para instituciones financieras en ETIKOS S.A., con pruebas de carga y monitoreo de servicios críticos.", en: "Event messaging for financial institutions at ETIKOS S.A., with load testing and monitoring of critical services." },
  { id: "amira", keys: "emociones emocional salud mental bienestar chat emotions mental health", cat: "ia web", name: "Amira", url: gh("Amira-Conectando-con-tu-bienestar"), stack: ["Python", "Django", "Angular", "Jupyter"],
    es: "Asistente emocional para estudiantes. Conversa con ellos y analiza lo que escriben para reconocer señales de ansiedad, depresión y estrés.", en: "Emotional support assistant for students. It chats with them and analyzes what they write to recognize signs of anxiety, depression and stress." },
  { id: "emotionlens", keys: "emociones expresiones faciales rostro cara emotions facial expressions face", cat: "ia mov", name: "EmotionLens", url: gh("AppDetector"), stack: ["Java", "C++", "Android", "OpenCV", "Flask"],
    es: "App Android que reconoce las expresiones del rostro: detecta la cara con la cámara, identifica la emoción y aplica filtros en vivo.", en: "Android app that recognizes facial expressions: it detects the face with the camera, identifies the emotion and applies live filters." },
  { id: "insightflow", cat: "ia", name: "InsightFlow", url: gh("InsightFlow"), stack: ["Python", "Jupyter"],
    es: "Recoge comentarios de YouTube, TikTok y blogs, y analiza qué siente la gente sobre la inteligencia artificial.", en: "Collects comments from YouTube, TikTok and blogs, and analyzes how people feel about artificial intelligence." },
  { id: "filterapp", cat: "web", name: "FilterApp", url: gh("FilterApp"), stack: ["Python", "Docker"],
    es: "Red social de imágenes con filtros de convolución acelerados en la tarjeta gráfica con PyCUDA.", en: "Image social network with convolution filters accelerated on the graphics card with PyCUDA." },
  { id: "senescyt", cat: "ia", name: { es: "Consulta de títulos SENESCYT", en: "SENESCYT degree lookup" }, url: gh("Scraping-Senescyt"), stack: ["Python", "Selenium", "OpenCV"],
    es: "Automatiza la consulta de títulos académicos y ordena los resultados en un archivo CSV.", en: "Automates academic degree lookups and organizes the results in a CSV file." },
  { id: "microservicios", cat: "web", name: { es: "Cursos con microservicios", en: "Courses on microservices" }, url: gh("microservices-courses-back"), stack: ["Java", "Spring Boot", "Angular", "TypeScript"],
    es: "Registro de cursos y estudiantes repartido en servicios independientes.", en: "Course and student registration split into independent services." },
];

export const T = {
  es: {
    title: "Kaar Joseph | Desarrollo de software e IA en Gualaquiza",
    desc: "Ingeniero en Ciencias de la Computación en Gualaquiza, especializado en desarrollo de software e inteligencia artificial. Clientes en Cuenca y Quito.",
    skip: "Saltar al contenido", nav: [["home", "Inicio"], ["about", "Sobre mí"], ["skills", "Habilidades"], ["path", "Formación"], ["work", "Proyectos"], ["contact", "Contacto"]],
    hero: { cv: "Descargar CV", contact: "Contacto", hi: "¡Hola! Soy", job: "Ingeniero en Ciencias de la Computación", focus: "Especializado en desarrollo de software e inteligencia artificial", photo: "Foto", photos: ["Kaar Joseph en la selva, con vestimenta shuar", "Kaar Joseph reunido con un grupo de personas", "Kaar Joseph acompañado, con la credencial de la universidad", "Kaar Joseph sentado en el bosque junto a una mujer shuar"], slides: [["Creatividad, tecnología y propósito", "Me gusta construir cosas útiles, aprender en equipo y aportar desde la tecnología con una mirada humana."], ["Plataformas web para empresas", "Sistemas de gestión, facturación electrónica y tiendas en línea hechos a la medida de cada negocio."], ["Aplicaciones móviles", "Herramientas para el trabajo de campo que siguen funcionando cuando no hay conexión."], ["Inteligencia artificial aplicada", "Voz para robots, diagnóstico del cacao y reconocimiento de emociones."]] },
    aboutT: "Tecnología al servicio de las personas",
    facts: [["Hoy", "Desarrollador en FSO Group y cofundador de Nantar Tech"], ["Idiomas", "Español, shuar chicham e inglés"], ["Especialidad", "Desarrollo de software e inteligencia artificial"]],
    studies: [
      ["Ingeniería en Ciencias de la Computación", "Universidad Politécnica Salesiana", "2020 a 2025", "Carrera con acreditación internacional ABET. En ella llevé la inteligencia artificial a dos problemas reales.", [["volk", "Una voz para el robot Volk", "Mi tesis: texto a voz en español latinoamericano para un asistente robótico."], ["ikiam", "Diagnóstico del cacao", "Una app que reconoce enfermedades como la monilia con la cámara del teléfono."]]],
      ["Bootcamp Rethos", "Universidad Politécnica Salesiana", "Agosto de 2024", "Formación intensiva."],
    ],
    certsT: "Certificados", certV: "Ver credencial",
    stop: "Pausar", play: "Reanudar",
    all: "Todas", sphere: "Arrastra la esfera. Toca una tecnología para ver dónde la he usado.", up: "Ir arriba", prev: "Foto anterior", nextS: "Foto siguiente",
    dirs: { projects: "proyectos", services: "servicios" },
    pages: {
      projects: { t: "Proyectos: ERP, tiendas en línea, apps e IA", d: "TRAZZA, Conversa, Pandora Soft ERP, YUSA, BioShuar y nueve proyectos más de software, apps móviles e inteligencia artificial hechos en Ecuador.", h: "Proyectos" },
      services: { t: "Páginas web y software en Gualaquiza, Cuenca y Quito", d: "Páginas web, tiendas en línea, sistemas a la medida, apps móviles e inteligencia artificial para negocios de Gualaquiza, Cuenca, Quito y todo Ecuador." },
    },
    servicesN: "Servicios", skillsP: "Elige una tecnología y te muestro en qué proyectos la he usado.", seeAll: "Ver todos los proyectos", seeAllS: "Ver todos",
    cats: [["*", "Todos"], ["emp", "Empresas"], ["web", "Web"], ["mov", "Móvil"], ["ia", "IA y automatización"]],
    what: "Qué puedo hacer por ti", ask: "Pregúntame por esto", examples: "Ejemplos",
    cities: "Dónde trabajo", cityList: [["Gualaquiza", "Aquí vivo y trabajo. Podemos reunirnos en persona."], ["Cuenca", "Clientes en la ciudad, con el equipo de Nantar Tech."], ["Quito", "Clientes en la capital, con el equipo de Nantar Tech."]],
    work: "Experiencia", study: "Estudios", used: "Usada en", unused: "Todavía no aparece en los proyectos publicados aquí.", pick: "Elige una tecnología de la lista o de la esfera.",
    write: "¿Hablamos de tu proyecto?", siteT: "Sitio", followT: "Sígueme", prevP: "Proyecto anterior", nextP: "Proyecto siguiente",
    search: "Buscar", menu: "Menú", other: "English", home: "Kaar Joseph, inicio",
    cta1: "Escribir por WhatsApp", cta2: "Descargar CV", wa: "Hola Kaar, vi tu portafolio y quiero hablar de un proyecto.",
    projects: "Proyectos", projectsP: "Dos productos de Nantar Tech, el ERP en el que trabajo hoy y dos plataformas hechas con Corporación UNSA.",
    open: "Ver el proyecto", visit: "Visitar", stack: "Hecho con",
    more: "Investigación, universidad y sector financiero", repo: "Ver código", allRepos: "Todos mis repositorios en GitHub",
    tech: "Habilidades",
    services: "Software y páginas web en Gualaquiza, Cuenca y Quito", servicesP: "Trabajo desde Gualaquiza con clientes en Cuenca, Quito y el resto del Ecuador, por mi cuenta o con el equipo de Nantar Tech.",
    serviceList: [["Páginas web y tiendas en línea", "Sitios rápidos, con reservas o ventas, preparados para aparecer en Google."], ["Sistemas a la medida", "Ventas, inventario, contabilidad y facturación electrónica en un solo lugar."], ["Aplicaciones móviles", "Apps que siguen funcionando sin conexión, pensadas para el trabajo de campo."], ["Inteligencia artificial y automatización", "Modelos de imagen y voz, y tareas repetitivas que se hacen solas."]],
    about: "Sobre mí",
    aboutP: ["Diseño y desarrollo plataformas, sistemas y aplicaciones que resuelven problemas reales y son fáciles de usar.", "Trabajo desde Gualaquiza con empresas de Cuenca y Quito. Me motiva crear soluciones seguras que conecten a la gente, respeten la diversidad cultural y ayuden a cerrar brechas."],
    langs: "Hablo shuar chicham, español e inglés.", photo: "Kaar Joseph con vestimenta shuar en la selva de la Amazonía ecuatoriana",
    path: "Formación y trayectoria",
    pathList: [["FSO Group", "Actualmente", "Desarrollo Pandora Soft ERP: varias empresas en una sola plataforma, con datos separados, permisos por rol y facturación electrónica del SRI.", ["pandora"]], ["Nantar Tech", "Actualmente", "Cofundador. Construimos productos propios de principio a fin: panel web, aplicación móvil y base de datos.", ["trazza", "conversa"]], ["ETIKOS S.A.", "", "Mensajería por eventos para instituciones financieras, con pruebas de carga y estrés, y monitoreo de servicios críticos."], ["Corporación UNSA", "Desde 2020", "Plataformas para la comunidad y acompañamiento técnico a quienes las usan cada día.", ["yusa", "bioshuar"]], ["Universidad Politécnica Salesiana", "2020 a 2025", "Ingeniería en Ciencias de la Computación."], ["Bootcamp Rethos UPS", "Agosto de 2024", "Formación intensiva en la Universidad Politécnica Salesiana."]],
    contact: "Cuéntame qué necesitas", contactP: "La forma más rápida es WhatsApp. Si prefieres, déjame un mensaje aquí y te respondo por correo.",
    form: { name: "Nombre", email: "Correo", affair: "Asunto", message: "Mensaje", send: "Enviar mensaje", sending: "Enviando", ok: "Mensaje enviado. Te responderé por correo.", fail: "El mensaje no se envió. Escríbeme por WhatsApp o a kaarunkuch@gmail.com." },
    foot: "Hecho en la Amazonía ecuatoriana.",
    pal: { label: "Buscar en el portafolio", ph: "Busca un proyecto, una tecnología o una acción", none: "Nada coincide con esa búsqueda. Prueba con «cacao», «Python» o «contacto».", sec: "Sección", proj: "Proyecto", tech: "Tecnología", act: "Acción", close: "Cerrar", copy: "Copiar correo", copied: "Correo copiado", hint: "Flechas para moverte, Enter para abrir, Esc para cerrar" },
    does: "Qué hace", role: "Mi trabajo", next: "Siguiente proyecto", back: "Todos los proyectos", projDir: "proyectos", pt: "proyecto de Kaar Joseph",
    nf: "Esta página no existe", nfP: "Puede que la dirección haya cambiado.", nfA: "Ir al inicio",
  },
  en: {
    title: "Kaar Joseph | Software and AI development in Gualaquiza",
    desc: "Computer Science engineer in Gualaquiza, Ecuador, specialized in software development and artificial intelligence. Clients in Cuenca and Quito.",
    skip: "Skip to content", nav: [["home", "Home"], ["about", "About me"], ["skills", "Skills"], ["path", "Education"], ["work", "Projects"], ["contact", "Contact"]],
    hero: { cv: "Download CV", contact: "Contact", hi: "Hello! I'm", job: "Computer Science Engineer", focus: "Specialized in software development and artificial intelligence", photo: "Photo", photos: ["Kaar Joseph in the rainforest, in Shuar dress", "Kaar Joseph gathered with a group of people", "Kaar Joseph with company, wearing a university badge", "Kaar Joseph sitting in the forest next to a Shuar woman"], slides: [["Creativity, technology and purpose", "I like building useful things, learning with others and contributing through technology with a human perspective."], ["Web platforms for companies", "Management systems, electronic invoicing and online stores tailored to each business."], ["Mobile apps", "Tools for field work that keep running when there is no connection."], ["Applied artificial intelligence", "A voice for robots, cacao diagnosis and emotion recognition."]] },
    aboutT: "Technology that serves people",
    facts: [["Today", "Developer at FSO Group and co-founder of Nantar Tech"], ["Languages", "Spanish, Shuar Chicham and English"], ["Focus", "Software development and artificial intelligence"]],
    studies: [
      ["Computer Science Engineering", "Universidad Politécnica Salesiana", "2020 to 2025", "A program with international ABET accreditation. During it I took artificial intelligence to two real problems.", [["volk", "A voice for the Volk robot", "My thesis: Latin American Spanish text-to-speech for a robotic assistant."], ["ikiam", "Cacao diagnosis", "An app that recognizes diseases such as monilia with the phone's camera."]]],
      ["Rethos Bootcamp", "Universidad Politécnica Salesiana", "August 2024", "Intensive training."],
    ],
    certsT: "Certificates", certV: "View credential",
    stop: "Pause", play: "Resume",
    all: "All", sphere: "Drag the sphere. Tap a technology to see where I have used it.", up: "Back to top", prev: "Previous photo", nextS: "Next photo",
    dirs: { projects: "projects", services: "services" },
    pages: {
      projects: { t: "Projects: ERP, online stores, apps and AI", d: "TRAZZA, Conversa, Pandora Soft ERP, YUSA, BioShuar and nine more software, mobile and artificial intelligence projects made in Ecuador.", h: "Projects" },
      services: { t: "Websites and software in Gualaquiza, Cuenca and Quito", d: "Websites, online stores, custom systems, mobile apps and artificial intelligence for businesses in Gualaquiza, Cuenca, Quito and all of Ecuador." },
    },
    servicesN: "Services", skillsP: "Pick a technology and I will show you which projects I have used it in.", seeAll: "See all projects", seeAllS: "See all",
    cats: [["*", "All"], ["emp", "Business"], ["web", "Web"], ["mov", "Mobile"], ["ia", "AI and automation"]],
    what: "What I can do for you", ask: "Ask me about this", examples: "Examples",
    cities: "Where I work", cityList: [["Gualaquiza", "I live and work here. We can meet in person."], ["Cuenca", "Clients in the city, with the Nantar Tech team."], ["Quito", "Clients in the capital, with the Nantar Tech team."]],
    work: "Experience", study: "Education", used: "Used in", unused: "Not in the projects published here yet.", pick: "Pick a technology from the list or the sphere.",
    write: "Shall we talk about your project?", siteT: "Site", followT: "Follow me", prevP: "Previous project", nextP: "Next project",
    search: "Search", menu: "Menu", other: "Español", home: "Kaar Joseph, home",
    cta1: "Message me on WhatsApp", cta2: "Download CV", wa: "Hi Kaar, I saw your portfolio and would like to talk about a project.",
    projects: "Projects", projectsP: "Two Nantar Tech products, the ERP I work on today and two platforms made with Corporación UNSA.",
    open: "View project", visit: "Visit", stack: "Built with",
    more: "Research, university and financial sector", repo: "View code", allRepos: "All my repositories on GitHub",
    tech: "Skills",
    services: "Software and websites in Gualaquiza, Cuenca and Quito", servicesP: "I work from Gualaquiza with clients in Cuenca, Quito and the rest of Ecuador, on my own or with the Nantar Tech team.",
    serviceList: [["Websites and online stores", "Fast sites with bookings or sales, ready to be found on Google."], ["Custom systems", "Sales, inventory, accounting and electronic invoicing in one place."], ["Mobile apps", "Apps that keep working offline, designed for field work."], ["AI and automation", "Image and voice models, and repetitive tasks that run themselves."]],
    about: "About me",
    aboutP: ["I design and build platforms, systems and apps that solve real problems and are easy to use.", "I work from Gualaquiza with companies in Cuenca and Quito. I am motivated by secure solutions that connect people, respect cultural diversity and help close gaps."],
    langs: "I speak Shuar Chicham, Spanish and English.", photo: "Kaar Joseph in Shuar dress in the Ecuadorian Amazon rainforest",
    path: "Experience and education",
    pathList: [["FSO Group", "Current", "I develop Pandora Soft ERP: several companies on a single platform, with separate data, role-based permissions and SRI electronic invoicing.", ["pandora"]], ["Nantar Tech", "Current", "Co-founder. We build our own products end to end: web panel, mobile app and database.", ["trazza", "conversa"]], ["ETIKOS S.A.", "", "Event messaging for financial institutions, with load and stress testing, and monitoring of critical services."], ["Corporación UNSA", "Since 2020", "Platforms for the community and technical support for the people who use them every day.", ["yusa", "bioshuar"]], ["Universidad Politécnica Salesiana", "2020 to 2025", "Computer Science engineering degree."], ["Rethos UPS Bootcamp", "August 2024", "Intensive training at Universidad Politécnica Salesiana."]],
    contact: "Tell me what you need", contactP: "WhatsApp is the fastest way. If you prefer, leave a message here and I will reply by email.",
    form: { name: "Name", email: "Email", affair: "Subject", message: "Message", send: "Send message", sending: "Sending", ok: "Message sent. I will reply by email.", fail: "The message was not sent. Write to me on WhatsApp or at kaarunkuch@gmail.com." },
    foot: "Made in the Ecuadorian Amazon.",
    pal: { label: "Search the portfolio", ph: "Search a project, technology or action", none: "Nothing matches that search. Try “cacao”, “Python” or “contact”.", sec: "Section", proj: "Project", tech: "Technology", act: "Action", close: "Close", copy: "Copy email", copied: "Email copied", hint: "Arrows to move, Enter to open, Esc to close" },
    does: "What it does", role: "My work", next: "Next project", back: "All projects", projDir: "projects", pt: "project by Kaar Joseph",
    nf: "This page does not exist", nfP: "The address may have changed.", nfA: "Go to home",
  },
};

// Contorno de Ecuador continental (Natural Earth, dominio público) y ciudades
export const MAP = { land: "M88.1 24.2L87.2 24.8L86.3 24.8L85.1 25.0L83.4 24.5L82.8 24.5L82.7 25.0L83.8 25.7L84.9 26.4L85.3 27.6L85.9 28.9L87.5 30.4L88.4 31.2L88.5 31.7L88.2 32.7L88.1 33.6L88.6 37.4L88.3 37.6L87.7 37.6L87.1 37.6L86.6 37.2L86.2 36.9L86.0 37.5L85.6 39.2L84.6 43.0L83.7 46.3L82.5 47.5L81.0 49.4L78.7 52.0L75.6 55.7L73.3 57.4L71.4 58.7L69.3 60.3L66.5 62.3L63.3 63.5L59.0 65.0L55.9 66.2L53.6 67.0L51.3 67.8L48.1 68.8L46.9 69.9L44.9 72.3L44.0 73.5L43.1 74.5L42.9 75.0L43.1 75.3L43.5 75.8L43.5 76.3L42.9 76.6L42.4 76.7L42.2 76.5L42.1 75.9L41.6 75.3L40.9 75.1L40.6 75.3L40.6 75.8L39.8 78.3L39.8 79.6L39.4 80.1L39.4 81.2L38.6 82.2L38.3 83.1L38.1 83.9L37.4 84.4L37.2 85.3L36.6 87.1L35.9 88.5L35.4 89.7L35.4 90.6L35.7 91.2L35.9 91.7L35.5 92.7L35.3 93.3L34.5 93.8L32.6 95.0L31.9 95.7L31.6 96.6L31.8 97.3L31.7 98.0L30.8 98.2L30.6 98.7L29.9 99.7L29.3 100.0L27.5 99.5L26.3 99.5L25.3 99.0L24.2 97.7L23.4 96.5L22.7 95.0L22.5 93.0L21.5 92.4L20.6 91.7L19.4 91.9L18.1 92.0L17.4 91.5L15.5 90.7L14.0 89.7L12.8 89.2L11.9 89.5L11.3 90.1L10.4 91.1L9.0 91.8L8.4 91.8L7.5 91.3L7.4 90.7L8.0 89.8L9.4 87.9L7.9 87.8L7.4 87.2L7.3 86.5L7.0 85.7L7.3 84.8L8.2 84.3L9.4 84.7L10.2 84.7L10.8 83.8L11.3 83.5L12.0 83.2L12.2 82.7L11.6 81.3L11.4 80.6L11.6 80.2L11.6 79.3L11.5 78.6L11.2 78.1L11.1 77.2L10.8 76.8L10.7 76.3L10.7 75.7L10.3 75.4L9.9 75.1L10.2 74.9L12.5 74.1L13.4 73.4L14.5 72.7L15.5 71.6L16.1 70.5L17.7 65.7L19.2 62.6L18.9 61.1L17.7 59.1L17.4 56.2L17.5 55.3L17.4 54.6L16.6 55.9L16.8 60.2L16.1 62.1L15.1 62.6L14.5 62.2L14.9 59.1L14.1 59.7L13.0 61.8L11.1 63.4L11.0 63.9L10.5 64.6L9.0 64.0L7.9 63.3L4.3 59.8L1.9 59.0L0.5 57.8L0.2 57.3L0.0 56.5L1.5 55.8L3.0 54.8L3.1 52.6L3.1 50.8L2.0 47.9L2.5 44.0L2.2 42.5L0.9 39.3L1.9 37.7L5.2 36.5L6.4 35.7L7.1 33.2L7.9 31.7L9.4 32.3L10.6 32.2L9.0 31.6L7.7 29.4L7.5 28.3L9.9 25.2L11.3 24.3L12.8 22.7L14.2 20.2L14.6 16.2L14.0 13.4L13.6 10.4L14.4 9.6L16.4 9.2L18.1 8.3L18.9 7.4L20.9 7.5L23.2 6.1L26.9 5.4L32.0 3.9L33.1 2.5L32.6 0.0L33.1 0.3L34.5 1.5L35.4 2.7L36.9 3.4L38.0 4.0L41.1 6.4L43.2 7.5L45.4 8.6L48.6 9.8L50.6 9.6L51.0 10.4L51.4 11.4L52.2 11.9L53.3 12.3L54.0 12.5L54.2 12.7L54.9 16.0L55.3 16.5L57.0 17.0L58.9 17.2L59.7 17.1L61.4 18.0L62.7 18.4L64.1 18.7L65.1 18.8L65.5 18.7L65.7 18.4L66.5 18.4L67.6 18.9L69.3 18.9L70.4 18.5L70.5 17.9L70.6 16.7L71.0 16.3L72.2 15.6L72.8 15.8L76.0 17.2L76.6 17.7L77.4 18.7L78.9 20.2L80.5 21.2L82.9 21.6L85.3 23.2L88.1 24.2Z", w: 88.6, gualaquiza: [37, 75.3], cuenca: [30.5, 67.6], quito: [38.7, 25.4] };
