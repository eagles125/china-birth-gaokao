var gChart = null;

document.addEventListener('DOMContentLoaded', function() {
  var dom = document.getElementById('main-chart');
  if (!dom) return;
  gChart = echarts.init(dom);
  gChart.setOption(buildChartOption());
  window.addEventListener('resize', function() { gChart.resize(); });
});
