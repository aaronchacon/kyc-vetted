import type { Localized } from '../../core/i18n/i18n';

const EN = {
  rail: {
    navAria: 'Console',
    scope: 'Compliance Console',
    nav: {
      cases: 'Cases',
      screening: 'Screening',
      reports: 'Reports',
      audit: 'Audit log',
      settings: 'Settings',
    },
    soon: 'soon',
    notInDemo: 'Not part of this demo',
    userRole: 'Compliance officer',
    back: '← Back to site',
  },
  dashboard: {
    title: 'Cases',
    /** Rendered after the live row count. */
    subtitle: 'open and recent cases · sorted by submission',
    headers: {
      case: 'Case',
      applicant: 'Applicant',
      country: 'Country',
      risk: 'Risk',
      status: 'Status',
      submitted: 'Submitted',
    },
    status: {
      in_review: 'In review',
      approved: 'Approved',
      rejected: 'Rejected',
    },
  },
  audit: {
    title: 'Audit log',
    /** Rendered after the live event count. */
    subtitle: 'recorded events · human and AI actions, side by side',
    headers: {
      time: 'Time',
      case: 'Case',
      actor: 'Actor',
      event: 'Event',
    },
    actors: {
      ai: 'AI',
      officer: 'Officer',
    },
    kinds: {
      case_created: 'Case created',
      ai_extraction: 'AI field extraction',
      screening: 'Sanctions & media screening',
      decision_approved: 'Decision: approved',
      decision_rejected: 'Decision: rejected',
    },
  },
  detail: {
    asideAria: 'Case detail',
    closeAria: 'Close case detail',
    summaryTitle: 'AI case summary',
    investigate: 'Investigate',
    agentActivity: 'Agent activity',
    chatEmptyTitle: 'Investigate this case',
    chatPlaceholder: 'Ask about this case',
    decision: 'Decision',
    requestDecision: 'Request decision',
    approvalTitle: 'Decision required',
  },
};

export const CONSOLE_I18N: Localized<typeof EN> = {
  en: EN,
  es: {
    rail: {
      navAria: 'Consola',
      scope: 'Consola de Compliance',
      nav: {
        cases: 'Casos',
        screening: 'Screening',
        reports: 'Informes',
        audit: 'Registro de auditoría',
        settings: 'Ajustes',
      },
      soon: 'pronto',
      notInDemo: 'No forma parte de esta demo',
      userRole: 'Oficial de compliance',
      back: '← Volver al sitio',
    },
    dashboard: {
      title: 'Casos',
      subtitle: 'casos abiertos y recientes · ordenados por fecha de envío',
      headers: {
        case: 'Caso',
        applicant: 'Solicitante',
        country: 'País',
        risk: 'Riesgo',
        status: 'Estado',
        submitted: 'Enviado',
      },
      status: {
        in_review: 'En revisión',
        approved: 'Aprobado',
        rejected: 'Rechazado',
      },
    },
    audit: {
      title: 'Registro de auditoría',
      subtitle: 'eventos registrados · acciones humanas y de IA, lado a lado',
      headers: {
        time: 'Hora',
        case: 'Caso',
        actor: 'Actor',
        event: 'Evento',
      },
      actors: {
        ai: 'IA',
        officer: 'Oficial',
      },
      kinds: {
        case_created: 'Caso creado',
        ai_extraction: 'Extracción de campos por IA',
        screening: 'Screening de sanciones y medios',
        decision_approved: 'Decisión: aprobado',
        decision_rejected: 'Decisión: rechazado',
      },
    },
    detail: {
      asideAria: 'Detalle del caso',
      closeAria: 'Cerrar el detalle del caso',
      summaryTitle: 'Resumen del caso por IA',
      investigate: 'Investigar',
      agentActivity: 'Actividad del agente',
      chatEmptyTitle: 'Investiga este caso',
      chatPlaceholder: 'Pregunta sobre este caso',
      decision: 'Decisión',
      requestDecision: 'Solicitar decisión',
      approvalTitle: 'Decisión requerida',
    },
  },
};

/** Keys the rail's structural nav config may reference. */
export type ConsoleNavKey = keyof typeof EN.rail.nav;
