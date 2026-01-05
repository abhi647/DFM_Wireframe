const fs = require('fs');
const path = require('path');

// Load source data
const sourceData = require('../../product-plan/sections/cfa-performance/data.json');

const outputDir = path.join(__dirname, '../lib/data/mock/cfa-performance');

// Helper to scale numeric values
function scaleValue(value, factor) {
  if (typeof value === 'number') {
    return Math.round(value * factor * 100) / 100;
  }
  return value;
}

// Helper to scale trend arrays
function scaleTrend(trend, factor, points) {
  if (!trend || !Array.isArray(trend)) return trend;
  const scaledTrend = trend.map(val => scaleValue(val, factor));
  return scaledTrend.slice(-points);
}

// Helper to recursively scale an object
function scaleObject(obj, factor, trendPoints) {
  if (Array.isArray(obj)) {
    return obj.map(item => scaleObject(item, factor, trendPoints));
  }

  if (obj && typeof obj === 'object') {
    const scaled = {};
    for (const [key, value] of Object.entries(obj)) {
      // Don't scale targets, status, IDs, names, dates, percentages that should stay as-is
      if (key === 'target' || key === 'status' || key === 'norm' ||
          key.includes('Id') || key.includes('Name') || key.includes('Date') ||
          key === 'onTime' || key === 'sku' || key === 'customer' || key === 'channel' ||
          key === 'shelfLifeDays' || key === 'code' || key === 'title' || key === 'unit' || key === 'period') {
        scaled[key] = value;
      } else if (key === 'trend') {
        scaled[key] = scaleTrend(value, factor, trendPoints);
      } else if (typeof value === 'number') {
        scaled[key] = scaleValue(value, factor);
      } else {
        scaled[key] = scaleObject(value, factor, trendPoints);
      }
    }
    return scaled;
  }

  return obj;
}

// Create master-data.json
function createMasterData() {
  const masterData = {
    cfas: sourceData.cfas.map(cfa => ({
      id: cfa.id,
      name: cfa.name,
      location: cfa.location,
      capacity: cfa.capacity,
      channelType: 'Mixed', // Default to Mixed
      status: 'active' // Change from operational
    })),
    customers: sourceData.customers,
    orders: sourceData.orders,
    skus: sourceData.skus.map(sku => ({
      ...sku,
      unitOfMeasure: 'cases' // Add required field
    }))
  };

  fs.writeFileSync(
    path.join(outputDir, 'master-data.json'),
    JSON.stringify(masterData, null, 2)
  );
  console.log('✓ Created master-data.json');
}

// Create mtd.json (baseline - 100%)
function createMTDData() {
  const mtdData = sourceData.kpiMetrics;

  fs.writeFileSync(
    path.join(outputDir, 'mtd.json'),
    JSON.stringify(mtdData, null, 2)
  );
  console.log('✓ Created mtd.json (100% baseline)');
}

// Create today.json (40% scaled, 6 trend points)
function createTodayData() {
  const todayData = scaleObject(sourceData.kpiMetrics, 0.4, 6);

  fs.writeFileSync(
    path.join(outputDir, 'today.json'),
    JSON.stringify(todayData, null, 2)
  );
  console.log('✓ Created today.json (40% scaled, 6 trend points)');
}

// Create last7days.json (23% scaled, 7 trend points)
function createLast7DaysData() {
  const last7DaysData = scaleObject(sourceData.kpiMetrics, 0.23, 7);

  fs.writeFileSync(
    path.join(outputDir, 'last7days.json'),
    JSON.stringify(last7DaysData, null, 2)
  );
  console.log('✓ Created last7days.json (23% scaled, 7 trend points)');
}

// Create last30days.json (100% with 30 trend points)
function createLast30DaysData() {
  // Start with MTD data
  const last30DaysData = JSON.parse(JSON.stringify(sourceData.kpiMetrics));

  // Extend trend arrays to 30 points by interpolating
  function extendTrend(obj) {
    if (Array.isArray(obj)) {
      return obj.map(item => extendTrend(item));
    }

    if (obj && typeof obj === 'object') {
      const extended = {};
      for (const [key, value] of Object.entries(obj)) {
        if (key === 'trend' && Array.isArray(value) && value.length > 0) {
          // Interpolate from 7 points to 30 points
          const newTrend = [];
          for (let i = 0; i < 30; i++) {
            const position = (i / 29) * (value.length - 1);
            const index = Math.floor(position);
            const fraction = position - index;

            if (index >= value.length - 1) {
              newTrend.push(value[value.length - 1]);
            } else {
              const interpolated = value[index] * (1 - fraction) + value[index + 1] * fraction;
              newTrend.push(Math.round(interpolated * 100) / 100);
            }
          }
          extended[key] = newTrend;
        } else {
          extended[key] = extendTrend(value);
        }
      }
      return extended;
    }

    return obj;
  }

  const extendedData = extendTrend(last30DaysData);

  fs.writeFileSync(
    path.join(outputDir, 'last30days.json'),
    JSON.stringify(extendedData, null, 2)
  );
  console.log('✓ Created last30days.json (100% with 30 trend points)');
}

// Run all generators
console.log('\nGenerating CFA Performance mock data...\n');
createMasterData();
createMTDData();
createTodayData();
createLast7DaysData();
createLast30DaysData();
console.log('\n✅ All CFA Performance mock data files created successfully!\n');
