---
title: "Currículum vitae"
permalink: /cv/
---

{% include menu.html %}

<section class="cv-page">

  <!-- Encabezado -->

  <header class="cv-header">

    <h1>Currículum vitae</h1>

    <p class="cv-subtitle">
      Formación académica, experiencia profesional
      y métodos cuantitativos aplicados a la investigación.
    </p>

  </header>

  <!-- Tarjetas principales -->

  <div class="cv-grid">

    <!-- Resumen profesional -->

    <div class="cv-card">

      <div class="cv-label">Resumen profesional</div>

      <h2>
        Economista especializado en análisis económico y de datos
      </h2>

      <p>
        Economista con experiencia en análisis de datos,
        investigación aplicada y evaluación de políticas públicas,
        principalmente en el sector público peruano.
      </p>

      <p>
        Mi trabajo comprende el procesamiento de información
        estadística, el análisis econométrico y la aplicación
        de métodos cuantitativos al estudio de problemas
        económicos y sociales.
      </p>

      <!-- Descarga directa del PDF -->

      <a class="cv-download"
         href="{{ '/documentos/cv/CV_Daniel_Pajita.pdf' | relative_url }}"
         download="CV_Daniel_Pajita.pdf"
         type="application/pdf">

        <img src="{{ '/imagenes/cv.svg' | relative_url }}"
             alt=""
             aria-hidden="true"
             width="24"
             height="24">

        Descargar CV en PDF

      </a>

    </div>

    <!-- Formación académica -->

    <div class="cv-card">

      <div class="cv-label">Formación académica</div>

      <div class="cv-education">

        <h3>Maestría en Ciencia de Datos</h3>

        <p>
          Pontificia Universidad Católica de Chile (UC)
        </p>

        <p>En curso</p>

      </div>

      <div class="cv-education">

        <h3>Bachiller en Economía</h3>

        <p>
          Universidad Nacional del Callao (UNAC)
        </p>

        <p>2015</p>

      </div>

    </div>

  </div>

</section>