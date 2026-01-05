const fs = require('fs');
const path = require('path');

// Read the full data file
const fullData = JSON.parse(
  fs.readFileSync(
    path.join(__dirname, '../lib/data/mock/plant-performance/full-data.json'),
    'utf8'
  )
);

// Extract master data (entities without KPI metrics)
const masterData = {
  plants: fullData.plants,
  productionLines: fullData.productionLines,
  skus: fullData.skus,
  cfas: fullData.cfas,
  suppliers: fullData.suppliers
};

// Save master data
fs.writeFileSync(
  path.join(__dirname, '../lib/data/mock/plant-performance/master-data.json'),
  JSON.stringify(masterData, null, 2)
);

// Extract KPI metrics
const kpiMetrics = fullData.kpiMetrics;

// MTD - use full values
fs.writeFileSync(
  path.join(__dirname, '../lib/data/mock/plant-performance/mtd.json'),
  JSON.stringify(kpiMetrics, null, 2)
);

// Helper function to scale numeric values
function scaleValue(value, factor) {
  if (typeof value === 'number') {
    return Math.round(value * factor);
  }
  return value;
}

// Helper to scale trend array
function scaleTrend(trend, factor, points) {
  if (!Array.isArray(trend)) return trend;
  const scaled = trend.map(v => scaleValue(v, factor));
  return points ? scaled.slice(0, points) : scaled;
}

// Deep clone and scale object
function scaleObject(obj, factor, trendPoints) {
  if (Array.isArray(obj)) {
    return obj.map(item => scaleObject(item, factor, trendPoints));
  }

  if (obj && typeof obj === 'object') {
    const result = {};
    for (const [key, value] of Object.entries(obj)) {
      if (key === 'trend' && Array.isArray(value)) {
        result[key] = scaleTrend(value, factor, trendPoints);
      } else if (typeof value === 'number' && key !== 'target' && key !== 'threshold24h' && key !== 'threshold48h') {
        result[key] = scaleValue(value, factor);
      } else if (value && typeof value === 'object') {
        result[key] = scaleObject(value, factor, trendPoints);
      } else {
        result[key] = value;
      }
    }
    return result;
  }

  return obj;
}

// Today - 40% of MTD, 6 trend points
const todayData = scaleObject(JSON.parse(JSON.stringify(kpiMetrics)), 0.4, 6);
fs.writeFileSync(
  path.join(__dirname, '../lib/data/mock/plant-performance/today.json'),
  JSON.stringify(todayData, null, 2)
);

// Last 7 Days - 23% of MTD, 7 trend points
const last7DaysData = scaleObject(JSON.parse(JSON.stringify(kpiMetrics)), 0.23, 7);
fs.writeFileSync(
  path.join(__dirname, '../lib/data/mock/plant-performance/last7days.json'),
  JSON.stringify(last7DaysData, null, 2)
);

// Last 30 Days - same as MTD, 30 trend points
const last30DaysData = JSON.parse(JSON.stringify(kpiMetrics));
// Expand trends to 30 points by repeating pattern
function expandTrends(obj) {
  if (Array.isArray(obj)) {
    return obj.map(expandTrends);
  }
  if (obj && typeof obj === 'object') {
    const result = {};
    for (const [key, value] of Object.entries(obj)) {
      if (key === 'trend' && Array.isArray(value)) {
        // Repeat the pattern to get 30 points
        const pattern = value;
        const expanded = [];
        for (let i = 0; i < 30; i++) {
          expanded.push(pattern[i % pattern.length]);
        }
        result[key] = expanded;
      } else if (value && typeof value === 'object') {
        result[key] = expandTrends(value);
      } else {
        result[key] = value;
      }
    }
    return result;
  }
  return obj;
}
const last30DaysDataWithTrends = expandTrends(last30DaysData);
fs.writeFileSync(
  path.join(__dirname, '../lib/data/mock/plant-performance/last30days.json'),
  JSON.stringify(last30DaysDataWithTrends, null, 2)
);

console.log('✓ Generated all mock data files:');
console.log('  - master-data.json');
console.log('  - today.json');
console.log('  - mtd.json');
console.log('  - last7days.json');
console.log('  - last30days.json');
