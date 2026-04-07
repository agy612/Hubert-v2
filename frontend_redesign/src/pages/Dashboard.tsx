import React, { useEffect } from 'react';
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  Briefcase,
  DollarSign,
  Users,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Activity,
  RefreshCw,
  BarChart3,
  Target,
  PieChart as PieChartIcon,
  FileText,
  UserCog,
  Bell,
  Menu,
  Sparkles,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { dashboardData } from '../data/mockData';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  const {
    today_summary,
    monthly_goal,
    alerts,
    revenue_trend_30days,
    monthly_kpis,
    revenue_composition,
  } = dashboardData;

  // 🎨 Horizon Medical Design System - 2026
  const COLORS = {
    // Primary Gradient: Purple → Blue
    primaryStart: '#8B5CF6',      // Violet
    primaryEnd: '#3B82F6',        // Blue
    primaryLight: '#EDE9FE',      // Very light purple

    // Secondary
    teal: '#14B8A6',
    tealLight: '#CCFBF1',

    // Status Colors
    success: '#10B981',
    successLight: '#D1FAE5',
    warning: '#F59E0B',
    warningLight: '#FEF3C7',
    danger: '#F43F5E',
    dangerLight: '#FFE4E6',

    // Neutrals
    dark: '#1E293B',
    gray900: '#0F172A',
    gray800: '#1E293B',
    gray700: '#334155',
    gray600: '#64748B',
    gray500: '#94A3B8',
    gray400: '#CBD5E1',
    gray300: '#E2E8F0',
    gray200: '#F1F5F9',
    gray100: '#F8FAFC',

    // Chart Colors
    purple: '#A78BFA',
    pink: '#F472B6',
    orange: '#FB923C',
    cyan: '#22D3EE',
  };

  const CHART_COLORS = [COLORS.primaryStart, COLORS.teal, COLORS.pink, COLORS.orange];

  const getChangeColor = (value: number) =>
    value >= 0 ? COLORS.success : COLORS.danger;
  const getChangeIcon = (value: number) => (value >= 0 ? ArrowUpRight : ArrowDownRight);

  // 차트 데이터
  const chartData = revenue_trend_30days.map((item) => ({
    date: item.date.slice(5),
    revenue: item.revenue,
  }));

  // 자동 새로고침 (30초)
  useEffect(() => {
    const interval = setInterval(() => {
      console.log('자동 새로고침 (30초)');
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="min-h-screen"
      style={{
        background: `linear-gradient(135deg, ${COLORS.gray100} 0%, #F0F4FF 100%)`,
      }}
    >
      {/* 🌟 Modern Header with Glassmorphism */}
      <div
        className="sticky top-0 z-50 backdrop-blur-xl px-4 md:px-6 py-4 mb-6 animate-slide-down"
        style={{
          background: 'rgba(255, 255, 255, 0.8)',
          borderBottom: '1px solid rgba(139, 92, 246, 0.2)',
          boxShadow: '0 4px 24px rgba(139, 92, 246, 0.08)',
        }}
      >
        <div className="flex justify-between items-center max-w-[1600px] mx-auto">
          <div className="flex items-center space-x-3 md:space-x-4">
            <button className="md:hidden p-2 hover:bg-purple-50 rounded-xl transition-all">
              <Menu className="w-5 h-5" style={{ color: COLORS.primaryStart }} />
            </button>

            {/* Gradient Icon */}
            <div
              className="p-2 rounded-xl"
              style={{
                background: `linear-gradient(135deg, ${COLORS.primaryStart} 0%, ${COLORS.primaryEnd} 100%)`,
              }}
            >
              <Sparkles className="w-6 h-6 md:w-7 md:h-7 text-white" />
            </div>

            <div>
              <h1 className="text-xl md:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${COLORS.primaryStart} 0%, ${COLORS.primaryEnd} 100%)`,
                }}
              >
                <span className="md:hidden">원장 대시보드</span>
                <span className="hidden md:inline">원장 대시보드</span>
              </h1>
              <div className="flex items-center space-x-2 mt-1">
                <Calendar className="w-3 h-3 md:w-4 md:h-4" style={{ color: COLORS.gray600 }} />
                <p className="text-xs md:text-sm" style={{ color: COLORS.gray600 }}>
                  2026년 4월 5일 ({today_summary.day_of_week})
                </p>
              </div>
            </div>
          </div>

          <button
            className="hidden md:flex items-center space-x-2 px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
            style={{
              background: `linear-gradient(135deg, ${COLORS.primaryStart} 0%, ${COLORS.primaryEnd} 100%)`,
              color: 'white',
              boxShadow: '0 4px 16px rgba(139, 92, 246, 0.3)',
            }}
            onClick={() => window.location.reload()}
          >
            <RefreshCw className="w-4 h-4" />
            <span className="text-sm">새로고침</span>
          </button>
        </div>
      </div>

      {/* 📊 Main Content */}
      <div className="max-w-[1600px] mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Column - 70% */}
          <div className="flex-1 lg:w-[70%] space-y-6">

            {/* 🔥 Hero Cards Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* 💰 Today's Revenue - Mega Card */}
              <div
                className="p-6 md:p-8 backdrop-blur-xl animate-float"
                style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  borderRadius: '24px',
                  border: '1px solid rgba(139, 92, 246, 0.1)',
                  boxShadow: '0 8px 32px rgba(139, 92, 246, 0.12)',
                }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg md:text-xl font-bold" style={{ color: COLORS.gray900 }}>
                    <BarChart3 className="inline w-5 h-5 mr-2" style={{ color: COLORS.primaryStart }} />
                    오늘의 핵심 지표
                  </h2>
                  <div
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      background: COLORS.primaryLight,
                      color: COLORS.primaryStart,
                    }}
                  >
                    실시간
                  </div>
                </div>

                {/* 🎯 Main Revenue Number */}
                <div
                  className="mb-6 p-6 rounded-2xl relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${COLORS.primaryStart} 0%, ${COLORS.primaryEnd} 100%)`,
                    boxShadow: '0 12px 40px rgba(139, 92, 246, 0.25)',
                  }}
                >
                  <div className="flex items-center space-x-2 mb-3">
                    <DollarSign className="w-6 h-6 text-white" />
                    <span className="text-white/90 font-semibold text-sm md:text-base">오늘 매출</span>
                  </div>
                  <p className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight">
                    {today_summary.revenue.total.toLocaleString()}
                    <span className="text-2xl ml-1">원</span>
                  </p>
                  <div className="flex items-center space-x-1">
                    {(() => {
                      const ChangeIcon = getChangeIcon(today_summary.revenue.vs_yesterday);
                      const isPositive = today_summary.revenue.vs_yesterday >= 0;
                      return (
                        <div
                          className="flex items-center space-x-1 px-3 py-1 rounded-lg"
                          style={{
                            background: 'rgba(255, 255, 255, 0.2)',
                            backdropFilter: 'blur(10px)',
                          }}
                        >
                          <ChangeIcon className="w-4 h-4 text-white" />
                          <span className="text-white font-bold text-sm">
                            {Math.abs(today_summary.revenue.vs_yesterday)}%
                          </span>
                          <span className="text-white/80 text-xs">vs 어제</span>
                        </div>
                      );
                    })()}
                  </div>

                  {/* Decorative Gradient Orbs */}
                  <div
                    className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-20"
                    style={{
                      background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)',
                    }}
                  />
                </div>

                {/* Other Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl" style={{ background: COLORS.gray100 }}>
                    <div className="flex items-center space-x-2 mb-2">
                      <Users className="w-4 h-4" style={{ color: COLORS.teal }} />
                      <span className="text-xs" style={{ color: COLORS.gray600 }}>환자 수</span>
                    </div>
                    <p className="text-2xl font-bold" style={{ color: COLORS.gray900 }}>
                      {today_summary.patients.total}
                      <span className="text-sm ml-1">명</span>
                    </p>
                    <p className="text-xs mt-1" style={{ color: COLORS.gray500 }}>
                      신환 {today_summary.patients.new}명
                    </p>
                  </div>

                  <div className="p-4 rounded-xl" style={{ background: COLORS.gray100 }}>
                    <div className="flex items-center space-x-2 mb-2">
                      <Activity className="w-4 h-4" style={{ color: COLORS.pink }} />
                      <span className="text-xs" style={{ color: COLORS.gray600 }}>주석 건수</span>
                    </div>
                    <p className="text-2xl font-bold" style={{ color: COLORS.gray900 }}>
                      {today_summary.injections.count}
                      <span className="text-sm ml-1">건</span>
                    </p>
                    <p className="text-xs mt-1" style={{ color: COLORS.gray500 }}>
                      {today_summary.injections.patient_count}명
                    </p>
                  </div>
                </div>
              </div>

              {/* 🎯 Monthly Goal - Gradient Card */}
              <div
                className="p-6 md:p-8 text-white relative overflow-hidden animate-float"
                style={{
                  background: `linear-gradient(135deg, ${COLORS.teal} 0%, #0891B2 100%)`,
                  borderRadius: '24px',
                  boxShadow: '0 8px 32px rgba(20, 184, 166, 0.25)',
                }}
              >
                <div className="relative z-10">
                  <h2 className="text-xl font-bold mb-6 flex items-center">
                    <Target className="w-6 h-6 mr-2" />
                    이번 달 목표 대비
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <p className="text-white/80 text-sm mb-1">목표 금액</p>
                      <p className="text-lg font-semibold">
                        {monthly_goal.target.toLocaleString()}원
                      </p>
                    </div>

                    <div
                      className="p-5 rounded-2xl"
                      style={{
                        background: 'rgba(255, 255, 255, 0.15)',
                        backdropFilter: 'blur(10px)',
                      }}
                    >
                      <p className="text-white/80 text-sm mb-2">현재 실적</p>
                      <p className="text-3xl md:text-4xl font-black mb-3">
                        {monthly_goal.current.toLocaleString()}
                        <span className="text-xl ml-1">원</span>
                      </p>
                      <div
                        className="inline-flex px-4 py-2 rounded-lg font-bold text-lg"
                        style={{
                          background: 'rgba(255, 255, 255, 0.25)',
                        }}
                      >
                        달성률 {monthly_goal.percentage}%
                      </div>
                    </div>

                    {/* Animated Progress Bar */}
                    <div
                      className="h-5 rounded-full overflow-hidden"
                      style={{
                        background: 'rgba(255, 255, 255, 0.2)',
                      }}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-[2000ms] ease-out relative"
                        style={{
                          width: `${monthly_goal.percentage}%`,
                          background: 'linear-gradient(90deg, #FFFFFF 0%, #CCFBF1 100%)',
                          boxShadow: '0 0 20px rgba(255, 255, 255, 0.5)',
                        }}
                      >
                        <div
                          className="absolute inset-0 animate-shimmer"
                          style={{
                            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                          }}
                        />
                      </div>
                    </div>

                    <p className="text-white/70 text-sm">
                      D-{monthly_goal.days_remaining} ({monthly_goal.days_remaining}일 남음)
                    </p>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div
                  className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full opacity-10"
                  style={{
                    background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, transparent 70%)',
                  }}
                />
              </div>
            </div>

            {/* ⚠️ Alerts */}
            {alerts.length > 0 && (
              <div
                className="p-5 backdrop-blur-xl animate-slide-up"
                style={{
                  background: 'rgba(254, 243, 199, 0.5)',
                  borderRadius: '20px',
                  border: `1px solid ${COLORS.warning}`,
                  boxShadow: '0 4px 16px rgba(245, 158, 11, 0.15)',
                }}
              >
                <h3 className="font-bold mb-3 flex items-center text-base" style={{ color: COLORS.warning }}>
                  <AlertTriangle className="w-5 h-5 mr-2" />
                  주의 필요 항목
                </h3>
                <ul className="space-y-2">
                  {alerts.map((alert, index) => (
                    <li
                      key={index}
                      className="text-sm cursor-pointer hover:underline"
                      style={{ color: COLORS.gray800 }}
                      onClick={() => navigate(alert.link)}
                    >
                      • {alert.message}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 📈 Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* Revenue Trend Chart */}
              <div
                className="p-6 backdrop-blur-xl cursor-pointer transition-all duration-300 hover:-translate-y-2"
                style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  borderRadius: '24px',
                  border: '1px solid rgba(139, 92, 246, 0.1)',
                  boxShadow: '0 8px 32px rgba(139, 92, 246, 0.08)',
                }}
                onClick={() => navigate('/ceo/revenue')}
              >
                <h2 className="text-lg font-bold mb-4 flex items-center" style={{ color: COLORS.gray900 }}>
                  <TrendingUp className="w-5 h-5 mr-2" style={{ color: COLORS.primaryStart }} />
                  최근 30일 매출 추이
                </h2>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={COLORS.primaryStart} stopOpacity={0.3} />
                        <stop offset="100%" stopColor={COLORS.primaryEnd} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={COLORS.gray300} />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 11, fill: COLORS.gray600 }}
                      interval={4}
                    />
                    <YAxis tick={{ fontSize: 11, fill: COLORS.gray600 }} />
                    <Tooltip
                      contentStyle={{
                        background: COLORS.gray900,
                        color: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        fontSize: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke={COLORS.primaryStart}
                      strokeWidth={3}
                      fill="url(#revenueGradient)"
                      dot={{ fill: COLORS.primaryStart, r: 4 }}
                      activeDot={{ r: 8 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* KPIs */}
              <div
                className="p-6 backdrop-blur-xl"
                style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  borderRadius: '24px',
                  border: '1px solid rgba(139, 92, 246, 0.1)',
                  boxShadow: '0 8px 32px rgba(139, 92, 246, 0.08)',
                }}
              >
                <h2 className="text-lg font-bold mb-5 flex items-center" style={{ color: COLORS.gray900 }}>
                  <Users className="w-5 h-5 mr-2" style={{ color: COLORS.teal }} />
                  이번 달 주요 KPI
                </h2>
                <div className="space-y-4">
                  {Object.entries(monthly_kpis).map(([key, kpi]) => {
                    const achievement = (kpi.value / kpi.target) * 100;
                    const isAchieved = achievement >= 100;
                    const barColor = isAchieved ? COLORS.success : COLORS.danger;
                    const displayWidth = achievement > 100 ? 100 : achievement;

                    return (
                      <div key={key}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-semibold" style={{ color: COLORS.gray900 }}>
                            {key === 'injection_rate' ? '주석 처리율' :
                             key === 'revisit_rate' ? '재방문율' :
                             key === 'spine_new_patients_per_day' ? '척추 신환' : '평균 주석 횟수'}
                          </span>
                          <span className="text-sm font-bold" style={{ color: barColor }}>
                            {kpi.value}{kpi.unit} / {kpi.target}{kpi.unit}
                          </span>
                        </div>
                        <div
                          className="h-3 rounded-full overflow-hidden"
                          style={{ background: COLORS.gray200 }}
                        >
                          <div
                            className="h-full rounded-full transition-all duration-700"
                            style={{
                              width: `${displayWidth}%`,
                              background: `linear-gradient(90deg, ${barColor} 0%, ${barColor}DD 100%)`,
                              boxShadow: `0 2px 8px ${barColor}40`,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 🥧 Revenue Composition */}
            <div
              className="p-6 backdrop-blur-xl"
              style={{
                background: 'rgba(255, 255, 255, 0.9)',
                borderRadius: '24px',
                border: '1px solid rgba(139, 92, 246, 0.1)',
                boxShadow: '0 8px 32px rgba(139, 92, 246, 0.08)',
              }}
            >
              <h2 className="text-lg font-bold mb-4 flex items-center" style={{ color: COLORS.gray900 }}>
                <PieChartIcon className="w-5 h-5 mr-2" style={{ color: COLORS.pink }} />
                매출 구성 (이번 달)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={revenue_composition}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ category, percentage }) => `${category}\n${percentage}%`}
                      outerRadius={90}
                      dataKey="amount"
                    >
                      {revenue_composition.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={CHART_COLORS[index]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-col justify-center space-y-3">
                  {revenue_composition.map((item, index) => (
                    <div key={item.category} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div
                          className="w-4 h-4 rounded-lg"
                          style={{ background: CHART_COLORS[index] }}
                        />
                        <span className="text-sm font-medium" style={{ color: COLORS.gray800 }}>
                          {item.category}
                        </span>
                      </div>
                      <span className="text-sm font-bold" style={{ color: COLORS.gray900 }}>
                        {item.percentage}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar - 30% */}
          <div className="w-full lg:w-[30%]">
            <div
              className="p-6 backdrop-blur-xl sticky top-24"
              style={{
                background: 'rgba(255, 255, 255, 0.7)',
                borderRadius: '24px',
                border: '1px solid rgba(139, 92, 246, 0.1)',
                boxShadow: '0 8px 32px rgba(139, 92, 246, 0.08)',
              }}
            >
              <h2 className="text-lg font-bold mb-5" style={{ color: COLORS.gray900 }}>
                빠른 접근
              </h2>
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
                {[
                  { icon: DollarSign, label: '매출 분석', path: '/ceo/revenue', color: COLORS.primaryStart },
                  { icon: Users, label: '환자 분석', path: '/ceo/patients', color: COLORS.teal },
                  { icon: Activity, label: '주석 분석', path: '/ceo/injections', color: COLORS.pink },
                  { icon: UserCog, label: '직원 분석', path: '/ceo/staff', color: COLORS.orange },
                  { icon: FileText, label: '경영 리포트', path: '/ceo/report', color: COLORS.cyan },
                  { icon: Bell, label: '알림 설정', path: '/ceo/notifications', color: COLORS.purple },
                  { icon: Target, label: '목표 관리', path: '/ceo/goals', color: COLORS.success },
                ].map((item, idx) => (
                  <button
                    key={idx}
                    className="flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:scale-105"
                    style={{
                      background: 'white',
                      border: `1px solid ${COLORS.gray300}`,
                      boxShadow: `0 2px 8px ${item.color}15`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = item.color;
                      e.currentTarget.style.boxShadow = `0 8px 24px ${item.color}30`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = COLORS.gray300;
                      e.currentTarget.style.boxShadow = `0 2px 8px ${item.color}15`;
                    }}
                    onClick={() => navigate(item.path)}
                  >
                    <item.icon className="w-5 h-5" style={{ color: item.color }} />
                    <span className="text-sm font-semibold" style={{ color: COLORS.gray900 }}>
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
