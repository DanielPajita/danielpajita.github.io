---
---

{% include menu.html %}

<!-- ==================================================
     PRESENTACIÓN
     ================================================== -->

<div class="bloque-horizontal">

  <img src="{{ '/imagenes/foto_perfil.jpg' | relative_url }}"
       alt="Fotografía de perfil"
       class="perfil-foto"
       width="150"
       height="150">

  <div class="bloque-texto">

    <h1 class="bloque-titulo">Presentación</h1>

    <p>
      Soy economista y estudiante de maestría en Ciencia de Datos.
      Además de mi actividad profesional, me interesa desarrollar
      investigaciones por iniciativa propia, explorando preguntas
      a partir de datos y fuentes documentales.
    </p>

    <p>
      En esta página comparto investigaciones en desarrollo,
      análisis estadísticos y recursos metodológicos,
      así como exploraciones sobre historia.
    </p>

  </div>

</div>


<!-- ==================================================
     ÁREAS DE INTERÉS
     ================================================== -->

<h2>Áreas de interés</h2>

<div class="perfil-intereses" id="perfil-intereses">

  <!-- Economía aplicada y políticas públicas -->

  <button type="button"
          class="tarjeta-interes"
          data-interes="economia"
          aria-controls="panel-economia"
          aria-pressed="false">

    <span class="perfil-icono" aria-hidden="true">📈</span>

    <strong>Economía aplicada y políticas públicas</strong>

  </button>


  <!-- Ciencia de datos y métodos cuantitativos -->

  <button type="button"
          class="tarjeta-interes"
          data-interes="datos"
          aria-controls="panel-datos"
          aria-pressed="false">

    <span class="perfil-icono" aria-hidden="true">💻</span>

    <strong>Ciencia de datos y métodos cuantitativos</strong>

  </button>


  <!-- Educación, mercado laboral y salud -->

  <button type="button"
          class="tarjeta-interes"
          data-interes="social"
          aria-controls="panel-social"
          aria-pressed="false">

    <span class="perfil-icono" aria-hidden="true">🎓</span>

    <strong>Educación, mercado laboral y salud</strong>

  </button>


  <!-- Investigación histórica -->

  <button type="button"
          class="tarjeta-interes"
          data-interes="historia"
          aria-controls="panel-historia"
          aria-pressed="false">

    <span class="perfil-icono" aria-hidden="true">📜</span>

    <strong>Investigación histórica</strong>

  </button>

</div>


<!-- ==================================================
     PANEL DINÁMICO
     ================================================== -->

<div class="perfil-panel"
     id="perfil-panel"
     aria-live="polite"
     hidden>

  <!-- Panel: Economía aplicada y políticas públicas -->

  <section class="panel-interes" id="panel-economia" hidden>

    <h3>Economía aplicada y políticas públicas</h3>

    <p>
      Aplicación de métodos económicos y estadísticos
      al análisis de problemas económicos, al desempeño
      empresarial y a la evaluación de intervenciones públicas.
    </p>

    <div class="interes-etiqueta-titulo">
      Líneas de interés
    </div>

    <div class="interes-etiquetas">

      <span>Evaluación de políticas públicas</span>
      <span>Productividad empresarial</span>
      <span>Desarrollo económico</span>
      <span>Evaluación de impacto</span>

    </div>

  </section>


  <!-- Panel: Ciencia de datos -->

  <section class="panel-interes" id="panel-datos" hidden>

    <h3>Ciencia de datos y métodos cuantitativos</h3>

    <p>
      Aplicación de métodos estadísticos, econométricos
      y computacionales para analizar datos y desarrollar
      investigaciones reproducibles.
    </p>

    <div class="interes-etiqueta-titulo">
      Líneas de interés
    </div>

    <div class="interes-etiquetas">

      <span>Econometría aplicada</span>
      <span>Aprendizaje automático</span>
      <span>Estadística bayesiana</span>
      <span>Análisis de datos geoespaciales</span>

    </div>

  </section>


  <!-- Panel: Educación, mercado laboral y salud -->

  <section class="panel-interes" id="panel-social" hidden>

    <h3>Educación, mercado laboral y salud</h3>

    <p>
      Estudio de las condiciones de acceso a la educación,
      las características del mercado laboral y los
      determinantes socioeconómicos de la salud.
    </p>

    <div class="interes-etiqueta-titulo">
      Líneas de interés
    </div>

    <div class="interes-etiquetas">

      <span>Acceso a la educación superior</span>
      <span>Trayectorias educativas</span>
      <span>Empleo e informalidad</span>
      <span>Economía de la salud</span>

    </div>

  </section>


  <!-- Panel: Investigación histórica -->

  <section class="panel-interes" id="panel-historia" hidden>

    <h3>Investigación histórica</h3>

    <p>
      Estudio de procesos históricos mediante el análisis
      crítico de fuentes documentales y la incorporación
      de métodos cuantitativos.
    </p>

    <div class="interes-etiqueta-titulo">
      Líneas de interés
    </div>

    <div class="interes-etiquetas">

      <span>Historia económica</span>
      <span>Historia del Perú</span>
      <span>Historia universal</span>
      <span>Cliometría</span>

    </div>

  </section>

</div>


<!-- ==================================================
     HERRAMIENTAS DE TRABAJO
     ================================================== -->

<h2>Herramientas de trabajo</h2>

<div class="perfil-herramientas">

  <img src="{{ '/imagenes/python.svg' | relative_url }}"
       alt="Python"
       title="Python"
       width="45"
       height="45">

  <img src="{{ '/imagenes/rstudio.svg' | relative_url }}"
       alt="RStudio"
       title="RStudio"
       width="45"
       height="45">

  <img src="{{ '/imagenes/stata.svg' | relative_url }}"
       alt="Stata"
       title="Stata"
       width="45"
       height="45">

</div>


<!-- ==================================================
     APOYO DE INTELIGENCIA ARTIFICIAL
     ================================================== -->

<div class="perfil-ia">

  <div class="perfil-ia-iconos">

    <img src="{{ '/imagenes/openai.svg' | relative_url }}"
         alt="OpenAI"
         title="Codex de OpenAI"
         width="38"
         height="38">

    <img src="{{ '/imagenes/notebooklm.svg' | relative_url }}"
         alt="Gemini Notebook"
         title="Gemini Notebook de Google"
         width="38"
         height="38">

  </div>

  <div class="perfil-ia-texto">

    <strong>Apoyo de inteligencia artificial:</strong>

    Utilizo Codex de OpenAI para desarrollar y revisar código,
    y Gemini Notebook para consultar documentos extensos
    de historia, normativa y políticas públicas.

  </div>

</div>