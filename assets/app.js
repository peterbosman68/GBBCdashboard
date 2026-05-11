const menuButton = document.querySelector('[data-menu-button]');
const nav = document.querySelector('[data-nav]');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const reveals = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && reveals.length) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  reveals.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 90, 360)}ms`;
    observer.observe(item);
  });
} else {
  reveals.forEach((item) => item.classList.add('visible'));
}

const dashboardRoot = document.querySelector('[data-dashboard-root]');

if (dashboardRoot) {
  const dashboardFilter = document.querySelector('[data-hotel-filter]');
  const dashboardMetrics = document.querySelector('[data-dashboard-metrics]');
  const dashboardTableHead = document.querySelector('[data-dashboard-table-head]');
  const dashboardTableBody = document.querySelector('[data-dashboard-table-body]');
  const dashboardTimestamp = document.querySelector('[data-dashboard-timestamp]');
  const occupancyChart = document.querySelector('[data-occupancy-chart]');
  const financeTrend = document.querySelector('[data-finance-trend]');
  const signalSummary = document.querySelector('[data-signal-summary]');
  const pageHero = document.querySelector('.page-hero');
  const aggregateRoot = document.querySelector('[data-aggregate-root]');
  const navRouteLinks = Array.from(document.querySelectorAll('[data-nav-route]'));
  const aggregateEyebrow = document.querySelector('[data-aggregate-eyebrow]');
  const aggregateRouteStrip = document.querySelector('[data-aggregate-route-strip]');
  const aggregateTitle = document.querySelector('[data-aggregate-title]');
  const aggregateSubtitle = document.querySelector('[data-aggregate-subtitle]');
  const aggregateSummaryLabel = document.querySelector('[data-aggregate-summary-label]');
  const aggregateSummaryTitle = document.querySelector('[data-aggregate-summary-title]');
  const aggregateMetrics = document.querySelector('[data-aggregate-metrics]');
  const aggregateTableHead = document.querySelector('[data-aggregate-table-head]');
  const aggregateTableBody = document.querySelector('[data-aggregate-table-body]');
  const aggregateHotelSelect = document.querySelector('[data-aggregate-hotel]');
  const aggregateMonthSelect = document.querySelector('[data-aggregate-month]');
  const aggregateYearSelect = document.querySelector('[data-aggregate-year]');
  const aggregateMonthField = document.querySelector('[data-aggregate-month-field]');
  const aggregateYearField = document.querySelector('[data-aggregate-year-field]');
  const detailShell = document.querySelector('[data-hotel-detail]');
  const detailTitle = document.querySelector('[data-detail-hotel-title]');
  const detailLocation = document.querySelector('[data-detail-hotel-location]');
  const detailSummaryLabel = document.querySelector('[data-detail-summary-label]');
  const detailMonthTitle = document.querySelector('[data-detail-month-title]');
  const detailSummaryCard = document.querySelector('[data-detail-summary-card]');
  const detailBackToMonth = document.querySelector('[data-detail-back-to-month]');
  const detailMetrics = document.querySelector('[data-detail-metrics]');
  const detailTableHead = document.querySelector('[data-detail-table-head]');
  const detailTableBody = document.querySelector('[data-detail-table-body]');
  const detailMonthSelect = document.querySelector('[data-detail-month]');
  const detailYearSelect = document.querySelector('[data-detail-year]');

  const months = ['Jan', 'Feb', 'Mrt', 'Apr', 'Mei'];
  const monthLabels = ['Januari', 'Februari', 'Maart', 'April', 'Mei', 'Juni', 'Juli', 'Augustus', 'September', 'Oktober', 'November', 'December'];
  const availableYears = [2023, 2024, 2025, 2026];
  const now = new Date();

  const aggregateState = {
    hotelSlug: '',
    month: now.getMonth(),
    year: now.getFullYear(),
    mode: 'dag'
  };

  const toSlug = (value) =>
    value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

  const hotels = [
    {
      name: 'GBBC Hotel Arena',
      region: 'Amsterdam',
      occupancyRate: 84,
      occupancyTrend: [76, 78, 80, 82, 84],
      adr: 204,
      ebitda: 57400,
      averageStay: 2.6,
      incidentRatio: 1.1,
      guestSatisfaction: 8.8,
      fteCount: 31.4,
      staffTurnover: 6.8,
      sickEmployees: 3,
      absenceRate: 4.2,
      locationScore: 8.6,
      managerScore: 7.8,
      source: 'PMS / Finance / HR'
    },
    {
      name: 'GBBC Hotel Centrum',
      region: 'Rotterdam',
      occupancyRate: 79,
      occupancyTrend: [72, 73, 75, 77, 79],
      adr: 188,
      ebitda: 46700,
      averageStay: 2.3,
      incidentRatio: 1.6,
      guestSatisfaction: 8.2,
      fteCount: 28.2,
      staffTurnover: 9.6,
      sickEmployees: 4,
      absenceRate: 5.1,
      locationScore: 8.1,
      managerScore: 7.2,
      source: 'PMS / Finance / HR'
    },
    {
      name: 'GBBC Hotel Kade',
      region: 'Den Haag',
      occupancyRate: 76,
      occupancyTrend: [69, 70, 72, 74, 76],
      adr: 185,
      ebitda: 41500,
      averageStay: 2.4,
      incidentRatio: 1.2,
      guestSatisfaction: 8.5,
      fteCount: 26.1,
      staffTurnover: 7.9,
      sickEmployees: 2,
      absenceRate: 3.8,
      locationScore: 8.4,
      managerScore: 8.0,
      source: 'PMS / Finance / HR'
    },
    {
      name: 'GBBC Suites Park',
      region: 'Utrecht',
      occupancyRate: 82,
      occupancyTrend: [75, 77, 78, 80, 82],
      adr: 198,
      ebitda: 56500,
      averageStay: 2.8,
      incidentRatio: 1.0,
      guestSatisfaction: 9.0,
      fteCount: 27.8,
      staffTurnover: 7.2,
      sickEmployees: 3,
      absenceRate: 4.9,
      locationScore: 8.9,
      managerScore: 8.5,
      source: 'PMS / Finance / HR'
    },
    {
      name: 'GBBC Hotel Rivier',
      region: 'Arnhem',
      occupancyRate: 73,
      occupancyTrend: [70, 71, 70, 72, 73],
      adr: 182,
      ebitda: 40400,
      averageStay: 2.1,
      incidentRatio: 2.3,
      guestSatisfaction: 7.9,
      fteCount: 24.3,
      staffTurnover: 13.1,
      sickEmployees: 5,
      absenceRate: 6.2,
      locationScore: 7.8,
      managerScore: 6.9,
      source: 'PMS / Finance / HR'
    },
    {
      name: 'GBBC Hotel Strand',
      region: 'Scheveningen',
      occupancyRate: 88,
      occupancyTrend: [81, 82, 84, 86, 88],
      adr: 207,
      ebitda: 63200,
      averageStay: 3.0,
      incidentRatio: 0.8,
      guestSatisfaction: 9.2,
      fteCount: 33.7,
      staffTurnover: 7.1,
      sickEmployees: 2,
      absenceRate: 3.4,
      locationScore: 9.1,
      managerScore: 8.8,
      source: 'PMS / Finance / HR'
    },
    {
      name: 'GBBC Boutique Noorder',
      region: 'Groningen',
      occupancyRate: 69,
      occupancyTrend: [66, 67, 67, 68, 69],
      adr: 179,
      ebitda: 33000,
      averageStay: 2.0,
      incidentRatio: 1.9,
      guestSatisfaction: 8.1,
      fteCount: 21.9,
      staffTurnover: 6.5,
      sickEmployees: 2,
      absenceRate: 4.6,
      locationScore: 8.0,
      managerScore: 7.4,
      source: 'PMS / Finance / HR'
    },
    {
      name: 'GBBC Hotel Maaszicht',
      region: 'Maastricht',
      occupancyRate: 81,
      occupancyTrend: [74, 76, 77, 79, 81],
      adr: 195,
      ebitda: 54300,
      averageStay: 2.5,
      incidentRatio: 1.4,
      guestSatisfaction: 8.8,
      fteCount: 29.5,
      staffTurnover: 7.5,
      sickEmployees: 4,
      absenceRate: 5.4,
      locationScore: 8.7,
      managerScore: 7.9,
      source: 'PMS / Finance / HR'
    },
    {
      name: 'GBBC Hotel Veluwe',
      region: 'Apeldoorn',
      occupancyRate: 74,
      occupancyTrend: [69, 70, 72, 73, 74],
      adr: 184,
      ebitda: 42200,
      averageStay: 2.2,
      incidentRatio: 1.5,
      guestSatisfaction: 8.4,
      fteCount: 23.6,
      staffTurnover: 6.2,
      sickEmployees: 2,
      absenceRate: 4.1,
      locationScore: 8.3,
      managerScore: 7.6,
      source: 'PMS / Finance / HR'
    },
    {
      name: 'GBBC Hotel Havenkwartier',
      region: 'Vlissingen',
      occupancyRate: 71,
      occupancyTrend: [67, 67, 68, 69, 71],
      adr: 181,
      ebitda: 37600,
      averageStay: 2.1,
      incidentRatio: 2.2,
      guestSatisfaction: 8.0,
      fteCount: 22.8,
      staffTurnover: 7.8,
      sickEmployees: 4,
      absenceRate: 6.0,
      locationScore: 7.9,
      managerScore: 6.8,
      source: 'PMS / Finance / HR'
    },
    {
      name: 'GBBC Hotel Poort',
      region: 'Eindhoven',
      occupancyRate: 86,
      occupancyTrend: [79, 80, 82, 84, 86],
      adr: 205,
      ebitda: 61400,
      averageStay: 2.9,
      incidentRatio: 0.9,
      guestSatisfaction: 8.9,
      fteCount: 30.2,
      staffTurnover: 7.4,
      sickEmployees: 2,
      absenceRate: 3.7,
      locationScore: 8.8,
      managerScore: 8.2,
      source: 'PMS / Finance / HR'
    }
  ].map((hotel) => ({ ...hotel, slug: toSlug(hotel.name) }));

  aggregateState.hotelSlug = hotels[0]?.slug || '';
  if (!availableYears.includes(aggregateState.year)) {
    aggregateState.year = availableYears[availableYears.length - 1];
  }

  const kpiConfig = [
    {
      key: 'occupancyRate',
      shortLabel: 'BG',
      label: 'Bezettingsgraad',
      icon: '&#127968;',
      preview: 'Hoe vol de locatie draait',
      description:
        'Percentage bezette kamers ten opzichte van het totaal beschikbare kamers. Deze KPI geeft inzicht in de operationele bezetting en stabiliteit van het hotel.',
      format: (value) => `${Math.round(value)}%`
    },
    {
      key: 'adr',
      shortLabel: 'ADR',
      label: 'ADR',
      icon: '&#128181;',
      preview: 'Gemiddelde kamerprijs per verkoop',
      description: 'Average Daily Rate. Geeft de gemiddelde opbrengst per verkochte kamer weer.',
      format: (value) => formatCurrency(value)
    },
    {
      key: 'ebitda',
      shortLabel: 'EBITDA',
      label: 'EBITDA',
      icon: '&#128200;',
      preview: 'Operationele winstcapaciteit',
      description:
        'Operationele winstgevendheid voor rente, belastingen, afschrijvingen en amortisatie. Belangrijk voor financiele sturing.',
      format: (value) => formatCurrency(value)
    },
    {
      key: 'averageStay',
      shortLabel: 'GV',
      label: 'Gemiddelde verblijfsduur',
      icon: '&#128719;',
      preview: 'Gemiddeld aantal nachten per boeking',
      description:
        'Het gemiddeld aantal nachten dat gasten verblijven. Lange verblijfsduur verlaagt operationele wisselkosten.',
      format: (value) => `${formatDecimal(value)} nachten`
    },
    {
      key: 'incidentRatio',
      shortLabel: 'IR',
      label: 'Incidentratio',
      icon: '&#9888;',
      preview: 'Incidenten per periode of volume',
      description:
        'Aantal incidenten, klachten of veiligheidsmeldingen per periode of per aantal gasten.',
      format: (value) => formatDecimal(value)
    },
    {
      key: 'guestSatisfaction',
      shortLabel: 'GT',
      label: 'Gasttevredenheid',
      icon: '&#11088;',
      preview: 'Gastbeleving uit reviews en NPS',
      description:
        'Gemiddelde tevredenheidsscore van gasten gebaseerd op reviews, enquetes of NPS.',
      format: (value) => `${formatDecimal(value)}/10`
    },
    {
      key: 'fteCount',
      shortLabel: 'FTE',
      label: 'Aantal FTE',
      icon: '&#128101;',
      preview: 'Teamcapaciteit in fte',
      description: 'Totaal aantal fulltime-equivalent medewerkers binnen de locatie.',
      format: (value) => formatDecimal(value)
    },
    {
      key: 'staffTurnover',
      shortLabel: 'PV',
      label: 'Personeelsverloop',
      icon: '&#128257;',
      preview: 'Uitstroom binnen team',
      description:
        'Percentage medewerkers dat de organisatie verlaat binnen een bepaalde periode.',
      format: (value) => `${formatDecimal(value)}%`
    },
    {
      key: 'sickEmployees',
      shortLabel: 'ZKN',
      label: 'Aantal zieken',
      icon: '&#129658;',
      preview: 'Actuele ziekmeldingen',
      description: 'Totaal aantal ziekgemelde medewerkers op dit moment.',
      format: (value) => `${value}`
    },
    {
      key: 'absenceRate',
      shortLabel: 'VERZ%',
      label: 'Verzuimpercentage',
      icon: '&#127973;',
      preview: 'Ziekteverzuim in procent',
      description: 'Percentage ziekteverzuim binnen het personeelsbestand.',
      format: (value) => `${formatDecimal(value)}%`
    },
    {
      key: 'locationScore',
      shortLabel: 'LB',
      label: 'Locatie 0-10',
      icon: '&#128205;',
      preview: 'Kwaliteit van locatie en omgeving',
      description:
        'Score voor algemene locatiekwaliteit zoals bereikbaarheid, omgeving en voorzieningen.',
      format: (value) => scoreBadge(value)
    },
    {
      key: 'managerScore',
      shortLabel: 'MB',
      label: 'Manager 0-10',
      icon: '&#128104;&#8205;&#128188;',
      preview: 'Kwaliteit van operationele aansturing',
      description: 'Beoordelingsscore van managementkwaliteit en operationele aansturing.',
      format: (value) => scoreBadge(value)
    },
    {
      key: 'signal',
      shortLabel: 'S',
      label: 'Signaal',
      icon: '&#128681;',
      preview: 'Samengestelde status per locatie',
      description:
        'Algemene statusindicator van de locatie op basis van prestaties en risico\'s.',
      format: (_, hotel) => {
        const signal = getSignal(hotel);
        return `<span class="signal-pill ${signal.key}">${signal.label}</span>`;
      }
    }
  ];

  const formatCurrency = (value) =>
    new Intl.NumberFormat('nl-NL', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0
    }).format(value);

  const formatDecimal = (value) =>
    new Intl.NumberFormat('nl-NL', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(value);

  const formatInteger = (value) =>
    new Intl.NumberFormat('nl-NL', {
      maximumFractionDigits: 0
    }).format(value);

  const formatDateLabel = (value) =>
    new Intl.DateTimeFormat('nl-NL', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(value);

  const scoreBadge = (value, tone = '') => `<span class="score-badge${tone ? ' ' + tone : ''}">${formatDecimal(value)}</span>`;

  const getFilteredHotels = () => {
    const selectedRegion = dashboardFilter ? dashboardFilter.value : 'all';
    if (selectedRegion === 'all') {
      return hotels;
    }

    return hotels.filter((hotel) => hotel.region === selectedRegion);
  };

  const average = (items, key) => items.reduce((sum, item) => sum + item[key], 0) / items.length;
  const sum = (items, key) => items.reduce((total, item) => total + item[key], 0);

  const getKpiByKey = (key) => kpiConfig.find((kpi) => kpi.key === key);

  const createKpiModal = () => {
    const overlay = document.createElement('div');
    overlay.className = 'kpi-modal-overlay';
    overlay.innerHTML = `
      <aside class="kpi-modal-panel" role="dialog" aria-modal="true" aria-labelledby="kpi-modal-title">
        <button class="kpi-modal-close" type="button" aria-label="Sluit KPI-uitleg" data-kpi-modal-close>&times;</button>
        <div class="kpi-modal-content">
          <span class="kpi-modal-icon" data-kpi-modal-icon></span>
          <p class="eyebrow">KPI-uitleg</p>
          <h3 id="kpi-modal-title" data-kpi-modal-title></h3>
          <p data-kpi-modal-description></p>
        </div>
      </aside>
    `;

    document.body.append(overlay);

    const modalPanel = overlay.querySelector('.kpi-modal-panel');
    const modalTitle = overlay.querySelector('[data-kpi-modal-title]');
    const modalIcon = overlay.querySelector('[data-kpi-modal-icon]');
    const modalDescription = overlay.querySelector('[data-kpi-modal-description]');
    const closeButton = overlay.querySelector('[data-kpi-modal-close]');

    const closeModal = () => {
      overlay.classList.remove('open');
      document.body.classList.remove('modal-open');
    };

    const openModal = (kpi) => {
      if (!kpi || !modalTitle || !modalIcon || !modalDescription) {
        return;
      }

      modalTitle.textContent = kpi.label;
      modalIcon.innerHTML = kpi.icon;
      modalDescription.textContent = kpi.description;

      overlay.classList.add('open');
      document.body.classList.add('modal-open');
      if (closeButton) {
        closeButton.focus();
      }
    };

    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) {
        closeModal();
      }
    });

    if (closeButton) {
      closeButton.addEventListener('click', closeModal);
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && overlay.classList.contains('open')) {
        closeModal();
      }
    });

    if (modalPanel) {
      modalPanel.addEventListener('click', (event) => event.stopPropagation());
    }

    return { openModal };
  };

  const kpiModal = createKpiModal();

  const getSignal = (hotel) => {
    let score = 0;

    score += hotel.occupancyRate >= 82 ? 2 : hotel.occupancyRate >= 75 ? 1 : 0;
    score += hotel.ebitda >= 55000 ? 2 : hotel.ebitda >= 42000 ? 1 : 0;
    score += hotel.incidentRatio <= 1.1 ? 2 : hotel.incidentRatio <= 1.7 ? 1 : 0;
    score += hotel.absenceRate <= 4.2 ? 2 : hotel.absenceRate <= 5.4 ? 1 : 0;
    score += hotel.guestSatisfaction >= 8.6 ? 2 : hotel.guestSatisfaction >= 8.0 ? 1 : 0;
    score += hotel.managerScore >= 8 ? 2 : hotel.managerScore >= 7 ? 1 : 0;

    if (score >= 10) {
      return { key: 'green', label: 'Groen' };
    }

    if (score >= 7) {
      return { key: 'amber', label: 'Oranje' };
    }

    return { key: 'red', label: 'Rood' };
  };

  const getSignalBadge = (items) => {
    const summary = { green: 0, amber: 0, red: 0 };
    items.forEach((item) => {
      summary[getSignal(item).key] += 1;
    });

    const dominant = Object.entries(summary).sort((a, b) => b[1] - a[1])[0]?.[0] || 'amber';
    const labels = { green: 'Groen', amber: 'Oranje', red: 'Rood' };
    return `<span class="signal-pill ${dominant}">${labels[dominant]}</span>`;
  };

  const getKpiTone = (kpiKey, value) => {
    if (kpiKey === 'incidentRatio') {
      return value <= 1.1 ? 'good' : value <= 1.8 ? 'warn' : 'bad';
    }

    if (kpiKey === 'staffTurnover' || kpiKey === 'absenceRate') {
      return value <= 4.5 ? 'good' : value <= 8.0 ? 'warn' : 'bad';
    }

    if (kpiKey === 'occupancyRate') {
      return value >= 82 ? 'good' : value >= 74 ? 'warn' : 'bad';
    }

    if (kpiKey === 'guestSatisfaction' || kpiKey === 'managerScore' || kpiKey === 'locationScore') {
      return value >= 8.4 ? 'good' : value > 7.5 ? 'warn' : 'bad';
    }

    return '';
  };

  const buildHeaderMarkup = (firstLabel = 'Hotel') => {
    return `
      <th scope="col">${firstLabel}</th>
      ${kpiConfig
        .map(
          (kpi) => `
            <th scope="col">
              <button
                class="kpi-header"
                type="button"
                data-kpi-key="${kpi.key}"
                data-preview="${kpi.preview}"
                title="${kpi.preview}"
                aria-label="Toon uitleg voor ${kpi.label}"
              >
                <span>${kpi.shortLabel || kpi.label}</span>
                <span class="kpi-info-dot" aria-hidden="true">i</span>
              </button>
            </th>
          `
        )
        .join('')}
    `;
  };

  const renderTableHead = () => {
    if (!dashboardTableHead) {
      return;
    }

    dashboardTableHead.innerHTML = buildHeaderMarkup('Hotel');
  };

  const renderDetailTableHead = (firstLabel) => {
    if (detailTableHead) {
      detailTableHead.innerHTML = buildHeaderMarkup(firstLabel);
    }
  };

  const renderAggregateTableHead = (firstLabel) => {
    if (aggregateTableHead) {
      aggregateTableHead.innerHTML = buildHeaderMarkup(firstLabel);
    }
  };

  const setActiveNavRoute = (route) => {
    if (!navRouteLinks.length) {
      return;
    }

    navRouteLinks.forEach((link) => {
      if (link.dataset.navRoute === route) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const bindHeaderInteractions = () => {
    if (!kpiModal) {
      return;
    }

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-kpi-key]');
      if (!trigger) {
        return;
      }

      const kpi = getKpiByKey(trigger.dataset.kpiKey);
      kpiModal.openModal(kpi);
    });
  };

  const renderOccupancyChart = (items) => {
    if (!occupancyChart) {
      return;
    }

    occupancyChart.innerHTML = items
      .map((hotel) => {
        const width = Math.max(8, Math.min(hotel.occupancyRate, 100));

        return `
          <div class="bar-row">
            <span>${hotel.name.replace('GBBC ', '')}</span>
            <div class="bar-track" aria-hidden="true">
              <div class="bar-fill" style="width:${width}%;"></div>
            </div>
            <span class="bar-value">${hotel.occupancyRate}%</span>
          </div>
        `;
      })
      .join('');
  };

  const renderFinanceTrend = (items) => {
    if (!financeTrend) {
      return;
    }

    const factors = [0.9, 0.93, 0.95, 0.97, 1];
    const trendValues = factors.map((factor) => items.reduce((total, hotel) => total + hotel.ebitda * factor, 0));

    const width = 360;
    const height = 170;
    const paddingX = 28;
    const paddingY = 24;
    const innerWidth = width - paddingX * 2;
    const innerHeight = height - paddingY * 2;
    const minValue = Math.min(...trendValues) * 0.96;
    const maxValue = Math.max(...trendValues) * 1.04;
    const valueRange = maxValue - minValue || 1;

    const points = trendValues.map((value, index) => {
      const x = paddingX + (index / (trendValues.length - 1)) * innerWidth;
      const y = paddingY + (1 - (value - minValue) / valueRange) * innerHeight;
      return { x, y, value, month: months[index] };
    });

    const path = points.map((point) => `${point.x.toFixed(2)},${point.y.toFixed(2)}`).join(' ');

    financeTrend.innerHTML = `
      <svg class="line-chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Resultaattrend laatste 5 maanden">
        <line class="line-chart-grid" x1="${paddingX}" y1="${height - paddingY}" x2="${width - paddingX}" y2="${height - paddingY}"></line>
        <line class="line-chart-grid" x1="${paddingX}" y1="${paddingY}" x2="${paddingX}" y2="${height - paddingY}"></line>
        <polyline class="line-chart-path" points="${path}"></polyline>
        ${points
          .map(
            (point) => `
              <circle class="line-chart-point" cx="${point.x.toFixed(2)}" cy="${point.y.toFixed(2)}" r="4"></circle>
              <text class="line-chart-label" x="${point.x.toFixed(2)}" y="${height - 6}" text-anchor="middle">${point.month}</text>
            `
          )
          .join('')}
      </svg>
    `;
  };

  const renderSignalSummary = (items) => {
    if (!signalSummary) {
      return;
    }

    const summary = { green: 0, amber: 0, red: 0 };

    items.forEach((hotel) => {
      const signal = getSignal(hotel);
      summary[signal.key] += 1;
    });

    signalSummary.innerHTML = `
      <div class="signal-item">
        <strong>Groen (stabiel)</strong>
        <span class="signal-count">${summary.green}</span>
      </div>
      <div class="signal-item">
        <strong>Oranje (aandacht)</strong>
        <span class="signal-count">${summary.amber}</span>
      </div>
      <div class="signal-item">
        <strong>Rood (ingrijpen)</strong>
        <span class="signal-count">${summary.red}</span>
      </div>
    `;
  };

  const renderMetrics = (items) => {
    const avgOccupancy = average(items, 'occupancyRate');
    const avgAdr = average(items, 'adr');
    const totalEbitda = sum(items, 'ebitda');
    const avgMood = average(items, 'managerScore');

    dashboardMetrics.innerHTML = `
      <article class="kpi-card reveal visible">
        <span>Gem. bezettingsgraad</span>
        <strong>${Math.round(avgOccupancy)}%</strong>
        <p>${items.length} hotels in selectie</p>
      </article>
      <article class="kpi-card reveal visible">
        <span>Gem. ADR</span>
        <strong>${formatCurrency(avgAdr)}</strong>
        <p>Gemiddelde opbrengst per kamer</p>
      </article>
      <article class="kpi-card reveal visible">
        <span>EBITDA selectie</span>
        <strong>${formatCurrency(totalEbitda)}</strong>
        <p>Operationele winstgevendheid</p>
      </article>
      <article class="kpi-card reveal visible">
        <span>Manager sentiment</span>
        <strong>${formatDecimal(avgMood)}/10</strong>
        <p>Handmatige input per hotelmanager</p>
      </article>
    `;
  };

  const renderKpiCell = (hotel, kpi) => {
    if (kpi.key === 'signal') {
      return kpi.format(undefined, hotel);
    }

    const value = hotel[kpi.key];
    const tone = getKpiTone(kpi.key, value);
    const toneClass = tone ? `kpi-value-tone ${tone}` : '';

    return `<span class="${toneClass}">${kpi.format(value, hotel)}</span>`;
  };

  const renderTable = (items) => {
    dashboardTableBody.innerHTML = items
      .map((hotel) => {
        return `
          <tr>
            <td>
              <a class="hotel-link" href="#/hotel/${hotel.slug}">${hotel.name}</a><br />
              ${hotel.region}
            </td>
            ${kpiConfig.map((kpi) => `<td>${renderKpiCell(hotel, kpi)}</td>`).join('')}
          </tr>
        `;
      })
      .join('');
  };

  const createSeededRandom = (seed) => {
    let state = seed >>> 0;
    return () => {
      state = (1664525 * state + 1013904223) >>> 0;
      return state / 4294967296;
    };
  };

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  const hashToSeed = (value) => {
    let hash = 2166136261;
    for (let i = 0; i < value.length; i += 1) {
      hash ^= value.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  };

  const buildDailyDataset = (hotel, year, monthIndex) => {
    const dayCount = new Date(year, monthIndex + 1, 0).getDate();
    const random = createSeededRandom(hashToSeed(`${hotel.slug}-${year}-${monthIndex}`));
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const rows = [];

    for (let day = 1; day <= dayCount; day += 1) {
      const swing = () => random() - 0.5;

      const occupancyRate = clamp(Math.round(hotel.occupancyRate + swing() * 16), 72, 91);
      const adr = clamp(Math.round(hotel.adr + swing() * 22), 175, 230);
      const ebitda = clamp(Math.round(hotel.ebitda + swing() * 24000), 32000, 70000);
      const averageStay = clamp(hotel.averageStay + swing() * 0.8, 1.7, 3.6);
      const incidentRatio = clamp(hotel.incidentRatio + swing() * 0.8, 0.4, 2.8);
      const guestSatisfaction = clamp(hotel.guestSatisfaction + swing() * 0.9, 7.5, 9.4);
      const fteCount = clamp(hotel.fteCount + swing() * 1.8, 18, 36);
      const staffTurnover = clamp(hotel.staffTurnover + swing() * 2.5, 6, 14.8);
      const sickEmployees = clamp(Math.round(hotel.sickEmployees + swing() * 2.4), 1, 8);
      const absenceRate = clamp(hotel.absenceRate + swing() * 1.8, 2.8, 6.5);
      const locationScore = clamp(hotel.locationScore + swing() * 0.5, 7.2, 9.4);
      const managerScore = clamp(hotel.managerScore + swing() * 0.6, 6.8, 9.2);

      rows.push({
        date: new Date(year, monthIndex, day),
        occupancyRate,
        adr,
        ebitda,
        averageStay,
        incidentRatio,
        guestSatisfaction,
        fteCount,
        staffTurnover,
        sickEmployees,
        absenceRate,
        locationScore,
        managerScore
      });
    }

    return rows.filter((r) => r.date < today);
  };

  const buildMonthlyDataset = (hotel, year) => {
    return monthLabels.map((label, monthIndex) => {
      const rows = buildDailyDataset(hotel, year, monthIndex);

      if (!rows.length) {
        return {
          monthIndex,
          monthLabel: label,
          hasData: false
        };
      }

      return {
        monthIndex,
        monthLabel: label,
        hasData: true,
        occupancyRate: average(rows, 'occupancyRate'),
        adr: average(rows, 'adr'),
        ebitda: average(rows, 'ebitda'),
        averageStay: average(rows, 'averageStay'),
        incidentRatio: average(rows, 'incidentRatio'),
        guestSatisfaction: average(rows, 'guestSatisfaction'),
        fteCount: average(rows, 'fteCount'),
        staffTurnover: average(rows, 'staffTurnover'),
        sickEmployees: Math.round(average(rows, 'sickEmployees')),
        absenceRate: average(rows, 'absenceRate'),
        locationScore: average(rows, 'locationScore'),
        managerScore: average(rows, 'managerScore')
      };
    });
  };

  const buildYearAggregate = (monthRows) => {
    const rowsWithData = monthRows.filter((row) => row.hasData);

    if (!rowsWithData.length) {
      return null;
    }

    return {
      occupancyRate: average(rowsWithData, 'occupancyRate'),
      adr: average(rowsWithData, 'adr'),
      ebitda: average(rowsWithData, 'ebitda'),
      averageStay: average(rowsWithData, 'averageStay'),
      incidentRatio: average(rowsWithData, 'incidentRatio'),
      guestSatisfaction: average(rowsWithData, 'guestSatisfaction'),
      fteCount: average(rowsWithData, 'fteCount'),
      staffTurnover: average(rowsWithData, 'staffTurnover'),
      sickEmployees: Math.round(average(rowsWithData, 'sickEmployees')),
      absenceRate: average(rowsWithData, 'absenceRate'),
      locationScore: average(rowsWithData, 'locationScore'),
      managerScore: average(rowsWithData, 'managerScore')
    };
  };

  const getDominantSignalFromRows = (rows) => {
    const summary = { green: 0, amber: 0, red: 0 };

    rows.forEach((row) => {
      if (!row.hasData) {
        return;
      }
      const signal = getSignal(row);
      summary[signal.key] += 1;
    });

    const dominant = Object.entries(summary).sort((a, b) => b[1] - a[1])[0]?.[0];
    if (!dominant || summary[dominant] === 0) {
      return '<span class="empty-cell">—</span>';
    }

    const labels = { green: 'Groen', amber: 'Oranje', red: 'Rood' };
    return `<span class="signal-pill ${dominant}">${labels[dominant]}</span>`;
  };

  const renderDetailMetrics = (rows) => {
    if (!detailMetrics) {
      return;
    }

    const hasRows = Array.isArray(rows) && rows.length > 0;

    detailMetrics.innerHTML = kpiConfig
      .map((kpi) => {
        let valueMarkup = '<span class="empty-cell">—</span>';

        if (hasRows) {
          valueMarkup =
            kpi.key === 'signal'
              ? getSignalBadge(rows)
              : renderKpiCell(
                  {
                    ...rows[0],
                    [kpi.key]:
                      kpi.key === 'sickEmployees'
                        ? Math.round(average(rows, kpi.key))
                        : average(rows, kpi.key)
                  },
                  kpi
                );
        }

        return `
          <article class="detail-month-item">
            <span class="detail-month-key">${kpi.shortLabel}</span>
            <strong class="detail-month-value">${valueMarkup}</strong>
            <p class="detail-month-label">${kpi.label}</p>
          </article>
        `;
      })
      .join('');
  };

  const renderYearMetrics = (aggregate, monthRows) => {
    if (!detailMetrics) {
      return;
    }

    detailMetrics.innerHTML = kpiConfig
      .map((kpi) => {
        let valueMarkup = '<span class="empty-cell">—</span>';

        if (aggregate) {
          valueMarkup =
            kpi.key === 'signal'
              ? getDominantSignalFromRows(monthRows)
              : renderKpiCell(
                  {
                    ...aggregate,
                    [kpi.key]: aggregate[kpi.key]
                  },
                  kpi
                );
        }

        return `
          <article class="detail-month-item">
            <span class="detail-month-key">${kpi.shortLabel}</span>
            <strong class="detail-month-value">${valueMarkup}</strong>
            <p class="detail-month-label">${kpi.label}</p>
          </article>
        `;
      })
      .join('');
  };

  const renderDetailTable = (rows) => {
    if (!detailTableBody) {
      return;
    }

    detailTableBody.innerHTML = rows
      .map((row) => {
        return `
          <tr class="detail-row">
            <td>${formatDateLabel(row.date)}</td>
            ${kpiConfig.map((kpi) => `<td>${renderKpiCell(row, kpi)}</td>`).join('')}
          </tr>
        `;
      })
      .join('');
  };

  const renderYearTable = (rows) => {
    if (!detailTableBody) {
      return;
    }

    detailTableBody.innerHTML = rows
      .map((row) => {
        if (!row.hasData) {
          return `
            <tr class="detail-row detail-year-row detail-year-row-empty">
              <td>${row.monthLabel}</td>
              ${kpiConfig.map(() => '<td><span class="empty-cell">—</span></td>').join('')}
            </tr>
          `;
        }

        return `
          <tr class="detail-row detail-year-row" data-month-row="${row.monthIndex}">
            <td>${row.monthLabel}</td>
            ${kpiConfig.map((kpi) => `<td>${renderKpiCell(row, kpi)}</td>`).join('')}
          </tr>
        `;
      })
      .join('');
  };

  const renderMetricsInto = (container, rows) => {
    if (!container) {
      return;
    }

    const hasRows = Array.isArray(rows) && rows.length > 0;

    container.innerHTML = kpiConfig
      .map((kpi) => {
        let valueMarkup = '<span class="empty-cell">—</span>';

        if (hasRows) {
          valueMarkup =
            kpi.key === 'signal'
              ? getSignalBadge(rows)
              : renderKpiCell(
                  {
                    ...rows[0],
                    [kpi.key]:
                      kpi.key === 'sickEmployees'
                        ? Math.round(average(rows, kpi.key))
                        : average(rows, kpi.key)
                  },
                  kpi
                );
        }

        return `
          <article class="detail-month-item">
            <span class="detail-month-key">${kpi.shortLabel}</span>
            <strong class="detail-month-value">${valueMarkup}</strong>
            <p class="detail-month-label">${kpi.label}</p>
          </article>
        `;
      })
      .join('');
  };

  const renderYearMetricsInto = (container, aggregate, rowsForSignal) => {
    if (!container) {
      return;
    }

    container.innerHTML = kpiConfig
      .map((kpi) => {
        let valueMarkup = '<span class="empty-cell">—</span>';

        if (aggregate) {
          valueMarkup =
            kpi.key === 'signal'
              ? getDominantSignalFromRows(rowsForSignal)
              : renderKpiCell(
                  {
                    ...aggregate,
                    [kpi.key]: aggregate[kpi.key]
                  },
                  kpi
                );
        }

        return `
          <article class="detail-month-item">
            <span class="detail-month-key">${kpi.shortLabel}</span>
            <strong class="detail-month-value">${valueMarkup}</strong>
            <p class="detail-month-label">${kpi.label}</p>
          </article>
        `;
      })
      .join('');
  };

  const renderAggregateDailyTable = (rows) => {
    if (!aggregateTableBody) {
      return;
    }

    aggregateTableBody.innerHTML = rows
      .map(
        (row) => `
          <tr class="detail-row">
            <td>${formatDateLabel(row.date)}</td>
            ${kpiConfig.map((kpi) => `<td>${renderKpiCell(row, kpi)}</td>`).join('')}
          </tr>
        `
      )
      .join('');
  };

  const renderAggregateMonthTable = (rows) => {
    if (!aggregateTableBody) {
      return;
    }

    aggregateTableBody.innerHTML = rows
      .map((row) => {
        if (!row.hasData) {
          return `
            <tr class="detail-row detail-year-row detail-year-row-empty">
              <td>${row.monthLabel}</td>
              ${kpiConfig.map(() => '<td><span class="empty-cell">—</span></td>').join('')}
            </tr>
          `;
        }

        return `
          <tr class="detail-row detail-year-row">
            <td>${row.monthLabel}</td>
            ${kpiConfig.map((kpi) => `<td>${renderKpiCell(row, kpi)}</td>`).join('')}
          </tr>
        `;
      })
      .join('');
  };

  const renderAggregateYearTable = (hotel) => {
    if (!aggregateTableBody) {
      return;
    }

    const yearRows = availableYears.map((year) => {
      const monthRows = buildMonthlyDataset(hotel, year);
      const aggregate = buildYearAggregate(monthRows);
      return { year, monthRows, aggregate };
    });

    aggregateTableBody.innerHTML = yearRows
      .map(({ year, monthRows, aggregate }) => {
        if (!aggregate) {
          return `
            <tr class="detail-row detail-year-row detail-year-row-empty">
              <td>${year}</td>
              ${kpiConfig.map(() => '<td><span class="empty-cell">—</span></td>').join('')}
            </tr>
          `;
        }

        return `
          <tr class="detail-row detail-year-row">
            <td>${year}</td>
            ${kpiConfig.map((kpi) => {
              if (kpi.key === 'signal') {
                return `<td>${getDominantSignalFromRows(monthRows)}</td>`;
              }
              return `<td>${renderKpiCell(aggregate, kpi)}</td>`;
            }).join('')}
          </tr>
        `;
      })
      .join('');
  };

  const populateAggregateFilters = () => {
    if (!aggregateHotelSelect || !aggregateMonthSelect || !aggregateYearSelect) {
      return;
    }

    aggregateHotelSelect.innerHTML = hotels
      .map((hotel) => `<option value="${hotel.slug}">${hotel.name}</option>`)
      .join('');

    aggregateMonthSelect.innerHTML = monthLabels
      .map((label, index) => `<option value="${index}">${label}</option>`)
      .join('');

    aggregateYearSelect.innerHTML = availableYears
      .map((year) => `<option value="${year}">${year}</option>`)
      .join('');

    aggregateHotelSelect.value = aggregateState.hotelSlug;
    aggregateMonthSelect.value = String(aggregateState.month);
    aggregateYearSelect.value = String(aggregateState.year);
  };

  const renderAggregateView = (mode) => {
    aggregateState.mode = mode;

    const hotel = hotels.find((item) => item.slug === aggregateState.hotelSlug) || hotels[0];
    if (!hotel) {
      return;
    }

    aggregateState.hotelSlug = hotel.slug;

    if (aggregateHotelSelect) {
      aggregateHotelSelect.value = aggregateState.hotelSlug;
    }
    if (aggregateMonthSelect) {
      aggregateMonthSelect.value = String(aggregateState.month);
    }
    if (aggregateYearSelect) {
      aggregateYearSelect.value = String(aggregateState.year);
    }

    if (aggregateMonthField) {
      aggregateMonthField.hidden = mode !== 'dag';
    }
    if (aggregateYearField) {
      aggregateYearField.hidden = mode === 'jaar';
    }

    if (mode === 'dag') {
      if (aggregateRouteStrip) aggregateRouteStrip.textContent = 'Overzicht: Dag';
      if (aggregateEyebrow) aggregateEyebrow.textContent = 'Dag';
      if (aggregateTitle) aggregateTitle.textContent = 'Daggemiddelde per locatie';
      if (aggregateSubtitle) aggregateSubtitle.textContent = `${hotel.name} - ${hotel.region}`;
      if (aggregateSummaryLabel) aggregateSummaryLabel.textContent = 'Gemiddelde dag';
      if (aggregateSummaryTitle) aggregateSummaryTitle.textContent = `${monthLabels[aggregateState.month]} ${aggregateState.year}`;

      const rows = buildDailyDataset(hotel, aggregateState.year, aggregateState.month);
      renderAggregateTableHead('Datum');
      renderMetricsInto(aggregateMetrics, rows);
      renderAggregateDailyTable(rows);
      return;
    }

    if (mode === 'maand') {
      if (aggregateRouteStrip) aggregateRouteStrip.textContent = 'Overzicht: Maand';
      if (aggregateEyebrow) aggregateEyebrow.textContent = 'Maand';
      if (aggregateTitle) aggregateTitle.textContent = 'Maandgemiddelde per locatie';
      if (aggregateSubtitle) aggregateSubtitle.textContent = `${hotel.name} - ${hotel.region}`;
      if (aggregateSummaryLabel) aggregateSummaryLabel.textContent = 'Gemiddelde maand';
      if (aggregateSummaryTitle) aggregateSummaryTitle.textContent = String(aggregateState.year);

      const monthRows = buildMonthlyDataset(hotel, aggregateState.year);
      const yearAggregate = buildYearAggregate(monthRows);
      renderAggregateTableHead('Maand');
      renderYearMetricsInto(aggregateMetrics, yearAggregate, monthRows);
      renderAggregateMonthTable(monthRows);
      return;
    }

    if (aggregateRouteStrip) aggregateRouteStrip.textContent = 'Overzicht: Jaar';
    if (aggregateEyebrow) aggregateEyebrow.textContent = 'Jaar';
    if (aggregateTitle) aggregateTitle.textContent = 'Gemiddelde per locatie';
    if (aggregateSubtitle) aggregateSubtitle.textContent = `${hotel.name} - ${hotel.region}`;
    if (aggregateSummaryLabel) aggregateSummaryLabel.textContent = 'Gemiddelde jaar';
    if (aggregateSummaryTitle) aggregateSummaryTitle.textContent = `${availableYears[0]}-${availableYears[availableYears.length - 1]}`;

    const yearRows = availableYears
      .map((year) => {
        const monthRows = buildMonthlyDataset(hotel, year);
        const aggregate = buildYearAggregate(monthRows);
        if (!aggregate) {
          return null;
        }

        return {
          ...aggregate,
          hasData: true,
          signalMarkup: getDominantSignalFromRows(monthRows)
        };
      })
      .filter(Boolean);

    const yearsAggregate = buildYearAggregate(yearRows);
    renderAggregateTableHead('Jaar');
    renderYearMetricsInto(aggregateMetrics, yearsAggregate, yearRows);
    renderAggregateYearTable(hotel);
  };

  const renderYearsTable = (hotel) => {
    if (!detailTableBody) {
      return;
    }

    const rows = availableYears.map((year) => {
      const monthRows = buildMonthlyDataset(hotel, year);
      const aggregate = buildYearAggregate(monthRows);
      return { year, aggregate, monthRows };
    });

    detailTableBody.innerHTML = rows
      .map(({ year, aggregate, monthRows }) => {
        if (!aggregate) {
          return `
            <tr class="detail-row detail-year-row detail-year-row-empty">
              <td>${year}</td>
              ${kpiConfig.map(() => '<td><span class="empty-cell">—</span></td>').join('')}
            </tr>
          `;
        }

        const yearData = {
          ...aggregate,
          hasData: true,
          signal: getDominantSignalFromRows(monthRows)
        };

        return `
          <tr class="detail-row detail-year-row" data-year-row="${year}">
            <td>${year}</td>
            ${kpiConfig.map((kpi) => `<td>${renderKpiCell(yearData, kpi)}</td>`).join('')}
          </tr>
        `;
      })
      .join('');
  };

  const detailState = {
    year: now.getFullYear(),
    month: now.getMonth(),
    viewMode: 'month'
  };

  const updateDetailViewMode = () => {
    const isYear = detailState.viewMode === 'year';
    const isYears = detailState.viewMode === 'years';

    if (detailSummaryCard) {
      detailSummaryCard.classList.toggle('is-clickable', !isYears);
    }

    if (detailBackToMonth) {
      detailBackToMonth.hidden = !isYear && !isYears;
    }

    if (detailMonthSelect) {
      const field = detailMonthSelect.closest('.detail-filter-field');
      if (field) {
        field.hidden = isYear || isYears;
      }
    }
  };

  const populateDetailFilters = () => {
    if (!detailMonthSelect || !detailYearSelect) {
      return;
    }

    detailMonthSelect.innerHTML = monthLabels
      .map((label, index) => `<option value="${index}">${label}</option>`)
      .join('');

    detailYearSelect.innerHTML = availableYears
      .map((year) => `<option value="${year}">${year}</option>`)
      .join('');

    detailMonthSelect.value = String(detailState.month);
    detailYearSelect.value = String(detailState.year);
  };

  const updateViewMode = (mode) => {
    const isDetail = mode === 'detail';
    const isAggregate = mode === 'aggregate';
    const isDashboard = mode === 'dashboard';

    if (pageHero) {
      pageHero.hidden = !isDashboard;
    }

    dashboardRoot.hidden = !isDashboard;

    if (aggregateRoot) {
      aggregateRoot.hidden = !isAggregate;
    }

    if (detailShell) {
      detailShell.hidden = !isDetail;
    }
  };

  const renderHotelDetail = (hotel) => {
    if (!hotel || !detailShell) {
      return;
    }

    if (detailTitle) {
      detailTitle.textContent = hotel.name;
    }

    if (detailLocation) {
      detailLocation.textContent = hotel.region;
    }

    if (detailMonthSelect) {
      detailMonthSelect.value = String(detailState.month);
    }

    if (detailYearSelect) {
      detailYearSelect.value = String(detailState.year);
    }

    updateDetailViewMode();

    if (detailState.viewMode === 'years') {
      if (detailSummaryLabel) {
        detailSummaryLabel.textContent = 'Gemiddelde jaren';
      }

      if (detailMonthTitle) {
        detailMonthTitle.textContent = `${availableYears[0]}-${availableYears[availableYears.length - 1]}`;
      }

      const yearRows = availableYears
        .map((year) => {
          const monthRows = buildMonthlyDataset(hotel, year);
          const aggregate = buildYearAggregate(monthRows);

          if (!aggregate) {
            return null;
          }

          return {
            ...aggregate,
            hasData: true
          };
        })
        .filter(Boolean);

      const yearsAggregate = buildYearAggregate(yearRows);

      renderDetailTableHead('Jaar');
      renderYearMetrics(yearsAggregate, yearRows);
      renderYearsTable(hotel);
      return;
    }

    if (detailState.viewMode === 'year') {
      if (detailSummaryLabel) {
        detailSummaryLabel.textContent = 'Gemiddelde jaar';
      }

      if (detailMonthTitle) {
        detailMonthTitle.textContent = String(detailState.year);
      }

      const monthRows = buildMonthlyDataset(hotel, detailState.year);
      const yearAggregate = buildYearAggregate(monthRows);

      renderDetailTableHead('Maand');
      renderYearMetrics(yearAggregate, monthRows);
      renderYearTable(monthRows);
      return;
    }

    if (detailSummaryLabel) {
      detailSummaryLabel.textContent = 'Gemiddelde maand';
    }

    if (detailMonthTitle) {
      detailMonthTitle.textContent = monthLabels[detailState.month];
    }

    const rows = buildDailyDataset(hotel, detailState.year, detailState.month);
    renderDetailTableHead('Datum');
    renderDetailMetrics(rows);
    renderDetailTable(rows);
  };

  const parseRoute = () => {
    const hashRoute = window.location.hash.replace(/^#/, '');

    if (!hashRoute || hashRoute === '/' || hashRoute === '/dashboard') {
      return { type: 'dashboard' };
    }

    if (hashRoute === '/dag') {
      return { type: 'dag' };
    }

    if (hashRoute === '/maand') {
      return { type: 'maand' };
    }

    if (hashRoute === '/jaar') {
      return { type: 'jaar' };
    }

    const match = hashRoute.match(/^\/hotel\/([a-z0-9-]+)(\/(year|years))?$/);
    if (match) {
      const viewMode = match[3] === 'years' ? 'years' : match[3] === 'year' ? 'year' : 'month';
      return { type: 'hotel', slug: match[1], viewMode };
    }

    return { type: 'dashboard' };
  };

  const renderRoute = () => {
    const route = parseRoute();

    if (route.type === 'dag' || route.type === 'maand' || route.type === 'jaar') {
      updateViewMode('aggregate');
      setActiveNavRoute(route.type);
      renderAggregateView(route.type);
      window.scrollTo(0, 0);
      return;
    }

    if (route.type === 'hotel') {
      const hotel = hotels.find((item) => item.slug === route.slug);
      if (hotel) {
        detailState.viewMode = route.viewMode || 'month';
        updateViewMode('detail');
        setActiveNavRoute('dashboard');
        renderHotelDetail(hotel);
        window.scrollTo(0, 0);
        return;
      }
    }

    updateViewMode('dashboard');
    setActiveNavRoute('dashboard');
    renderDashboard();
    window.scrollTo(0, 0);
  };

  const renderTimestamp = () => {
    if (!dashboardTimestamp) {
      return;
    }

    dashboardTimestamp.textContent = new Intl.DateTimeFormat('nl-NL', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(new Date());
  };

  const renderDashboard = () => {
    const filteredHotels = getFilteredHotels();
    renderMetrics(filteredHotels);
    renderOccupancyChart(filteredHotels);
    renderFinanceTrend(filteredHotels);
    renderSignalSummary(filteredHotels);
    renderTable(filteredHotels);
    renderTimestamp();
  };

  if (dashboardFilter) {
    dashboardFilter.addEventListener('change', renderDashboard);
  }

  if (aggregateHotelSelect) {
    aggregateHotelSelect.addEventListener('change', () => {
      aggregateState.hotelSlug = aggregateHotelSelect.value;
      const route = parseRoute();
      if (route.type === 'dag' || route.type === 'maand' || route.type === 'jaar') {
        renderAggregateView(route.type);
      }
    });
  }

  if (aggregateMonthSelect) {
    aggregateMonthSelect.addEventListener('change', () => {
      aggregateState.month = Number(aggregateMonthSelect.value);
      const route = parseRoute();
      if (route.type === 'dag') {
        renderAggregateView('dag');
      }
    });
  }

  if (aggregateYearSelect) {
    aggregateYearSelect.addEventListener('change', () => {
      aggregateState.year = Number(aggregateYearSelect.value);
      const route = parseRoute();
      if (route.type === 'dag' || route.type === 'maand') {
        renderAggregateView(route.type);
      }
    });
  }

  if (detailMonthSelect) {
    detailMonthSelect.addEventListener('change', () => {
      detailState.month = Number(detailMonthSelect.value);
      const route = parseRoute();
      const hotel = hotels.find((item) => item.slug === route.slug);
      if (hotel) {
        detailState.viewMode = 'month';
        renderHotelDetail(hotel);
      }
    });
  }

  if (detailYearSelect) {
    detailYearSelect.addEventListener('change', () => {
      detailState.year = Number(detailYearSelect.value);
      const route = parseRoute();
      const hotel = hotels.find((item) => item.slug === route.slug);
      if (hotel) {
        if (detailState.viewMode === 'years') {
          detailState.viewMode = 'year';
          window.location.hash = `/hotel/${hotel.slug}/year`;
          return;
        }

        renderHotelDetail(hotel);
      }
    });
  }

  if (detailSummaryCard) {
    detailSummaryCard.addEventListener('click', () => {
      const route = parseRoute();
      if (route.type !== 'hotel') {
        return;
      }

      if (detailState.viewMode === 'month') {
        window.location.hash = `/hotel/${route.slug}/year`;
        return;
      }

      if (detailState.viewMode === 'year') {
        window.location.hash = `/hotel/${route.slug}/years`;
      }
    });
  }

  if (detailBackToMonth) {
    detailBackToMonth.addEventListener('click', () => {
      const route = parseRoute();
      if (route.type !== 'hotel') {
        return;
      }

      if (detailState.viewMode === 'years') {
        window.location.hash = `/hotel/${route.slug}/year`;
        return;
      }

      window.location.hash = `/hotel/${route.slug}`;
    });
  }

  if (detailTableBody) {
    detailTableBody.addEventListener('click', (event) => {
      const row = event.target.closest('[data-month-row]');
      if (!row) {
        return;
      }

      const monthIndex = Number(row.dataset.monthRow);
      if (Number.isNaN(monthIndex)) {
        return;
      }

      const route = parseRoute();
      if (route.type !== 'hotel') {
        return;
      }

      detailState.month = monthIndex;
      window.location.hash = `/hotel/${route.slug}`;
    });

    detailTableBody.addEventListener('click', (event) => {
      const row = event.target.closest('[data-year-row]');
      if (!row) {
        return;
      }

      const year = Number(row.dataset.yearRow);
      if (Number.isNaN(year)) {
        return;
      }

      const route = parseRoute();
      if (route.type !== 'hotel') {
        return;
      }

      detailState.year = year;
      window.location.hash = `/hotel/${route.slug}/year`;
    });
  }

  window.addEventListener('hashchange', renderRoute);

  renderTableHead();
  renderAggregateTableHead('Datum');
  populateAggregateFilters();
  populateDetailFilters();
  bindHeaderInteractions();

  if (!window.location.hash) {
    window.location.hash = '/dashboard';
  } else {
    renderRoute();
  }
}
