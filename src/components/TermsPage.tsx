'use client';

import React from 'react';
import './TermsPage.css';

// En Next.js, Navbar y Footer vienen del layout de ruta (app/terminos/layout o app/layout).
// Este componente solo renderiza el contenido de la página.

const TermsPage: React.FC = () => {
  return (
    <div className="terms-page">
      {/* Hero */}
      <section className="terms-hero">
        <div className="container terms-hero-content">
          <h1 className="terms-hero-title">Términos y Condiciones</h1>
          <p className="terms-hero-subtitle">Última actualización: 5 de marzo de 2026</p>
        </div>
      </section>

      {/* Contenido principal */}
      <section className="terms-body">
        <div className="container terms-container">

          {/* 1. Identificación del proveedor */}
          <div className="terms-section">
            <h2 className="terms-section-title">
              <span className="terms-number">1</span>
              Identificación del proveedor
            </h2>
            <p>
              El presente documento regula los términos y condiciones aplicables a la compra y uso de los
              productos y servicios comercializados bajo la marca comercial <strong>Siempre WiFi</strong>,
              operada por <strong>Grupo Allan Asesores de Ingresos y Servicios SRL</strong>, sociedad debidamente
              constituida conforme a las leyes de la República de Costa Rica, con domicilio en Alajuela, Alajuela,
              San José, 400 metros Este de la Escuela Guadalajara, en adelante denominada <strong>"LA EMPRESA"</strong>.
            </p>
            <p>
              El acceso, compra o uso de los servicios implica la aceptación plena y sin reservas de los
              presentes Términos y Condiciones.
            </p>
          </div>

          {/* 2. Descripción del servicio */}
          <div className="terms-section">
            <h2 className="terms-section-title">
              <span className="terms-number">2</span>
              Descripción del servicio
            </h2>
            <p>
              Siempre WiFi ofrece servicios de conectividad móvil internacional, incluyendo pero no limitado a:
            </p>
            <ul className="terms-list">
              <li>Renta de dispositivos WiFi portátiles (hotspots)</li>
              <li>Planes de datos internacionales</li>
              <li>eSIM digitales</li>
              <li>SIM físicos</li>
              <li>Servicios complementarios de conectividad de internet para viajeros</li>
            </ul>
            <p>
              Los servicios están sujetos a disponibilidad de red, cobertura del operador local en cada país
              y condiciones técnicas del dispositivo del cliente.
            </p>
          </div>

          {/* 3. Proceso de compra */}
          <div className="terms-section">
            <h2 className="terms-section-title">
              <span className="terms-number">3</span>
              Proceso de compra
            </h2>
            <p>
              Las compras realizadas a través del sitio web constituyen una oferta vinculante por parte del cliente.
              LA EMPRESA confirmará la aceptación de la orden mediante correo electrónico o notificación electrónica.
            </p>
            <p>LA EMPRESA se reserva el derecho de rechazar pedidos en caso de:</p>
            <ul className="terms-list">
              <li>Errores en precios</li>
              <li>Información incompleta o incorrecta</li>
              <li>Sospecha de fraude</li>
              <li>Incumplimiento de términos necesarios</li>
            </ul>
          </div>

          {/* 4. Precios y formas de pago */}
          <div className="terms-section">
            <h2 className="terms-section-title">
              <span className="terms-number">4</span>
              Precios y formas de pago
            </h2>
            <p>
              Todos los precios están expresados en dólares estadounidenses (USD), salvo alguna indicación contraria.
            </p>
            <p>
              El pago deberá realizarse mediante los métodos disponibles en la plataforma de comercio electrónico.
              El cliente autoriza expresamente el débito del monto total al momento de la compra.
            </p>
          </div>

          <div className="terms-divider">
            <span>Política de Cancelaciones y Devoluciones</span>
          </div>

          {/* 5. Cancelaciones */}
          <div className="terms-section">
            <h2 className="terms-section-title">
              <span className="terms-number">5</span>
              Cancelaciones
            </h2>

            <h3 className="terms-subsection-title">5.1 Antes de la activación</h3>
            <p>El cliente podrá solicitar la cancelación del servicio siempre que:</p>
            <ul className="terms-list">
              <li>El servicio no haya sido activado.</li>
              <li>No se haya iniciado el período de consumo.</li>
              <li>La solicitud se realice con al menos 24 horas antes de la fecha de activación programada.</li>
            </ul>
            <p>En estos casos se podrá aplicar un cargo administrativo de hasta un 10% del monto pagado.</p>

            <h3 className="terms-subsection-title">5.2 Después de la activación</h3>
            <p>
              Una vez activado el servicio (incluyendo eSIM instaladas o SIM físicas utilizadas), no procederán
              devoluciones ni reembolsos, salvo fallas técnicas comprobables atribuibles directamente a LA EMPRESA.
            </p>
          </div>

          {/* 6. Dispositivos físicos */}
          <div className="terms-section">
            <h2 className="terms-section-title">
              <span className="terms-number">6</span>
              Dispositivos físicos
            </h2>
            <p>En caso de venta de dispositivos físicos:</p>
            <ul className="terms-list">
              <li>El cliente cuenta con 48 horas desde la recepción para reportar defectos de fábrica.</li>
              <li>No se aceptan devoluciones por mal uso, daños accidentales o manipulación indebida.</li>
              <li>El equipo deberá devolverse en su empaque original.</li>
            </ul>
          </div>

          <div className="terms-divider">
            <span>Política de Privacidad</span>
          </div>

          {/* 7. Protección de datos personales */}
          <div className="terms-section">
            <h2 className="terms-section-title">
              <span className="terms-number">7</span>
              Protección de datos personales
            </h2>
            <p>
              LA EMPRESA recopila y procesa datos personales del cliente conforme a la{' '}
              <strong>Ley N° 8968 de Protección de la Persona frente al Tratamiento de sus Datos Personales
              de Costa Rica</strong>.
            </p>
            <p>Los datos recopilados pueden incluir:</p>
            <ul className="terms-list">
              <li>Nombre completo</li>
              <li>Documento de identidad</li>
              <li>Correo electrónico</li>
              <li>Número telefónico</li>
              <li>Dirección</li>
              <li>Información de pago</li>
            </ul>
          </div>

          {/* 8. Finalidad del tratamiento */}
          <div className="terms-section">
            <h2 className="terms-section-title">
              <span className="terms-number">8</span>
              Finalidad del tratamiento
            </h2>
            <p>Los datos serán utilizados para:</p>
            <ul className="terms-list">
              <li>Procesar órdenes de compra</li>
              <li>Activar servicios</li>
              <li>Facturación</li>
              <li>Atención al cliente</li>
              <li>Prevención de fraude</li>
              <li>Cumplimiento de obligaciones legales</li>
            </ul>
            <p>
              LA EMPRESA no venderá ni cederá datos personales a terceros, salvo requerimiento legal o cuando
              sea necesario para la prestación del servicio (por ejemplo, operadores de red).
            </p>
          </div>

          {/* 9. Seguridad de la información */}
          <div className="terms-section">
            <h2 className="terms-section-title">
              <span className="terms-number">9</span>
              Seguridad de la información
            </h2>
            <p>
              LA EMPRESA implementa medidas técnicas y administrativas razonables para proteger la información
              contra acceso no autorizado, pérdida o alteración.
            </p>
            <p>No obstante, el cliente reconoce que ningún sistema es completamente seguro.</p>
          </div>

          <div className="terms-divider">
            <span>Limitación de Responsabilidad</span>
          </div>

          {/* 10. Limitaciones */}
          <div className="terms-section">
            <h2 className="terms-section-title">
              <span className="terms-number">10</span>
              Limitaciones
            </h2>
            <p>LA EMPRESA no garantiza:</p>
            <ul className="terms-list">
              <li>Velocidades específicas de conexión</li>
              <li>Cobertura total en todas las áreas geográficas</li>
              <li>Funcionamiento ininterrumpido del servicio</li>
            </ul>
            <p>
              El servicio depende de operadores terceros y condiciones técnicas fuera del control directo
              de LA EMPRESA.
            </p>
            <p>En ningún caso LA EMPRESA será responsable por:</p>
            <ul className="terms-list">
              <li>Pérdidas indirectas</li>
              <li>Lucro cesante</li>
              <li>Interrupciones por causas de fuerza mayor</li>
            </ul>
            <p>
              La responsabilidad total de LA EMPRESA no excederá el monto pagado por el cliente por el
              servicio específico contratado.
            </p>
          </div>

          <div className="terms-divider">
            <span>Propiedad Intelectual</span>
          </div>

          {/* 11. Marcas y contenido */}
          <div className="terms-section">
            <h2 className="terms-section-title">
              <span className="terms-number">11</span>
              Marcas y contenido
            </h2>
            <p>
              Todos los contenidos, logotipos, diseños, textos y materiales del sitio web son propiedad
              de LA EMPRESA y están protegidos por las leyes aplicables.
            </p>
          </div>

          <div className="terms-divider">
            <span>Jurisdicción y Ley Aplicable</span>
          </div>

          {/* 12. Legislación aplicable */}
          <div className="terms-section">
            <h2 className="terms-section-title">
              <span className="terms-number">12</span>
              Legislación aplicable
            </h2>
            <p>Los presentes términos se rigen por las leyes de la República de Costa Rica.</p>
            <p>Cualquier controversia será resuelta ante los tribunales competentes de Costa Rica.</p>
          </div>

          {/* Aceptación */}
          <div className="terms-acceptance">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V7l-8-5-8 5v5c0 6 8 10 8 10z" />
              <path d="M9.5 12l1.5 1.5 3.5-3.5" />
            </svg>
            <p>
              Al realizar una compra en el sitio web, el cliente declara haber leído, entendido y aceptado
              los presentes Términos y Condiciones.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
};

export default TermsPage;
