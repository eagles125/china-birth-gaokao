/**
 * ECharts 配置 — 出生人口实际 & 高考实际+预测
 * 预测范围：2027–2043（= 2025 出生 + 18，2025 为最新实际出生数据）
 */

function buildChartOption() {
  var birthData = [];
  for (var y = 1980; y <= 2025; y++) {
    if (BIRTH_ACTUAL[y] !== undefined) birthData.push([y, BIRTH_ACTUAL[y]]);
  }

  var gkActual = [];
  for (var g = 1980; g <= 2026; g++) {
    if (GAOKAO_ACTUAL[g] !== undefined) gkActual.push([g - 18, GAOKAO_ACTUAL[g]]);
  }

  // 预测：2027 → 2025+18=2043
  var gkPred = [];
  for (var g2 = 2027; g2 <= 2043; g2++) {
    var p = predictGaokao(g2);
    if (p) gkPred.push([p.birthYear, p.gaokao]);
  }

  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross',
        crossStyle: { color: '#999' }
      },
      backgroundColor: '#fff',
      borderColor: '#e2e8f0',
      textStyle: { color: '#334155', fontSize: 13 },
      formatter: function(ps) {
        var b = Math.round(ps[0].axisValue);
        var s = '<b>出生 ' + b + ' 年  ⇄  高考 ' + (b + 18) + ' 年</b><br/>';
        ps.forEach(function(p) {
          if (p.seriesName) s += p.marker + ' ' + p.seriesName + '：<b>' + p.value[1] + ' 万人</b><br/>';
        });
        return s;
      }
    },
    legend: { show: false },
    grid: { left: 72, right: 60, top: 48, bottom: 52 },
    xAxis: [
      {
        type: 'value', name: '出生年份',
        nameLocation: 'center', nameGap: 32,
        nameTextStyle: { fontSize: 12, color: '#475569', fontWeight: 'bold' },
        min: 1962, max: 2026, interval: 5,
        minInterval: 1,
        axisLabel: { fontSize: 12, color: '#475569', formatter: function(v) { return Math.round(v); } },
        axisLine: { lineStyle: { color: '#cbd5e1' } },
        axisTick: { alignWithLabel: true },
        splitLine: { show: true, interval: 5, lineStyle: { color: '#e2e8f0', width: 1 } },
        minorTick: { show: true, length: 4 },
        minorSplitLine: { show: true, lineStyle: { color: '#f1f5f9', width: 0.5 } },
        axisPointer: {
          label: {
            formatter: function(v) {
              if (v == null) return '';
              if (typeof v === 'object') v = v.value;
              if (typeof v === 'string') v = v.replace(/,/g, '');
              var n = Number(v);
              return isNaN(n) ? '' : String(Math.round(n));
            }
          }
        }
      },
      {
        type: 'value', name: '高考年份',
        nameLocation: 'center', nameGap: 32,
        nameTextStyle: { fontSize: 12, color: '#b45309', fontWeight: 'bold' },
        position: 'top',
        min: 1962, max: 2026, interval: 5,
        minInterval: 1,
        axisLabel: { fontSize: 12, color: '#b45309', formatter: function(v) { return Math.round(v) + 18; } },
        axisLine: { lineStyle: { color: '#fdba74' } },
        axisTick: { alignWithLabel: true },
        splitLine: { show: false },
        axisPointer: {
          label: {
            formatter: function(v) {
              if (v == null) return '';
              if (typeof v === 'object') v = v.value;
              if (typeof v === 'string') v = v.replace(/,/g, '');
              var n = Number(v);
              return isNaN(n) ? '' : String(Math.round(n) + 18);
            }
          }
        }
      }
    ],
    yAxis: {
      type: 'value', name: '万人',
      nameLocation: 'center', nameGap: 48,
      nameTextStyle: { fontSize: 12, color: '#94a3b8' },
      axisLabel: { fontSize: 11, color: '#94a3b8' },
      splitLine: { lineStyle: { color: '#e2e8f0', type: 'dashed' } }
    },
    series: [
      {
        name: '出生人口', type: 'line', data: birthData,
        symbol: 'circle', symbolSize: 4,
        lineStyle: { color: '#3b82f6', width: 2.5 },
        itemStyle: { color: '#3b82f6', borderColor: '#fff', borderWidth: 1 }
      },
      {
        name: '高考人数（实际）', type: 'line', data: gkActual,
        symbol: 'diamond', symbolSize: 5,
        lineStyle: { color: '#ef4444', width: 2.5 },
        itemStyle: { color: '#ef4444', borderColor: '#fff', borderWidth: 1 }
      },
      {
        name: '高考人数（预测）', type: 'line', data: gkPred,
        symbol: 'diamond', symbolSize: 5,
        lineStyle: { color: '#ef4444', width: 2.5, type: 'dashed' },
        itemStyle: { color: '#ef4444', borderColor: '#fff', borderWidth: 1 }
      }
    ]
  };
}
