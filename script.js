(function () {
  "use strict";

  // Datos locales de ejemplo
  const VACANTES_PE = [
    {
      carrera: "Carrera",
      experiencia: "Sin experiencia",
      titulo: "Asistente administrativo",
      requisitos: "Administración y Excel básico.",
      cierre: "20 dic."
    },
    {
      carrera: "Administración",
      experiencia: "Sin experiencia",
      titulo: "Asistente administrativo",
      requisitos: "Administración y Excel básico.",
      cierre: "20 dic."
    },
    {
      carrera: "Administración",
      experiencia: "Prácticas preprofesionales",
      titulo: "Practicante de operaciones y control",
      requisitos: "Administración, reportes en Excel y seguimiento de pedidos.",
      cierre: "22 dic."
    },
    {
      carrera: "Administración",
      experiencia: "Menos de 1 año",
      titulo: "Auxiliar de gestión administrativa",
      requisitos: "Administración, Excel intermedio y coordinación interna.",
      cierre: "26 dic."
    },
    {
      carrera: "Marketing",
      experiencia: "Sin experiencia",
      titulo: "Asistente junior de contenidos",
      requisitos: "Redacción, redes sociales y nociones de diseño.",
      cierre: "19 dic."
    },
    {
      carrera: "Marketing",
      experiencia: "Prácticas preprofesionales",
      titulo: "Practicante de marketing digital",
      requisitos: "Campañas básicas, métricas y calendario editorial.",
      cierre: "24 dic."
    },
    {
      carrera: "Marketing",
      experiencia: "Menos de 1 año",
      titulo: "Ejecutivo junior de campañas",
      requisitos: "Seguimiento de leads, reportes semanales y coordinación.",
      cierre: "28 dic."
    },
    {
      carrera: "Ingeniería",
      experiencia: "Sin experiencia",
      titulo: "Asistente técnico de soporte",
      requisitos: "Lógica de procesos, hojas de cálculo y registro de incidencias.",
      cierre: "21 dic."
    },
    {
      carrera: "Ingeniería",
      experiencia: "Prácticas preprofesionales",
      titulo: "Practicante de mejora continua",
      requisitos: "Mapeo de procesos, Excel y análisis básico de tiempos.",
      cierre: "25 dic."
    },
    {
      carrera: "Ingeniería",
      experiencia: "Menos de 1 año",
      titulo: "Analista junior de procesos",
      requisitos: "Indicadores operativos, documentación y soporte a equipos.",
      cierre: "29 dic."
    }
  ];

  const PREFERENCIAS_IA_PE = {
    "carrera-excel": {
      vacante: "Auxiliar de oficina",
      motivo: "Coincide con tu carrera y Excel."
    },
    "remoto-hibrido": {
      vacante: "Asistente de soporte remoto",
      motivo: "Coincide con modalidad híbrida y tu perfil inicial."
    },
    "capacitacion": {
      vacante: "Aprendiz de coordinación",
      motivo: "Incluye inducción guiada desde el primer día."
    }
  };

  const COMPARACIONES_CO = {
    ab: {
      label1: "Oferta A",
      label2: "Oferta B",
      sueldo1: "S/ 4 200",
      sueldo2: "S/ 4 800",
      sueldoNum1: 4200,
      sueldoNum2: 4800,
      modalidad1: "Híbrida",
      modalidad2: "Presencial",
      detalle1: "Oferta A · Analista comercial: S/ 4 200 mensuales, modalidad híbrida (2 días en oficina), bono por metas trimestral.",
      detalle2: "Oferta B · Coordinador de cuentas: S/ 4 800 mensuales, modalidad presencial en San Isidro, asignación de movilidad."
    },
    cd: {
      label1: "Oferta C",
      label2: "Oferta D",
      sueldo1: "S/ 5 100",
      sueldo2: "S/ 4 600",
      sueldoNum1: 5100,
      sueldoNum2: 4600,
      modalidad1: "Presencial",
      modalidad2: "Híbrida",
      detalle1: "Oferta C · Especialista de operaciones: S/ 5 100 mensuales, modalidad presencial, seguro privado tras periodo de prueba.",
      detalle2: "Oferta D · Analista de proyectos: S/ 4 600 mensuales, modalidad híbrida (3 días en oficina), horario flexible."
    }
  };

  const SECTORES_IA_CS = [
    {
      linea1: "Ventas aprovecha tu experiencia",
      linea2: "en atención al cliente."
    },
    {
      linea1: "Operaciones y logística valoran",
      linea2: "la resolución rápida de consultas."
    },
    {
      linea1: "Soporte a clientes tech combina",
      linea2: "empatía y registro ordenado."
    }
  ];

  const CURSOS_DETALLE = {
    "CRM básico": {
      titulo: "Curso: CRM básico",
      info: "Duración: 12 horas · Modalidad: Online a tu ritmo · Nivel: Inicial",
      temario: "Aprende a registrar contactos, dar seguimiento a oportunidades y generar reportes de ventas."
    },
    "Excel para análisis de datos": {
      titulo: "Curso: Excel para análisis de datos",
      info: "Duración: 16 horas · Modalidad: Práctica guiada · Nivel: Intermedio",
      temario: "Domina tablas dinámicas, funciones de búsqueda y limpieza de datos para reportes operativos."
    },
    "Gestión ágil de tareas": {
      titulo: "Curso: Gestión ágil de tareas",
      info: "Duración: 10 horas · Modalidad: Online · Nivel: Inicial",
      temario: "Organiza tableros, prioridades semanales y entregas en equipos multidisciplinarios."
    }
  };

  // Estado de la aplicación
  const state = {
    activeScreen: "primer-empleo",
    pe: {
      carrera: "Carrera",
      experiencia: "Sin experiencia",
      guardada: false,
      recordatorio: false,
      postulada: false,
      criterioIA: "carrera-excel",
      iaOculta: false,
      prefsAbiertas: false
    },
    co: {
      par: "ab",
      criterioResumen: null, // null = ambos, 'sueldo' o 'modalidad'
      criteriosAbiertos: false,
      detallesAbiertos: false,
      perfilAbierto: false,
      postulacion: "Oferta A · En revisión"
    },
    cs: {
      habilidades: ["Atención al cliente"],
      anadirAbierto: false,
      cursoAbierto: false,
      sectorIdx: 0,
      iaDescartada: false
    }
  };

  // Navegación entre pantallas
  const navButtons = document.querySelectorAll(".nav-link");
  const screens = {
    "primer-empleo": document.getElementById("screen-primer-empleo"),
    "comparar-ofertas": document.getElementById("screen-comparar-ofertas"),
    "cambiar-sector": document.getElementById("screen-cambiar-sector")
  };

  function switchScreen(screenId) {
    if (!screens[screenId]) return;
    state.activeScreen = screenId;

    Object.entries(screens).forEach(([id, el]) => {
      el.classList.toggle("is-hidden", id !== screenId);
    });

    navButtons.forEach((btn) => {
      const isCurrent = btn.dataset.screen === screenId;
      btn.classList.toggle("is-active", isCurrent);
      if (isCurrent) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    const mainEl = document.getElementById("main-content");
    if (mainEl) {
      mainEl.focus({ preventScroll: true });
    }
  }

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchScreen(btn.dataset.screen);
    });
  });

  // ==========================================
  // 1. PRIMER EMPLEO
  // ==========================================
  const selectCarrera = document.getElementById("select-carrera");
  const selectExperiencia = document.getElementById("select-experiencia");
  const vacanteTitulo = document.getElementById("vacante-titulo");
  const vacanteRequisitos = document.getElementById("vacante-requisitos");
  const vacanteCierre = document.getElementById("vacante-cierre");
  const btnPostularPE = document.getElementById("btn-postular-pe");
  const btnGuardarPE = document.getElementById("btn-guardar-pe");
  const btnDeshacerGuardar = document.getElementById("btn-deshacer-guardar");
  const confirmPanelPE = document.getElementById("confirm-postulacion-pe");
  const confirmTextoPE = document.getElementById("confirm-texto-pe");
  const btnConfirmarPE = document.getElementById("btn-confirmar-pe");
  const btnCancelarPE = document.getElementById("btn-cancelar-pe");
  const chkRecordatorio = document.getElementById("chk-recordatorio");
  const statusPE = document.getElementById("status-pe");

  const aiVacanteNombre = document.getElementById("ai-vacante-nombre");
  const aiVacanteMotivo = document.getElementById("ai-vacante-motivo");
  const aiContentPE = document.getElementById("ai-content-pe");
  const aiHiddenMsgPE = document.getElementById("ai-hidden-msg-pe");
  const aiPrefsBoxPE = document.getElementById("ai-prefs-box-pe");
  const selectPrefCriterio = document.getElementById("select-pref-criterio");
  const btnPreferenciasPE = document.getElementById("btn-preferencias-pe");
  const btnOcultarPE = document.getElementById("btn-ocultar-pe");
  const statusAIPE = document.getElementById("status-ai-pe");

  function findVacantePE(carrera, experiencia) {
    const exact = VACANTES_PE.find(
      (v) => v.carrera === carrera && v.experiencia === experiencia
    );
    if (exact) return exact;

    const byCarrera = VACANTES_PE.find((v) => v.carrera === carrera);
    if (byCarrera) {
      return {
        carrera,
        experiencia,
        titulo: byCarrera.titulo,
        requisitos: byCarrera.requisitos,
        cierre: byCarrera.cierre
      };
    }

    const byExp = VACANTES_PE.find((v) => v.experiencia === experiencia);
    if (byExp) {
      return {
        carrera,
        experiencia,
        titulo: byExp.titulo,
        requisitos: byExp.requisitos,
        cierre: byExp.cierre
      };
    }

    return VACANTES_PE[0];
  }

  function renderPrimerEmpleo() {
    const vacante = findVacantePE(state.pe.carrera, state.pe.experiencia);
    vacanteTitulo.textContent = vacante.titulo;
    vacanteRequisitos.textContent = `Requisitos: ${vacante.requisitos}`;
    vacanteCierre.textContent = `Cierre: ${vacante.cierre}`;

    btnGuardarPE.textContent = state.pe.guardada ? "Guardada" : "Guardar";
    btnGuardarPE.setAttribute("aria-pressed", String(state.pe.guardada));
    btnDeshacerGuardar.classList.toggle("is-hidden", !state.pe.guardada);

    chkRecordatorio.checked = state.pe.recordatorio;

    // Panel IA Primer empleo
    const pref = PREFERENCIAS_IA_PE[state.pe.criterioIA] || PREFERENCIAS_IA_PE["carrera-excel"];
    aiVacanteNombre.textContent = pref.vacante;
    aiVacanteMotivo.textContent = pref.motivo;

    aiContentPE.classList.toggle("is-hidden", state.pe.iaOculta);
    aiHiddenMsgPE.classList.toggle("is-hidden", !state.pe.iaOculta);
    aiPrefsBoxPE.classList.toggle("is-hidden", !state.pe.prefsAbiertas || state.pe.iaOculta);
  }

  selectCarrera.addEventListener("change", () => {
    state.pe.carrera = selectCarrera.value;
    state.pe.postulada = false;
    confirmPanelPE.classList.add("is-hidden");
    renderPrimerEmpleo();
    statusPE.textContent = `Filtro actualizado: ${state.pe.carrera} · ${state.pe.experiencia}.`;
  });

  selectExperiencia.addEventListener("change", () => {
    state.pe.experiencia = selectExperiencia.value;
    state.pe.postulada = false;
    confirmPanelPE.classList.add("is-hidden");
    renderPrimerEmpleo();
    statusPE.textContent = `Filtro actualizado: ${state.pe.carrera} · ${state.pe.experiencia}.`;
  });

  btnGuardarPE.addEventListener("click", () => {
    if (!state.pe.guardada) {
      state.pe.guardada = true;
      renderPrimerEmpleo();
      statusPE.textContent = `Vacante «${vacanteTitulo.textContent}» marcada como Guardada.`;
    } else {
      state.pe.guardada = false;
      renderPrimerEmpleo();
      statusPE.textContent = "Vacante retirada de guardadas.";
    }
  });

  btnDeshacerGuardar.addEventListener("click", () => {
    state.pe.guardada = false;
    renderPrimerEmpleo();
    statusPE.textContent = "Se deshizo la acción de guardar.";
  });

  chkRecordatorio.addEventListener("change", () => {
    state.pe.recordatorio = chkRecordatorio.checked;
    statusPE.textContent = state.pe.recordatorio
      ? "Recordatorio activado antes del cierre."
      : "Recordatorio desactivado.";
  });

  btnPostularPE.addEventListener("click", () => {
    confirmTextoPE.textContent = `¿Confirmas tu postulación a «${vacanteTitulo.textContent}»?`;
    confirmPanelPE.classList.remove("is-hidden");
    statusPE.textContent = "Esperando confirmación de postulación.";
  });

  btnConfirmarPE.addEventListener("click", () => {
    state.pe.postulada = true;
    confirmPanelPE.classList.add("is-hidden");
    statusPE.textContent = "Postulación recibida";
  });

  btnCancelarPE.addEventListener("click", () => {
    confirmPanelPE.classList.add("is-hidden");
    statusPE.textContent = "Postulación cancelada.";
  });

  btnPreferenciasPE.addEventListener("click", () => {
    if (state.pe.iaOculta) {
      state.pe.iaOculta = false;
      state.pe.prefsAbiertas = true;
      renderPrimerEmpleo();
      statusAIPE.textContent = "Sugerencia visible. Elige un criterio.";
      return;
    }
    state.pe.prefsAbiertas = !state.pe.prefsAbiertas;
    renderPrimerEmpleo();
    statusAIPE.textContent = state.pe.prefsAbiertas
      ? "Selecciona un criterio para ajustar la recomendación."
      : "Preferencias cerradas.";
  });

  selectPrefCriterio.addEventListener("change", () => {
    state.pe.criterioIA = selectPrefCriterio.value;
    state.pe.iaOculta = false;
    renderPrimerEmpleo();
    const pref = PREFERENCIAS_IA_PE[state.pe.criterioIA];
    statusAIPE.textContent = `Recomendación actualizada: ${pref.vacante}.`;
  });

  btnOcultarPE.addEventListener("click", () => {
    state.pe.iaOculta = true;
    state.pe.prefsAbiertas = false;
    renderPrimerEmpleo();
    statusAIPE.textContent = "Sugerencia oculta.";
  });

  // ==========================================
  // 2. COMPARAR OFERTAS
  // ==========================================
  const selectComparacion = document.getElementById("select-comparacion");
  const btnUsarPerfil = document.getElementById("btn-usar-perfil");
  const formPerfilCV = document.getElementById("form-perfil-cv");
  const inputNombreCV = document.getElementById("input-nombre-cv");
  const inputCVArchivo = document.getElementById("input-cv-archivo");
  const selectOfertaPostular = document.getElementById("select-oferta-postular");
  const btnConfirmarPostulacionCO = document.getElementById("btn-confirmar-postulacion-co");
  const btnCerrarPerfilCV = document.getElementById("btn-cerrar-perfil-cv");

  const thOferta1 = document.getElementById("th-oferta-1");
  const thOferta2 = document.getElementById("th-oferta-2");
  const tdSueldo1 = document.getElementById("td-sueldo-1");
  const tdSueldo2 = document.getElementById("td-sueldo-2");
  const tdModalidad1 = document.getElementById("td-modalidad-1");
  const tdModalidad2 = document.getElementById("td-modalidad-2");
  const postulacionActual = document.getElementById("postulacion-actual");

  const detalleOfertasBox = document.getElementById("detalle-ofertas-box");
  const detalleOferta1 = document.getElementById("detalle-oferta-1");
  const detalleOferta2 = document.getElementById("detalle-oferta-2");
  const btnCerrarDetallesOfertas = document.getElementById("btn-cerrar-detalles-ofertas");

  const criterioSelectorCO = document.getElementById("criterio-selector-co");
  const btnCriterioSueldo = document.getElementById("btn-criterio-sueldo");
  const btnCriterioModalidad = document.getElementById("btn-criterio-modalidad");
  const aiResumenLinea1 = document.getElementById("ai-resumen-linea-1");
  const aiResumenLinea2 = document.getElementById("ai-resumen-linea-2");
  const btnVerCriterios = document.getElementById("btn-ver-criterios");
  const btnVerOfertas = document.getElementById("btn-ver-ofertas");
  const statusCO = document.getElementById("status-co");
  const statusAICO = document.getElementById("status-ai-co");

  function buildResumenTexto(parData, criterio) {
    const letra1 = parData.label1.replace("Oferta ", "");
    const letra2 = parData.label2.replace("Oferta ", "");
    const diff = Math.abs(parData.sueldoNum2 - parData.sueldoNum1);
    const mayorLetra = parData.sueldoNum2 >= parData.sueldoNum1 ? letra2 : letra1;
    const sueldoLine = `${mayorLetra} paga S/ ${diff} más al mes.`;
    const modLine = `${letra1} ofrece trabajo ${parData.modalidad1.toLowerCase()}.`;

    if (criterio === "sueldo") {
      return { line1: sueldoLine, line2: "" };
    }
    if (criterio === "modalidad") {
      return {
        line1: `${letra1}: ${parData.modalidad1}.`,
        line2: `${letra2}: ${parData.modalidad2}.`
      };
    }
    return { line1: sueldoLine, line2: modLine };
  }

  function renderCompararOfertas() {
    const data = COMPARACIONES_CO[state.co.par] || COMPARACIONES_CO.ab;

    thOferta1.textContent = data.label1;
    thOferta2.textContent = data.label2;
    tdSueldo1.textContent = data.sueldo1;
    tdSueldo2.textContent = data.sueldo2;
    tdModalidad1.textContent = data.modalidad1;
    tdModalidad2.textContent = data.modalidad2;

    // Actualizar opciones del selector dentro del formulario de postulación
    selectOfertaPostular.innerHTML = "";
    const opt1 = document.createElement("option");
    opt1.value = data.label1;
    opt1.textContent = data.label1;
    const opt2 = document.createElement("option");
    opt2.value = data.label2;
    opt2.textContent = data.label2;
    selectOfertaPostular.appendChild(opt1);
    selectOfertaPostular.appendChild(opt2);

    postulacionActual.textContent = state.co.postulacion;

    const resumen = buildResumenTexto(data, state.co.criterioResumen);
    aiResumenLinea1.textContent = resumen.line1;
    aiResumenLinea2.textContent = resumen.line2;
    aiResumenLinea2.classList.toggle("is-hidden", !resumen.line2);

    criterioSelectorCO.classList.toggle("is-hidden", !state.co.criteriosAbiertos);
    btnCriterioSueldo.classList.toggle("is-selected", state.co.criterioResumen === "sueldo");
    btnCriterioSueldo.setAttribute("aria-pressed", String(state.co.criterioResumen === "sueldo"));
    btnCriterioModalidad.classList.toggle("is-selected", state.co.criterioResumen === "modalidad");
    btnCriterioModalidad.setAttribute("aria-pressed", String(state.co.criterioResumen === "modalidad"));

    formPerfilCV.classList.toggle("is-hidden", !state.co.perfilAbierto);

    detalleOferta1.textContent = data.detalle1;
    detalleOferta2.textContent = data.detalle2;
    detalleOfertasBox.classList.toggle("is-hidden", !state.co.detallesAbiertos);
  }

  selectComparacion.addEventListener("change", () => {
    state.co.par = selectComparacion.value;
    renderCompararOfertas();
    const data = COMPARACIONES_CO[state.co.par];
    statusCO.textContent = `Comparando ${data.label1} y ${data.label2}.`;
    statusAICO.textContent = `Resumen actualizado para ${data.label1} y ${data.label2}.`;
  });

  btnUsarPerfil.addEventListener("click", () => {
    state.co.perfilAbierto = !state.co.perfilAbierto;
    renderCompararOfertas();
    statusCO.textContent = state.co.perfilAbierto
      ? "Formulario de perfil y CV cargado con datos de ejemplo."
      : "Formulario de perfil y CV oculto.";
  });

  btnConfirmarPostulacionCO.addEventListener("click", () => {
    const ofertaElegida = selectOfertaPostular.value;
    const nombre = inputNombreCV.value.trim() || "Candidato/a";
    const cv = inputCVArchivo.value.trim() || "CV.pdf";
    state.co.postulacion = `${ofertaElegida} · Postulación enviada (${nombre} · ${cv})`;
    state.co.perfilAbierto = false;
    renderCompararOfertas();
    statusCO.textContent = `Estado actualizado: ${state.co.postulacion}.`;
  });

  btnCerrarPerfilCV.addEventListener("click", () => {
    state.co.perfilAbierto = false;
    renderCompararOfertas();
    statusCO.textContent = "Formulario cerrado.";
  });

  btnVerCriterios.addEventListener("click", () => {
    state.co.criteriosAbiertos = !state.co.criteriosAbiertos;
    renderCompararOfertas();
    statusAICO.textContent = state.co.criteriosAbiertos
      ? "Elige Sueldo o Modalidad para filtrar el resumen."
      : "Selector de criterios oculto.";
  });

  btnCriterioSueldo.addEventListener("click", () => {
    state.co.criterioResumen = "sueldo";
    renderCompararOfertas();
    statusAICO.textContent = "Resumen de IA enfocado en Sueldo.";
  });

  btnCriterioModalidad.addEventListener("click", () => {
    state.co.criterioResumen = "modalidad";
    renderCompararOfertas();
    statusAICO.textContent = "Resumen de IA enfocado en Modalidad.";
  });

  btnVerOfertas.addEventListener("click", () => {
    state.co.detallesAbiertos = !state.co.detallesAbiertos;
    renderCompararOfertas();
    statusCO.textContent = state.co.detallesAbiertos
      ? "Mostrando detalles completos de las ofertas comparadas."
      : "Detalles de las ofertas ocultos.";
  });

  btnCerrarDetallesOfertas.addEventListener("click", () => {
    state.co.detallesAbiertos = false;
    renderCompararOfertas();
    statusCO.textContent = "Detalles de las ofertas ocultos.";
  });

  // ==========================================
  // 3. CAMBIAR DE SECTOR
  // ==========================================
  const skillsList = document.getElementById("skills-list");
  const btnAbrirAnadir = document.getElementById("btn-abrir-anadir");
  const addSkillPanel = document.getElementById("add-skill-panel");
  const selectNuevaHabilidad = document.getElementById("select-nueva-habilidad");
  const inputHabilidadCustom = document.getElementById("input-habilidad-custom");
  const btnConfirmarAnadir = document.getElementById("btn-confirmar-anadir");
  const btncancelarAnadir = document.getElementById("btn-cancelar-anadir");

  const puestoCompatibleTitulo = document.getElementById("puesto-compatible-titulo");
  const habilidadesTienes = document.getElementById("habilidades-tienes");
  const habilidadesFalta = document.getElementById("habilidades-falta");
  const cursoSugeridoTexto = document.getElementById("curso-sugerido-texto");
  const btnVerCurso = document.getElementById("btn-ver-curso");
  const cursoDetallePanel = document.getElementById("curso-detalle-panel");
  const cursoDetalleTitulo = document.getElementById("curso-detalle-titulo");
  const cursoDetalleInfo = document.getElementById("curso-detalle-info");
  const cursoDetalleTemario = document.getElementById("curso-detalle-temario");
  const btnCerrarCurso = document.getElementById("btn-cerrar-curso");
  const statusCS = document.getElementById("status-cs");

  const aiContentCS = document.getElementById("ai-content-cs");
  const aiHiddenMsgCS = document.getElementById("ai-hidden-msg-cs");
  const aiSectorTexto1 = document.getElementById("ai-sector-texto-1");
  const aiSectorTexto2 = document.getElementById("ai-sector-texto-2");
  const btnVerOtroSector = document.getElementById("btn-ver-otro-sector");
  const btnDescartarSector = document.getElementById("btn-descartar-sector");
  const statusAICS = document.getElementById("status-ai-cs");

  function evaluateSectorProgress(skills) {
    const normalized = skills.map((s) => s.toLowerCase());
    const hasCRM = normalized.some((s) => s.includes("crm"));
    const hasExcel = normalized.some((s) => s.includes("excel") || s.includes("hojas de cálculo") || s.includes("datos"));
    const hasProjects = normalized.some((s) => s.includes("proyecto") || s.includes("gestión") || s.includes("coordinación"));

    let puesto = "Asistente de ventas";
    let falta = "manejo de clientes en un CRM.";
    let curso = "CRM básico";

    if (hasCRM && !hasExcel) {
      puesto = "Ejecutivo comercial junior";
      falta = "análisis de datos en hojas de cálculo.";
      curso = "Excel para análisis de datos";
    } else if (hasCRM && hasExcel && !hasProjects) {
      puesto = "Coordinador comercial junior";
      falta = "coordinación de proyectos.";
      curso = "Gestión ágil de tareas";
    } else if (hasCRM && hasExcel && hasProjects) {
      puesto = "Líder de cuentas inicial";
      falta = "ninguna habilidad clave pendiente para este rol.";
      curso = "CRM básico";
    }

    const tienesTexto =
      skills.length > 0
        ? `Ya tienes: ${skills.map((s) => s.toLowerCase()).join(", ")}.`
        : "Ya tienes: ninguna habilidad registrada aún.";

    return {
      puesto,
      tienesTexto,
      faltaTexto: `Te falta: ${falta}`,
      curso
    };
  }

  function renderCambiarSector() {
    skillsList.innerHTML = "";
    state.cs.habilidades.forEach((skill) => {
      const chip = document.createElement("span");
      chip.className = "skill-chip";
      chip.setAttribute("role", "listitem");

      const label = document.createElement("span");
      label.textContent = skill;

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "chip-remove";
      removeBtn.setAttribute("aria-label", `Quitar ${skill}`);
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", () => {
        state.cs.habilidades = state.cs.habilidades.filter((item) => item !== skill);
        renderCambiarSector();
        statusCS.textContent = `Habilidad «${skill}» quitada. Puesto y curso actualizados.`;
      });

      chip.appendChild(label);
      chip.appendChild(removeBtn);
      skillsList.appendChild(chip);
    });

    const evalRes = evaluateSectorProgress(state.cs.habilidades);
    puestoCompatibleTitulo.textContent = evalRes.puesto;
    habilidadesTienes.textContent = evalRes.tienesTexto;
    habilidadesFalta.textContent = evalRes.faltaTexto;
    cursoSugeridoTexto.textContent = `Curso: ${evalRes.curso}`;

    const cursoObj = CURSOS_DETALLE[evalRes.curso] || {
      titulo: `Curso: ${evalRes.curso}`,
      info: "Duración: 12 horas · Modalidad: Online · Nivel: Aplicado",
      temario: `Refuerza «${evalRes.curso}» para aplicar en ${evalRes.puesto}.`
    };
    cursoDetalleTitulo.textContent = cursoObj.titulo;
    cursoDetalleInfo.textContent = cursoObj.info;
    cursoDetalleTemario.textContent = cursoObj.temario;

    addSkillPanel.classList.toggle("is-hidden", !state.cs.anadirAbierto);
    cursoDetallePanel.classList.toggle("is-hidden", !state.cs.cursoAbierto);

    const sectorObj = SECTORES_IA_CS[state.cs.sectorIdx % SECTORES_IA_CS.length];
    aiSectorTexto1.textContent = sectorObj.linea1;
    aiSectorTexto2.textContent = sectorObj.linea2;
    aiContentCS.classList.toggle("is-hidden", state.cs.iaDescartada);
    aiHiddenMsgCS.classList.toggle("is-hidden", !state.cs.iaDescartada);
  }

  btnAbrirAnadir.addEventListener("click", () => {
    state.cs.anadirAbierto = !state.cs.anadirAbierto;
    renderCambiarSector();
    if (state.cs.anadirAbierto) {
      selectNuevaHabilidad.focus();
    }
  });

  btnConfirmarAnadir.addEventListener("click", () => {
    const customVal = inputHabilidadCustom.value.trim();
    const nueva = customVal || selectNuevaHabilidad.value;
    if (!nueva) return;

    const exists = state.cs.habilidades.some(
      (s) => s.toLowerCase() === nueva.toLowerCase()
    );
    if (!exists) {
      state.cs.habilidades.push(nueva);
    }
    inputHabilidadCustom.value = "";
    state.cs.anadirAbierto = false;
    renderCambiarSector();
    statusCS.textContent = `Habilidad «${nueva}» agregada. Puesto compatible y curso actualizados.`;
  });

  btncancelarAnadir.addEventListener("click", () => {
    state.cs.anadirAbierto = false;
    inputHabilidadCustom.value = "";
    renderCambiarSector();
  });

  btnVerCurso.addEventListener("click", () => {
    state.cs.cursoAbierto = !state.cs.cursoAbierto;
    renderCambiarSector();
    statusCS.textContent = state.cs.cursoAbierto
      ? `Mostrando detalles de ${cursoSugeridoTexto.textContent}.`
      : "Detalles del curso cerrados.";
  });

  btnCerrarCurso.addEventListener("click", () => {
    state.cs.cursoAbierto = false;
    renderCambiarSector();
    statusCS.textContent = "Detalles del curso cerrados.";
  });

  btnVerOtroSector.addEventListener("click", () => {
    state.cs.iaDescartada = false;
    state.cs.sectorIdx = (state.cs.sectorIdx + 1) % SECTORES_IA_CS.length;
    renderCambiarSector();
    const s = SECTORES_IA_CS[state.cs.sectorIdx];
    statusAICS.textContent = `Nueva sugerencia: ${s.linea1} ${s.linea2}`;
  });

  btnDescartarSector.addEventListener("click", () => {
    state.cs.iaDescartada = true;
    renderCambiarSector();
    statusAICS.textContent = "Sugerencia de sector descartada.";
  });

  // Inicialización
  renderPrimerEmpleo();
  renderCompararOfertas();
  renderCambiarSector();
})();
