import React, { useEffect } from 'react';
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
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
  Settings,
  Menu,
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

  // 토스 디자인 시스템 색상 코드
  const COLORS = {
    primary: '#0064FF',        // 토스 블루
    primaryHover: '#0055DD',   // 토스 블루 Hover
    primaryLight: '#E5EEFF',   // 토스 블루 Light
    success: '#00C73C',        // 토스 초록
    danger: '#FF5757',         // 토스 빨강
    warning: '#FFB800',        // 토스 노랑
    gray900: '#202632',        // 토스 그레이 (헤딩)
    gray800: '#4E5968',        // 본문
    gray700: '#6B7684',        // Secondary
    gray600: '#8B95A1',        // Tertiary
    gray400: '#D1D6DB',        // Border
    gray300: '#E5E8EB',        // 연한 Border
    gray200: '#F2F4F6',        // 배경
    gray100: '#F9FAFB',        // 밝은 배경
    purple: '#7E57C2',
    teal: '#26A69A',
    yellow: '#FFCA28',
  };

  const CHART_COLORS = [COLORS.primary, COLORS.purple, COLORS.teal, COLORS.yellow];

  const getChangeColor = (value: number) =>
    value >= 0 ? COLORS.success : COLORS.danger;
  const getChangeIcon = (value: number) => (value >= 0 ? TrendingUp : TrendingDown);

  // 30일 데이터를 5일 간격으로 표시
  const chartData = revenue_trend_30days.map((item) => ({
    date: item.date.slice(5), // MM-DD만 표시
    revenue: item.revenue,
  }));

  // 자동 새로고침 (30초마다)
  useEffect(() => {
    const interval = setInterval(() => {
      // fetchDashboardData(); // 실제 API 호출 시 사용
      console.log('자동 새로고침 (30초)');
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen" style={{ background: '#FFFFFF' }}>
      {/* Page Header - 모바일/PC 반응형 */}
      <div
        className="bg-white px-4 md:px-6 py-3 md:py-4 mb-4 md:mb-6"
        style={{
          borderBottom: `2px solid ${COLORS.primary}`,
          boxShadow: '0 4px 12px 0 rgba(0,100,255,0.08)'
        }}
      >
        <div className="flex justify-between items-center max-w-[1600px] mx-auto">
          {/* 모바일: 햄버거 메뉴 + 타이틀 + 알림 */}
          <div className="flex items-center space-x-2 md:space-x-3 flex-1">
            <button className="md:hidden p-2 hover:bg-gray-100 rounded">
              <Menu className="w-5 h-5" style={{ color: '#333333' }} />
            </button>
            <Briefcase className="w-5 h-5 md:w-7 md:h-7" style={{ color: COLORS.gray900 }} />
            <div>
              <h1 className="text-lg md:text-[28px] font-bold" style={{ color: COLORS.gray900 }}>
                <span className="md:hidden">원장 대시보드</span>
                <span className="hidden md:inline">
                  원장 대시보드 - 2026년 4월 5일 ({today_summary.day_of_week})
                </span>
              </h1>
              <p className="text-xs md:hidden" style={{ color: COLORS.gray600 }}>
                2026년 4월 5일 ({today_summary.day_of_week})
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="md:hidden p-2 hover:bg-gray-100 rounded">
              <Bell className="w-5 h-5" style={{ color: '#333333' }} />
            </button>
            <button
              className="hidden md:flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors"
              onClick={() => window.location.reload()}
            >
              <RefreshCw className="w-4 h-4" />
              <span className="text-sm font-medium">새로고침</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Layout: 반응형 */}
      <div className="max-w-[1600px] mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
          {/* Left Column - 모바일: 100%, 태블릿: 100%, PC: 70% */}
          <div className="flex-1 lg:w-[70%]">
            <div className="space-y-4 md:space-y-6">
              {/* Top Row: 오늘의 핵심 지표 + 이번 달 목표 대비 - 반응형 */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* 오늘의 핵심 지표 */}
                <div
                  className="bg-white p-4 md:p-6 transition-all duration-300 cursor-pointer animate-slide-up"
                  style={{
                    borderRadius: '12px',
                    border: `1px solid ${COLORS.gray300}`,
                    boxShadow: '0 2px 8px 0 rgba(0,0,0,0.08)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 8px 24px 0 rgba(0,100,255,0.2)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.borderColor = COLORS.primary;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 2px 8px 0 rgba(0,0,0,0.08)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = COLORS.gray300;
                  }}
                >
                  <h2 className="text-base md:text-lg font-bold mb-4 md:mb-6" style={{ color: COLORS.gray900 }}>
                    <BarChart3
                      className="inline w-4 h-4 md:w-5 md:h-5 mr-2"
                      style={{ color: COLORS.gray900 }}
                    />
                    오늘의 핵심 지표
                  </h2>

                  <div className="space-y-3 md:space-y-4">
                    {/* 매출 */}
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <DollarSign className="w-5 h-5" style={{ color: COLORS.primary }} />
                        <span className="text-sm md:text-base font-semibold" style={{ color: COLORS.gray900 }}>오늘 매출</span>
                      </div>
                      <div
                        className="inline-block px-4 py-2 rounded-lg mb-2 animate-subtle-pulse"
                        style={{
                          background: `linear-gradient(135deg, ${COLORS.primaryLight} 0%, #F0F7FF 100%)`,
                          border: `2px solid ${COLORS.primary}`,
                          boxShadow: '0 4px 16px 0 rgba(0,100,255,0.15)'
                        }}
                      >
                        <p
                          className="text-3xl md:text-[36px] font-extrabold"
                          style={{
                            color: COLORS.primary,
                            letterSpacing: '-0.02em'
                          }}
                        >
                          {today_summary.revenue.total.toLocaleString()}원
                        </p>
                      </div>
                      <div className="flex items-center space-x-1">
                        {(() => {
                          const ChangeIcon = getChangeIcon(today_summary.revenue.vs_yesterday);
                          return (
                            <>
                              <span
                                className="text-xs md:text-sm font-medium"
                                style={{ color: getChangeColor(today_summary.revenue.vs_yesterday) }}
                              >
                                (전일 대비 {Math.abs(today_summary.revenue.vs_yesterday)}%
                              </span>
                              <ChangeIcon
                                className="w-3 h-3 md:w-4 md:h-4"
                                style={{ color: getChangeColor(today_summary.revenue.vs_yesterday) }}
                              />
                              <span
                                className="text-xs md:text-sm font-medium"
                                style={{ color: getChangeColor(today_summary.revenue.vs_yesterday) }}
                              >
                                )
                              </span>
                            </>
                          );
                        })()}
                      </div>
                    </div>

                    {/* 환자 수 */}
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <Users className="w-4 h-4" style={{ color: COLORS.gray600 }} />
                        <span className="text-xs md:text-sm" style={{ color: COLORS.gray700 }}>환자 수:</span>
                      </div>
                      <p className="text-xl md:text-2xl font-bold" style={{ color: COLORS.gray900 }}>
                        {today_summary.patients.total}명
                      </p>
                      <p className="text-xs md:text-sm" style={{ color: COLORS.gray600 }}>
                        신환 {today_summary.patients.new}명, 재진{' '}
                        {today_summary.patients.returning}명
                      </p>
                    </div>

                    {/* 주석 건수 */}
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <Activity className="w-4 h-4" style={{ color: COLORS.gray600 }} />
                        <span className="text-xs md:text-sm" style={{ color: COLORS.gray700 }}>주석 건수:</span>
                      </div>
                      <p className="text-lg md:text-xl font-bold" style={{ color: COLORS.gray900 }}>
                        {today_summary.injections.count}건 (
                        {today_summary.injections.patient_count}명)
                      </p>
                    </div>

                    {/* 객단가 */}
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <DollarSign className="w-4 h-4" style={{ color: COLORS.gray600 }} />
                        <span className="text-xs md:text-sm" style={{ color: COLORS.gray700 }}>객단가:</span>
                      </div>
                      <p className="text-lg md:text-xl font-bold" style={{ color: COLORS.gray900 }}>
                        {today_summary.avg_revenue_per_patient.toLocaleString()}원
                      </p>
                    </div>
                  </div>
                </div>

                {/* 이번 달 목표 대비 */}
                <div
                  className="p-4 md:p-6 text-white transition-all duration-300 animate-slide-up"
                  style={{
                    borderRadius: '12px',
                    background: `linear-gradient(135deg, ${COLORS.primary} 0%, #0046CC 100%)`,
                    boxShadow: '0 8px 24px 0 rgba(0,100,255,0.35)',
                    border: '2px solid rgba(255,255,255,0.2)'
                  }}
                >
                  <h2 className="text-lg md:text-xl font-bold mb-4 md:mb-6 flex items-center">
                    <Target className="w-5 h-5 md:w-6 md:h-6 mr-2" />
                    이번 달 목표 대비
                  </h2>

                  <div className="space-y-3 md:space-y-4">
                    <div>
                      <p className="text-base md:text-lg opacity-90 font-medium">
                        목표: {monthly_goal.target.toLocaleString()}원
                      </p>
                    </div>

                    <div
                      className="p-3 rounded-lg"
                      style={{
                        background: 'rgba(255,255,255,0.15)',
                        backdropFilter: 'blur(10px)'
                      }}
                    >
                      <p className="text-2xl md:text-[32px] font-extrabold">
                        실적: {monthly_goal.current.toLocaleString()}원
                      </p>
                      <p className="text-lg md:text-2xl font-bold mt-2" style={{ color: '#FFE082' }}>
                        달성률 {monthly_goal.percentage}%
                      </p>
                    </div>

                    {/* Progress Bar - 애니메이션 2초 */}
                    <div
                      className="h-4 rounded-full overflow-hidden"
                      style={{
                        background: 'rgba(255,255,255,0.25)',
                        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
                      }}
                    >
                      <div
                        className="h-full bg-white transition-all duration-[2000ms] ease-out"
                        style={{
                          width: `${monthly_goal.percentage}%`,
                          boxShadow: '0 2px 8px rgba(255,255,255,0.5)'
                        }}
                      />
                    </div>

                    <div>
                      <p className="text-xs md:text-sm" style={{ opacity: 0.8 }}>
                        D-{monthly_goal.days_remaining} ({monthly_goal.days_remaining}일 남음)
                      </p>
                    </div>

                    <button
                      className="w-full mt-2 px-4 py-2 rounded text-xs md:text-sm font-medium transition-colors hover:bg-white/10"
                      style={{
                        background: 'transparent',
                        border: '1px solid white',
                      }}
                      onClick={() => navigate('/ceo/revenue')}
                    >
                      상세 보기 &gt;
                    </button>
                  </div>
                </div>
              </div>

              {/* 주의 필요 항목 */}
              {alerts.length > 0 && (
                <div
                  className="p-3 md:p-4"
                  style={{
                    borderRadius: '12px',
                    background: '#FFF9F0',
                    border: `1px solid ${COLORS.warning}`,
                    boxShadow: '0 2px 8px 0 rgba(255,184,0,0.1)',
                  }}
                >
                  <h3
                    className="font-bold mb-2 flex items-center space-x-2 text-sm md:text-base"
                    style={{ color: COLORS.warning }}
                  >
                    <AlertTriangle className="w-4 h-4 md:w-5 md:h-5" />
                    <span>주의 필요 항목</span>
                  </h3>
                  <ul className="space-y-1">
                    {alerts.map((alert, index) => (
                      <li
                        key={index}
                        className="text-xs md:text-sm cursor-pointer hover:underline"
                        style={{ color: COLORS.gray800, lineHeight: 1.6 }}
                        onClick={() => navigate(alert.link)}
                      >
                        • {alert.message}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Middle Row: 최근 30일 매출 추이 + 이번 달 주요 KPI - 반응형 */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* 최근 30일 매출 추이 */}
                <div
                  className="bg-white p-4 md:p-6 transition-all duration-300 cursor-pointer"
                  style={{
                    borderRadius: '12px',
                    border: `1px solid ${COLORS.gray300}`,
                    boxShadow: '0 2px 8px 0 rgba(0,0,0,0.08)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 8px 24px 0 rgba(0,100,255,0.2)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.borderColor = COLORS.primary;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 2px 8px 0 rgba(0,0,0,0.08)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = COLORS.gray300;
                  }}
                  onClick={() => navigate('/ceo/revenue')}
                >
                  <h2 className="text-base md:text-lg font-bold mb-3 md:mb-4" style={{ color: COLORS.gray900 }}>
                    <TrendingUp
                      className="inline w-4 h-4 md:w-5 md:h-5 mr-2"
                      style={{ color: COLORS.gray900 }}
                    />
                    최근 30일 매출 추이
                  </h2>
                  <ResponsiveContainer width="100%" height={180} className="md:!h-[300px]">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.1} />
                          <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis
                        dataKey="date"
                        tick={{ fontSize: 10 }}
                        interval={4}
                        stroke="#999"
                        className="md:text-xs"
                      />
                      <YAxis tick={{ fontSize: 10 }} stroke="#999" className="md:text-xs" />
                      <Tooltip
                        formatter={(value: number) => [`${value.toLocaleString()}원`, '매출']}
                        contentStyle={{
                          background: '#333333',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          padding: '8px 12px',
                          fontSize: '12px',
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke={COLORS.primary}
                        strokeWidth={2}
                        fill="url(#colorRevenue)"
                        dot={{ fill: COLORS.primary, r: 4 }}
                        activeDot={{ r: 8 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                  <button
                    className="mt-3 md:mt-4 text-xs md:text-sm font-medium hover:underline"
                    style={{ color: COLORS.primary }}
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate('/ceo/revenue');
                    }}
                  >
                    상세 분석 &gt;
                  </button>
                </div>

                {/* 이번 달 주요 KPI */}
                <div
                  className="bg-white p-4 md:p-6 transition-all duration-300 cursor-pointer"
                  style={{
                    borderRadius: '12px',
                    border: `1px solid ${COLORS.gray300}`,
                    boxShadow: '0 2px 8px 0 rgba(0,0,0,0.08)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 8px 24px 0 rgba(0,100,255,0.2)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.borderColor = COLORS.primary;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 2px 8px 0 rgba(0,0,0,0.08)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = COLORS.gray300;
                  }}
                  onClick={() => navigate('/ceo/injections')}
                >
                  <h2 className="text-base md:text-lg font-bold mb-3 md:mb-4" style={{ color: COLORS.gray900 }}>
                    <Users className="inline w-4 h-4 md:w-5 md:h-5 mr-2" style={{ color: COLORS.gray900 }} />
                    이번 달 주요 KPI
                  </h2>
                  <div className="space-y-3 md:space-y-4">
                    {Object.entries(monthly_kpis).map(([key, kpi]) => {
                      const achievement = (kpi.value / kpi.target) * 100;
                      const isAchieved = achievement >= 100;
                      const barColor = isAchieved ? COLORS.success : COLORS.danger;
                      const displayWidth = achievement > 100 ? 100 : achievement;

                      return (
                        <div key={key}>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs md:text-sm font-medium" style={{ color: COLORS.gray900 }}>
                              {key === 'injection_rate'
                                ? '주석 처리율'
                                : key === 'revisit_rate'
                                ? '재방문율'
                                : key === 'spine_new_patients_per_day'
                                ? '척추 신환'
                                : '평균 주석 횟수'}
                              : <span style={{ color: barColor }}>{kpi.value}{kpi.unit}</span>
                            </span>
                            <span className="text-xs" style={{ color: COLORS.gray600 }}>
                              목표: {kpi.target}{kpi.unit}
                            </span>
                          </div>
                          <div className="relative">
                            <div
                              className="h-2 rounded-full overflow-hidden"
                              style={{ background: '#E0E0E0' }}
                            >
                              <div
                                className="h-full transition-all duration-500"
                                style={{
                                  width: `${displayWidth}%`,
                                  background: barColor,
                                }}
                              />
                            </div>
                            {achievement > 100 && (
                              <span className="text-xs font-bold ml-2" style={{ color: COLORS.success }}>
                                {achievement.toFixed(0)}%
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <button
                    className="mt-4 md:mt-6 text-xs md:text-sm font-medium hover:underline"
                    style={{ color: COLORS.primary }}
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate('/ceo/injections');
                    }}
                  >
                    주석 분석 &gt;
                  </button>
                </div>
              </div>

              {/* Bottom Row: 매출 구성 - 반응형 */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div
                  className="bg-white p-4 md:p-6 transition-all duration-300 cursor-pointer"
                  style={{
                    borderRadius: '12px',
                    border: `1px solid ${COLORS.gray300}`,
                    boxShadow: '0 2px 8px 0 rgba(0,0,0,0.08)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 8px 24px 0 rgba(0,100,255,0.2)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.borderColor = COLORS.primary;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 2px 8px 0 rgba(0,0,0,0.08)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = COLORS.gray300;
                  }}
                  onClick={() => navigate('/ceo/revenue')}
                >
                  <h2 className="text-base md:text-lg font-bold mb-3 md:mb-4" style={{ color: COLORS.gray900 }}>
                    <PieChartIcon
                      className="inline w-4 h-4 md:w-5 md:h-5 mr-2"
                      style={{ color: COLORS.gray900 }}
                    />
                    매출 구성 (이번 달)
                  </h2>
                  <ResponsiveContainer width="100%" height={180} className="md:!h-[300px]">
                    <PieChart>
                      <Pie
                        data={revenue_composition}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ category, percentage }) => `${category}\n${percentage}%`}
                        outerRadius={70}
                        className="md:!outerRadius-[90]"
                        dataKey="amount"
                      >
                        {revenue_composition.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={CHART_COLORS[index]} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value: number) => `${value.toLocaleString()}원`}
                        contentStyle={{
                          background: '#333333',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          fontSize: '12px',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="mt-3 md:mt-4 space-y-2">
                    {revenue_composition.map((item, index) => (
                      <div key={item.category} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div
                            className="w-3 h-3 rounded-sm"
                            style={{ background: CHART_COLORS[index] }}
                          />
                          <span className="text-xs md:text-sm" style={{ color: COLORS.gray800 }}>
                            {item.category}: {item.percentage}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    className="mt-3 md:mt-4 text-xs md:text-sm font-medium hover:underline"
                    style={{ color: COLORS.primary }}
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate('/ceo/revenue');
                    }}
                  >
                    상세 보기 &gt;
                  </button>
                </div>

                <div className="hidden lg:block"></div>
              </div>
            </div>
          </div>

          {/* Right Column - 빠른 접근: PC 30%, 모바일 100% */}
          <div className="w-full lg:w-[30%]">
            <div
              className="p-3 md:p-4"
              style={{
                borderRadius: '12px',
                background: COLORS.gray100,
                border: `1px solid ${COLORS.gray300}`,
                boxShadow: '0 2px 8px 0 rgba(0,0,0,0.04)',
              }}
            >
              <h2 className="text-base md:text-lg font-bold mb-3 md:mb-4" style={{ color: COLORS.gray900 }}>
                빠른 접근
              </h2>
              {/* PC: 세로 배치, 모바일: 2열 그리드 */}
              <div className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:space-y-1 lg:gap-0">
                <button
                  className="flex flex-col lg:flex-row items-center justify-center lg:justify-start space-y-1 lg:space-y-0 lg:space-x-3 px-3 py-3 lg:px-4 lg:py-3 bg-white border transition-all duration-200 text-center lg:text-left min-h-[60px] lg:min-h-[44px]"
                  style={{
                    borderRadius: '10px',
                    boxShadow: '0 1px 2px 0 rgba(0,0,0,0.06)',
                    borderColor: COLORS.gray300
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = COLORS.primary;
                    e.currentTarget.style.background = COLORS.primaryLight;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = COLORS.gray300;
                    e.currentTarget.style.background = '#FFFFFF';
                  }}
                  onClick={() => navigate('/ceo/revenue')}
                >
                  <DollarSign className="w-5 h-5 lg:w-4 lg:h-4" style={{ color: COLORS.gray700 }} />
                  <span className="text-xs lg:text-sm font-medium" style={{ color: COLORS.gray900 }}>
                    매출 분석
                  </span>
                </button>

                <button
                  className="flex flex-col lg:flex-row items-center justify-center lg:justify-start space-y-1 lg:space-y-0 lg:space-x-3 px-3 py-3 lg:px-4 lg:py-3 bg-white border transition-all duration-200 text-center lg:text-left min-h-[60px] lg:min-h-[44px]"
                  style={{
                    borderRadius: '10px',
                    boxShadow: '0 1px 2px 0 rgba(0,0,0,0.06)',
                    borderColor: COLORS.gray300
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = COLORS.primary;
                    e.currentTarget.style.background = COLORS.primaryLight;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 4px 12px 0 rgba(0,100,255,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = COLORS.gray300;
                    e.currentTarget.style.background = '#FFFFFF';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 1px 2px 0 rgba(0,0,0,0.06)';
                  }}
                  onClick={() => navigate('/ceo/patients')}
                >
                  <Users className="w-5 h-5 lg:w-4 lg:h-4" style={{ color: COLORS.gray700 }} />
                  <span className="text-xs lg:text-sm font-medium" style={{ color: COLORS.gray900 }}>
                    환자 분석
                  </span>
                </button>

                <button
                  className="flex flex-col lg:flex-row items-center justify-center lg:justify-start space-y-1 lg:space-y-0 lg:space-x-3 px-3 py-3 lg:px-4 lg:py-3 bg-white border transition-all duration-200 text-center lg:text-left min-h-[60px] lg:min-h-[44px]"
                  style={{
                    borderRadius: '10px',
                    boxShadow: '0 1px 2px 0 rgba(0,0,0,0.06)',
                    borderColor: COLORS.gray300
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = COLORS.primary;
                    e.currentTarget.style.background = COLORS.primaryLight;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 4px 12px 0 rgba(0,100,255,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = COLORS.gray300;
                    e.currentTarget.style.background = '#FFFFFF';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 1px 2px 0 rgba(0,0,0,0.06)';
                  }}
                  onClick={() => navigate('/ceo/injections')}
                >
                  <Activity className="w-5 h-5 lg:w-4 lg:h-4" style={{ color: COLORS.gray700 }} />
                  <span className="text-xs lg:text-sm font-medium" style={{ color: COLORS.gray900 }}>
                    주석 분석
                  </span>
                </button>

                <button
                  className="flex flex-col lg:flex-row items-center justify-center lg:justify-start space-y-1 lg:space-y-0 lg:space-x-3 px-3 py-3 lg:px-4 lg:py-3 bg-white border transition-all duration-200 text-center lg:text-left min-h-[60px] lg:min-h-[44px]"
                  style={{
                    borderRadius: '10px',
                    boxShadow: '0 1px 2px 0 rgba(0,0,0,0.06)',
                    borderColor: COLORS.gray300
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = COLORS.primary;
                    e.currentTarget.style.background = COLORS.primaryLight;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 4px 12px 0 rgba(0,100,255,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = COLORS.gray300;
                    e.currentTarget.style.background = '#FFFFFF';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 1px 2px 0 rgba(0,0,0,0.06)';
                  }}
                  onClick={() => navigate('/ceo/staff')}
                >
                  <UserCog className="w-5 h-5 lg:w-4 lg:h-4" style={{ color: COLORS.gray700 }} />
                  <span className="text-xs lg:text-sm font-medium" style={{ color: COLORS.gray900 }}>
                    직원 분석
                  </span>
                </button>

                <button
                  className="flex flex-col lg:flex-row items-center justify-center lg:justify-start space-y-1 lg:space-y-0 lg:space-x-3 px-3 py-3 lg:px-4 lg:py-3 bg-white border transition-all duration-200 text-center lg:text-left min-h-[60px] lg:min-h-[44px] col-span-2 lg:col-span-1"
                  style={{
                    borderRadius: '10px',
                    boxShadow: '0 1px 2px 0 rgba(0,0,0,0.06)',
                    borderColor: COLORS.gray300
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = COLORS.primary;
                    e.currentTarget.style.background = COLORS.primaryLight;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 4px 12px 0 rgba(0,100,255,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = COLORS.gray300;
                    e.currentTarget.style.background = '#FFFFFF';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 1px 2px 0 rgba(0,0,0,0.06)';
                  }}
                  onClick={() => navigate('/ceo/report')}
                >
                  <FileText className="w-5 h-5 lg:w-4 lg:h-4" style={{ color: COLORS.gray700 }} />
                  <span className="text-xs lg:text-sm font-medium" style={{ color: COLORS.gray900 }}>
                    경영 리포트
                  </span>
                </button>

                <button
                  className="hidden lg:flex flex-row items-center justify-start space-x-3 px-4 py-3 bg-white border transition-all duration-200 text-left min-h-[44px]"
                  style={{
                    borderRadius: '10px',
                    boxShadow: '0 1px 2px 0 rgba(0,0,0,0.06)',
                    borderColor: COLORS.gray300
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = COLORS.primary;
                    e.currentTarget.style.background = COLORS.primaryLight;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 4px 12px 0 rgba(0,100,255,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = COLORS.gray300;
                    e.currentTarget.style.background = '#FFFFFF';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 1px 2px 0 rgba(0,0,0,0.06)';
                  }}
                  onClick={() => navigate('/ceo/notifications')}
                >
                  <Bell className="w-4 h-4" style={{ color: COLORS.gray700 }} />
                  <span className="text-sm font-medium" style={{ color: COLORS.gray900 }}>
                    알림 설정
                  </span>
                </button>

                <button
                  className="hidden lg:flex flex-row items-center justify-start space-x-3 px-4 py-3 bg-white border transition-all duration-200 text-left min-h-[44px]"
                  style={{
                    borderRadius: '10px',
                    boxShadow: '0 1px 2px 0 rgba(0,0,0,0.06)',
                    borderColor: COLORS.gray300
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = COLORS.primary;
                    e.currentTarget.style.background = COLORS.primaryLight;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 4px 12px 0 rgba(0,100,255,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = COLORS.gray300;
                    e.currentTarget.style.background = '#FFFFFF';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 1px 2px 0 rgba(0,0,0,0.06)';
                  }}
                  onClick={() => navigate('/ceo/goals')}
                >
                  <Target className="w-4 h-4" style={{ color: COLORS.gray700 }} />
                  <span className="text-sm font-medium" style={{ color: COLORS.gray900 }}>
                    목표 관리
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
