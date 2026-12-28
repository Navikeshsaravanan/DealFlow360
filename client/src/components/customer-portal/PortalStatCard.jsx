import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

/**
 * PortalStatCard
 * Displays a single KPI metric card in the portal overview.
 * trend: 'up' | 'down' | 'neutral' — visual direction indicator.
 * status: 'default' | 'success' | 'warning' | 'danger'
 */
export default function PortalStatCard({
  icon: Icon,
  label,
  value,
  sub,
  trend,
  status = 'default',
  loading = false,
}) {
  const accentColor = {
    default: 'var(--status-info-text)',
    success: 'var(--status-success-text)',
    warning: 'var(--status-warning-text)',
    danger: 'var(--status-danger-text)',
  }[status];

  const bgColor = {
    default: 'var(--status-info-bg)',
    success: 'var(--status-success-bg)',
    warning: 'var(--status-warning-bg)',
    danger: 'var(--status-danger-bg)',
  }[status];

  const borderColor = {
    default: 'var(--status-info-border)',
    success: 'var(--status-success-border)',
    warning: 'var(--status-warning-border)',
    danger: 'var(--status-danger-border)',
  }[status];

  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = trend === 'up' ? 'var(--status-success-text)' : trend === 'down' ? 'var(--status-danger-text)' : 'var(--portal-text-3)';

  return (
    <div style={{
      backgroundColor: 'var(--portal-surface)',
      border: '1px solid var(--portal-border)',
      borderRadius: '12px',
      padding: '1.25rem 1.375rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      transition: 'border-color 200ms ease',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Subtle left accent bar */}
      <div style={{
        position: 'absolute',
        left: 0,
        top: '20%',
        bottom: '20%',
        width: '3px',
        borderRadius: '0 3px 3px 0',
        backgroundColor: accentColor,
        opacity: 0.7,
      }} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Icon */}
        <div style={{
          width: '36px',
          height: '36px',
          borderRadius: '9px',
          backgroundColor: bgColor,
          border: `1px solid ${borderColor}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: accentColor,
          flexShrink: 0,
        }}>
          {Icon && <Icon size={17} strokeWidth={2} />}
        </div>

        {/* Trend indicator */}
        {trend && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            color: trendColor,
            fontSize: '0.75rem',
            fontWeight: '600',
          }}>
            <TrendIcon size={13} />
          </div>
        )}
      </div>

      {/* Value */}
      {loading ? (
        <div style={{
          height: '28px',
          borderRadius: '6px',
          backgroundColor: 'var(--portal-chip-bg)',
          width: '60%',
          animation: 'pulse 1.5s ease-in-out infinite',
        }} />
      ) : (
        <div>
          <div style={{
            fontSize: '1.625rem',
            fontWeight: '700',
            color: 'var(--portal-text-1)',
            letterSpacing: '-0.03em',
            lineHeight: '1',
            marginBottom: '0.375rem',
          }}>
            {value}
          </div>
          <div style={{
            fontSize: '0.8rem',
            color: 'var(--portal-text-3)',
            fontWeight: '500',
            letterSpacing: '0.01em',
          }}>
            {label}
          </div>
          {sub && (
            <div style={{
              marginTop: '0.375rem',
              fontSize: '0.75rem',
              color: 'var(--portal-text-5)',
            }}>
              {sub}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
