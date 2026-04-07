// MD 파일의 API Output 기준으로 작성
export const dashboardData = {
  today_summary: {
    date: '2026-04-05',
    day_of_week: '금요일',
    revenue: {
      total: 5898045,
      vs_yesterday: -16.0,
      vs_average: -12.5,
    },
    patients: {
      total: 53,
      new: 5,
      returning: 48,
    },
    injections: {
      count: 28,
      patient_count: 20,
    },
    avg_revenue_per_patient: 111284,
  },

  monthly_goal: {
    target: 100000000,
    current: 23450000,
    percentage: 23.5,
    days_remaining: 26,
  },

  alerts: [
    {
      type: 'revenue_decrease',
      severity: 'warning',
      message: '매출이 평소 대비 16% 감소했습니다. (특수 요인 확인 필요)',
      link: '/ceo/analysis/revenue',
    },
    {
      type: 'kpi_below_target',
      severity: 'info',
      message: '주석 처리율이 목표(70%)보다 낮습니다. (현재: 63.6%)',
      link: '/ceo/analysis/injections',
    },
  ],

  revenue_trend_30days: [
    { date: '2026-03-06', revenue: 6200000, vs_previous_day: 2.5 },
    { date: '2026-03-07', revenue: 6350000, vs_previous_day: 2.4 },
    { date: '2026-03-08', revenue: 5900000, vs_previous_day: -7.1 },
    { date: '2026-03-09', revenue: 4200000, vs_previous_day: -28.8 },
    { date: '2026-03-10', revenue: 6100000, vs_previous_day: 45.2 },
    { date: '2026-03-11', revenue: 6500000, vs_previous_day: 6.6 },
    { date: '2026-03-12', revenue: 6800000, vs_previous_day: 4.6 },
    { date: '2026-03-13', revenue: 7200000, vs_previous_day: 5.9 },
    { date: '2026-03-14', revenue: 6900000, vs_previous_day: -4.2 },
    { date: '2026-03-15', revenue: 5800000, vs_previous_day: -15.9 },
    { date: '2026-03-16', revenue: 4500000, vs_previous_day: -22.4 },
    { date: '2026-03-17', revenue: 6300000, vs_previous_day: 40.0 },
    { date: '2026-03-18', revenue: 6700000, vs_previous_day: 6.3 },
    { date: '2026-03-19', revenue: 7000000, vs_previous_day: 4.5 },
    { date: '2026-03-20', revenue: 6600000, vs_previous_day: -5.7 },
    { date: '2026-03-21', revenue: 6400000, vs_previous_day: -3.0 },
    { date: '2026-03-22', revenue: 5700000, vs_previous_day: -10.9 },
    { date: '2026-03-23', revenue: 4100000, vs_previous_day: -28.1 },
    { date: '2026-03-24', revenue: 6200000, vs_previous_day: 51.2 },
    { date: '2026-03-25', revenue: 6800000, vs_previous_day: 9.7 },
    { date: '2026-03-26', revenue: 7100000, vs_previous_day: 4.4 },
    { date: '2026-03-27', revenue: 6900000, vs_previous_day: -2.8 },
    { date: '2026-03-28', revenue: 6500000, vs_previous_day: -5.8 },
    { date: '2026-03-29', revenue: 5900000, vs_previous_day: -9.2 },
    { date: '2026-03-30', revenue: 4300000, vs_previous_day: -27.1 },
    { date: '2026-03-31', revenue: 6100000, vs_previous_day: 41.9 },
    { date: '2026-04-01', revenue: 6600000, vs_previous_day: 8.2 },
    { date: '2026-04-02', revenue: 7000000, vs_previous_day: 6.1 },
    { date: '2026-04-03', revenue: 6800000, vs_previous_day: -2.9 },
    { date: '2026-04-04', revenue: 7020000, vs_previous_day: 3.2 },
    { date: '2026-04-05', revenue: 5898045, vs_previous_day: -16.0 },
  ],

  monthly_kpis: {
    injection_rate: {
      value: 63.6,
      target: 70.0,
      unit: '%',
    },
    revisit_rate: {
      value: 68.9,
      target: 70.0,
      unit: '%',
    },
    spine_new_patients_per_day: {
      value: 8.32,
      target: 7.0,
      unit: '명',
    },
    avg_injection_count: {
      value: 2.05,
      target: 2.0,
      unit: '회',
    },
  },

  revenue_composition: [
    {
      category: '주사치료',
      amount: 40000000,
      percentage: 40.0,
    },
    {
      category: '도수치료',
      amount: 30000000,
      percentage: 30.0,
    },
    {
      category: '체외충격파',
      amount: 15000000,
      percentage: 15.0,
    },
    {
      category: '기타',
      amount: 15000000,
      percentage: 15.0,
    },
  ],
};
