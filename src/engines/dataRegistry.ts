/**
 * GIS Map – Algerian National Data Registry
 * 58 Wilayas with Multitemporal Series & Metadata
 * © 2026 Salim Slimani & GIS Map Algeria
 */

import { WilayaRecord, DataSourceMeta } from '../types';

export const ALGERIA_DATA_SOURCES: DataSourceMeta[] = [
  // 1. Official National & Sectoral Databases (Algeria)
  {
    id: 'ons-dz',
    name: 'National Office of Statistics (ONS)',
    nameAr: 'الديوان الوطني للإحصائيات (ONS)',
    organization: 'Ministry of Finance & Planning, Algeria',
    frequency: 'Annual / Quinquennial Census',
    coverage: '58 Wilayas, 1541 Communes — Demographics, Prices & Employment',
    lastUpdated: '2025-12-15',
    type: 'Real Statistics',
    category: 'national',
    presetId: 'ons-economy',
    apiUrl: 'https://www.ons.dz',
    status: 'Operational'
  },
  {
    id: 'anrh-dz',
    name: 'National Agency of Hydraulic Resources (ANRH)',
    nameAr: 'الوكالة الوطنية للموارد المائية (ANRH)',
    organization: 'Ministry of Water Resources, Algeria',
    frequency: 'Monthly Telemetry & Dam Levels',
    coverage: '81 Main Dams, 12,000+ Wells & Albian Aquifers',
    lastUpdated: '2026-02-10',
    type: 'Hydraulic Registry',
    category: 'hydrology',
    presetId: 'anrh-water',
    status: 'Curated'
  },
  {
    id: 'onm-dz',
    name: 'National Meteorological Office (ONM)',
    nameAr: 'الديوان الوطني للأرصاد الجوية (ONM)',
    organization: 'Ministry of Transport, Algeria',
    frequency: 'Daily & Decadal Synoptic Observations',
    coverage: 'National weather & rainfall telemetry stations',
    lastUpdated: '2026-02-01',
    type: 'Climate & Hydrology',
    category: 'climate_soil',
    presetId: 'nasa-power',
    status: 'Curated'
  },
  {
    id: 'dsa-dz',
    name: 'Agricultural Services Directorates (DSA)',
    nameAr: 'مديريات المصالح الفلاحية (DSA)',
    organization: 'Ministry of Agriculture & Rural Development',
    frequency: 'Seasonal Harvest & Cereal/Oasis Yield',
    coverage: 'Agricultural basins across 58 wilayas',
    lastUpdated: '2025-11-30',
    type: 'Real Statistics',
    category: 'national',
    presetId: 'worldbank-agri-dz',
    status: 'Curated'
  },
  {
    id: 'bank-algeria',
    name: 'Bank of Algeria Statistical Bulletin',
    nameAr: 'بنك الجزائر — النشرة الإحصائية النقدية',
    organization: 'Central Bank of Algeria',
    frequency: 'Quarterly Economic Series',
    coverage: 'National & regional investment, credit & inflation',
    lastUpdated: '2025-12-30',
    type: 'Real Statistics',
    category: 'national',
    presetId: 'worldbank-dz',
    status: 'Curated'
  },
  {
    id: 'msprh-dz',
    name: 'National Health Map & Hospital Registry (MSPRH)',
    nameAr: 'الخريطة الصحية الوطنية ووزارة الصحة (MSPRH)',
    organization: 'Ministry of Health, Algeria',
    frequency: 'Annual Sanitary Atlas',
    coverage: 'CHU, EPH, EHS & polyclinics across 58 wilayas',
    lastUpdated: '2026-01-20',
    type: 'Real Statistics',
    category: 'national',
    presetId: 'osm-hosp',
    status: 'Curated'
  },
  {
    id: 'craag-dgpc-dz',
    name: 'CRAAG & DGPC Natural Hazard Observatory',
    nameAr: 'مرصد الزلازل والكوارث الطبيعية (CRAAG / DGPC)',
    organization: 'CRAAG & Civil Protection Algeria',
    frequency: 'Continuous Seismic & Forest Fire Telemetry',
    coverage: 'Seismic faults, flood corridors, wildfire belts',
    lastUpdated: '2026-03-05',
    type: 'Hazard & Seismic',
    category: 'hazards',
    presetId: 'usgs-seismic-dz',
    status: 'Curated'
  },
  {
    id: 'sntf-mt-dz',
    name: 'SNTF & Ministry of Transport Corridors',
    nameAr: 'السكك الحديدية والمحاور اللوجستية (SNTF / وزارة النقل)',
    organization: 'Ministry of Transport & SNTF, Algeria',
    frequency: 'Quarterly Corridor Update',
    coverage: 'Rail trunk lines, East–West highway, ports & Saharan corridors',
    lastUpdated: '2026-02-18',
    type: 'Real Statistics',
    category: 'national',
    presetId: 'osm-rail',
    status: 'Curated'
  },
  {
    id: 'mta-dz',
    name: 'Ministry of Tourism & Handicrafts (MTA / ONT)',
    nameAr: 'وزارة السياحة والصناعة التقليدية (MTA / ONT)',
    organization: 'Ministry of Tourism and Handicrafts, Algeria',
    frequency: 'Annual Tourist Flow & Heritage Atlas',
    coverage: 'Classified hotels, UNESCO sites, Saharan & coastal poles',
    lastUpdated: '2026-03-10',
    type: 'Real Statistics',
    category: 'national',
    presetId: 'osm-tourism',
    status: 'Curated'
  },

  // 2. Earth Observation & Satellite Constellations
  {
    id: 'sentinel2-dz',
    name: 'Copernicus Sentinel-2 L2A (ESA / ASAL)',
    nameAr: 'أقمار سينتينل-2 الطيفية (NDVI والمياه والغطاء النباتي)',
    organization: 'European Space Agency (ESA) & ASAL',
    frequency: '5-Day Orbital Revisit (STAC Live)',
    coverage: '10m–20m Multispectral scenes across Algeria',
    lastUpdated: '2026-03-12',
    type: 'Satellite Feeds',
    category: 'satellite',
    presetId: 'sentinel2-dz',
    apiUrl: 'https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a',
    status: 'Operational'
  },
  {
    id: 'sentinel1-dz',
    name: 'Copernicus Sentinel-1 SAR Radar (GRD)',
    nameAr: 'أقمار سينتينل-1 الرادارية (الفيضانات ورطوبة التربة)',
    organization: 'European Space Agency (ESA) / Copernicus',
    frequency: '6–12 Day C-Band SAR Orbit',
    coverage: 'All-weather flood extent, soil moisture & ground deformation',
    lastUpdated: '2026-03-12',
    type: 'Satellite Feeds',
    category: 'satellite',
    presetId: 'sentinel1-dz',
    apiUrl: 'https://earth-search.aws.element84.com/v1/collections/sentinel-1-grd',
    status: 'Operational'
  },
  {
    id: 'landsat-dz',
    name: 'USGS / NASA Landsat 8 & 9 (Collection-2 L2)',
    nameAr: 'أقمار لاندسات 8 و9 (الحراري والانعكاس الأرضي)',
    organization: 'USGS & NASA Earth Science',
    frequency: '8-Day Combined Thermal & Optical Revisit',
    coverage: '30m optical + 100m Land Surface Temperature (LST)',
    lastUpdated: '2026-03-12',
    type: 'Satellite Feeds',
    category: 'satellite',
    presetId: 'landsat-dz',
    apiUrl: 'https://earth-search.aws.element84.com/v1/collections/landsat-c2-l2',
    status: 'Operational'
  },
  {
    id: 'copernicus-dem-dz',
    name: 'Copernicus DEM GLO-30 (30m Elevation Model)',
    nameAr: 'نموذج الارتفاعات الرقمي العالمي (Copernicus DEM 30m)',
    organization: 'ESA Copernicus & Airbus',
    frequency: '30m High-Resolution Relief Tiles',
    coverage: 'Tell Atlas, High-Plateaus watersheds & Hoggar relief',
    lastUpdated: '2026-03-10',
    type: 'Satellite Feeds',
    category: 'satellite',
    presetId: 'copdem-dz',
    apiUrl: 'https://earth-search.aws.element84.com/v1/collections/cop-dem-glo-30',
    status: 'Operational'
  },
  {
    id: 'modis-viirs-dz',
    name: 'NASA EOSDIS GIBS (MODIS NDVI, LST & VIIRS Black Marble)',
    nameAr: 'ناسا GIBS — الغطاء النباتي MODIS والحرارة والإضاءة الليلية VIIRS',
    organization: 'NASA Earth Observing System (EOSDIS)',
    frequency: 'Daily / 8-Day WMTS Tile Feeds',
    coverage: 'NDVI, Land Surface Temp & Nighttime Urban Lights',
    lastUpdated: '2026-03-15',
    type: 'Satellite Feeds',
    category: 'satellite',
    presetId: 'nasa-eonet',
    apiUrl: 'https://gibs.earthdata.nasa.gov',
    status: 'Operational'
  },
  {
    id: 'nasa-power-dz',
    name: 'NASA POWER Agro-Climatology & Solar Radiation',
    nameAr: 'ناسا باور (NASA POWER) — الإشعاع الشمسي والأمطار الفضائية',
    organization: 'NASA Langley Research Center',
    frequency: 'Climatology & Daily Grid API',
    coverage: 'Surface solar irradiance (kWh/m²) & precipitation across Algeria',
    lastUpdated: '2026-03-12',
    type: 'Climate & Hydrology',
    category: 'climate_soil',
    presetId: 'nasa-power-sahara',
    apiUrl: 'https://power.larc.nasa.gov',
    status: 'Operational'
  },

  // 3. Spatial Boundaries & Open Vector GIS Databases
  {
    id: 'gadm-dz',
    name: 'GADM v4.1 — Global Administrative Areas (Algeria ADM1)',
    nameAr: 'قاعدة GADM v4.1 — الحدود الإدارية والمضلعات الجغرافية للجزائر',
    organization: 'UC Davis / GADM Spatial Database',
    frequency: 'Official Release v4.1 (GeoJSON Polygons)',
    coverage: 'All Algerian provinces administrative boundary polygons',
    lastUpdated: '2026-01-15',
    type: 'Open Geospatial',
    category: 'boundaries',
    presetId: 'gadm-dz',
    apiUrl: 'https://geodata.ucdavis.edu/gadm/gadm4.1/json/gadm41_DZA_1.json',
    status: 'Operational'
  },
  {
    id: 'geoboundaries-adm1-dz',
    name: 'geoBoundaries DZA ADM1 (Wilayas Polygons)',
    nameAr: 'قاعدة geoBoundaries — حدود الولايات الجزائرية (ADM1)',
    organization: 'William & Mary geoLab (Open Boundaries)',
    frequency: 'Open CC-BY Release',
    coverage: 'Standardized GeoJSON administrative boundaries (Level 1)',
    lastUpdated: '2026-02-20',
    type: 'Open Geospatial',
    category: 'boundaries',
    presetId: 'geoboundaries-adm1',
    apiUrl: 'https://www.geoboundaries.org/api/current/gbOpen/DZA/ADM1/',
    status: 'Operational'
  },
  {
    id: 'geoboundaries-adm2-dz',
    name: 'geoBoundaries DZA ADM2 (Daïras / Communes Polygons)',
    nameAr: 'قاعدة geoBoundaries — حدود الدوائر والبلديات الجزائرية (ADM2)',
    organization: 'William & Mary geoLab (Open Boundaries)',
    frequency: 'Open CC-BY Release',
    coverage: 'Sub-wilaya administrative polygons across Algeria',
    lastUpdated: '2026-02-20',
    type: 'Open Geospatial',
    category: 'boundaries',
    presetId: 'geoboundaries-adm2',
    apiUrl: 'https://www.geoboundaries.org/api/current/gbOpen/DZA/ADM2/',
    status: 'Operational'
  },
  {
    id: 'osm-dz',
    name: 'OpenStreetMap & Overpass GIS Query Engine',
    nameAr: 'أوبن ستريت ماب (OSM / Overpass) — السدود والسكك والمستشفيات والسياحة',
    organization: 'OpenStreetMap Foundation & Overpass API',
    frequency: 'Real-Time Vector Updates',
    coverage: 'Dams, Hospitals, SNTF Rail, Heritage Monuments & Roads',
    lastUpdated: '2026-03-15',
    type: 'Open Geospatial',
    category: 'boundaries',
    presetId: 'osm-dams',
    apiUrl: 'https://overpass-api.de',
    status: 'Operational'
  },
  {
    id: 'natural-earth',
    name: 'Natural Earth Vector GIS (Ports, Airports, Rivers, Borders)',
    nameAr: 'قاعدة Natural Earth العالمية — الموانئ والمطارات والأنهار والحدود',
    organization: 'NACIS / Natural Earth Public Domain',
    frequency: 'Cartographic GIS Scales 1:10m / 1:50m',
    coverage: 'Maritime ports, international airports, hydrography & coastlines',
    lastUpdated: '2026-01-10',
    type: 'Global GIS Portal',
    category: 'boundaries',
    presetId: 'ne-ports',
    apiUrl: 'https://www.naturalearthdata.com',
    status: 'Operational'
  },

  // 4. Global Hydrology, Climate, Soil & Elevation GIS Databases
  {
    id: 'glofas-flood',
    name: 'Copernicus GloFAS Global Flood & River Discharge API',
    nameAr: 'نظام GloFAS الأوروبي — رصد تدفق الأودية ومخاطر الفيضانات',
    organization: 'Copernicus CEMS / ECMWF & Open-Meteo',
    frequency: 'Daily Ensemble Hydrological Forecast',
    coverage: 'Major Algerian basins (Chelif, Seybouse, Soummam, Rhumel)',
    lastUpdated: '2026-03-15',
    type: 'Climate & Hydrology',
    category: 'hydrology',
    presetId: 'glofas-chlef',
    apiUrl: 'https://flood-api.open-meteo.com',
    status: 'Operational'
  },
  {
    id: 'hydrosheds-aquastat',
    name: 'HydroSHEDS Basins & FAO AQUASTAT / World Bank Water',
    nameAr: 'قاعدة HydroSHEDS وFAO AQUASTAT — الأحواض المائية والمياه المتجددة',
    organization: 'WWF HydroSHEDS, FAO AQUASTAT & World Bank',
    frequency: 'Annual Basin & Freshwater Stress Indices',
    coverage: 'Watershed delineation & per-capita renewable water metrics',
    lastUpdated: '2026-02-12',
    type: 'Hydraulic Registry',
    category: 'hydrology',
    presetId: 'worldbank-water-dz',
    apiUrl: 'https://data.apps.fao.org/aquastat',
    status: 'Operational'
  },
  {
    id: 'openmeteo-dz',
    name: 'Open-Meteo High-Res Weather, ET0 & Digital Elevation API',
    nameAr: 'قاعدة Open-Meteo — التبخر-النتح الزراعي ET0 والارتفاعات الرقمية',
    organization: 'Open-Meteo (ECMWF / Copernicus / SRTM)',
    frequency: 'Hourly & Daily Gridded Models',
    coverage: '58 wilayas elevation (SRTM/DEM), temperature, rain & ET0',
    lastUpdated: '2026-03-15',
    type: 'Climate & Hydrology',
    category: 'climate_soil',
    presetId: 'openmeteo-forecast',
    apiUrl: 'https://api.open-meteo.com',
    status: 'Operational'
  },
  {
    id: 'soilgrids-isric',
    name: 'ISRIC SoilGrids 2.0 & FAO Global Land/Forest Cover',
    nameAr: 'قاعدة التربة والغابات العالمية (ISRIC SoilGrids & World Bank Forest)',
    organization: 'ISRIC World Soil Information & FAO / World Bank',
    frequency: '250m Spatial Soil Grids + Annual Forest Series',
    coverage: 'Soil organic carbon, clay/sand texture & Algerian forest cover %',
    lastUpdated: '2026-02-28',
    type: 'Climate & Hydrology',
    category: 'climate_soil',
    presetId: 'worldbank-forest-dz',
    apiUrl: 'https://soilgrids.org',
    status: 'Operational'
  },

  // 5. Hazards, Seismology, Humanitarian & Biodiversity GIS Databases
  {
    id: 'usgs-seismic',
    name: 'USGS NEIC Earthquake Catalog (GeoJSON Live Feed)',
    nameAr: 'هيئة المسح الجيولوجي الأمريكية (USGS) — كتالوج الزلازل الحي',
    organization: 'U.S. Geological Survey (USGS)',
    frequency: 'Real-Time GeoJSON Telemetry',
    coverage: 'Tell Atlas & Maghreb seismic activity (Lat 19°–38°N)',
    lastUpdated: '2026-03-15',
    type: 'Hazard & Seismic',
    category: 'hazards',
    presetId: 'usgs-seismic-dz',
    apiUrl: 'https://earthquake.usgs.gov',
    status: 'Operational'
  },
  {
    id: 'emsc-seismic',
    name: 'EMSC-CSEM Euro-Mediterranean Seismological Portal',
    nameAr: 'المركز الأورو-متوسطي لرصد الزلازل (EMSC-CSEM)',
    organization: 'European-Mediterranean Seismological Centre',
    frequency: 'Real-Time Mediterranean Seismic Feed',
    coverage: 'Northern Algeria, Alboran Sea & Tell Atlas fault zones',
    lastUpdated: '2026-03-15',
    type: 'Hazard & Seismic',
    category: 'hazards',
    presetId: 'emsc-seismic-dz',
    apiUrl: 'https://www.seismicportal.eu',
    status: 'Operational'
  },
  {
    id: 'hdx-ocha',
    name: 'UN OCHA HDX — Humanitarian & Spatial Datasets (Algeria)',
    nameAr: 'بوابة الأمم المتحدة (UN OCHA HDX) — حزم البيانات المكانية للجزائر',
    organization: 'United Nations OCHA Centre for Humanitarian Data',
    frequency: 'Continuous CKAN Open Repository',
    coverage: '280+ Algeria COD-AB boundaries, health, displacement & climate datasets',
    lastUpdated: '2026-03-14',
    type: 'Global GIS Portal',
    category: 'hazards',
    presetId: 'hdx-algeria',
    apiUrl: 'https://data.humdata.org/group/dza',
    status: 'Operational'
  },
  {
    id: 'gbif-biodiversity',
    name: 'GBIF Global Biodiversity & Ecosystems Atlas (Algeria DZ)',
    nameAr: 'شبكة التنوع البيولوجي العالمية (GBIF) — الموارد الحيوية والغابية بالجزائر',
    organization: 'Global Biodiversity Information Facility',
    frequency: 'Continuous Georeferenced Occurrences',
    coverage: '426,000+ georeferenced flora, fauna & Saharan species in Algeria',
    lastUpdated: '2026-03-14',
    type: 'Global GIS Portal',
    category: 'hazards',
    presetId: 'gbif-dz',
    apiUrl: 'https://www.gbif.org/country/DZ/summary',
    status: 'Operational'
  },
  {
    id: 'worldbank-dz',
    name: 'World Bank Open Geospatial & Macro Indicators API',
    nameAr: 'قاعدة بيانات البنك الدولي (World Bank API) — مؤشرات التنمية للجزائر',
    organization: 'The World Bank Group',
    frequency: 'Annual Official Time-Series REST API',
    coverage: 'Population, Agriculture %, Forests %, Urbanization & Water Stress',
    lastUpdated: '2026-02-25',
    type: 'Global GIS Portal',
    category: 'national',
    presetId: 'worldbank-dz',
    apiUrl: 'https://data.worldbank.org/country/algeria',
    status: 'Operational'
  }
];

// Helper to synthesize realistic, wilaya-specific 2018-2025 historical data based on 2026 base
function generateHistory(
  baseVal: number,
  trendSlope: number,
  noiseStd: number,
  phaseSeed: number = 1,
  count: number = 8
): number[] {
  const result: number[] = [];
  for (let i = 0; i < count; i++) {
    const yearsAgo = count - 1 - i;
    const harmonic = Math.sin((i + 1) * (1.25 + (phaseSeed % 5) * 0.19) + phaseSeed) * noiseStd;
    const value = baseVal - (yearsAgo * trendSlope) + harmonic;
    result.push(Math.round(value * 10) / 10);
  }
  return result;
}

const RAIL_WILAYAS = new Set([2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 34, 35, 36, 37, 41, 42, 43, 44, 45, 46, 48, 55]);
const SEISMIC_HIGH = new Set([2, 6, 9, 10, 15, 16, 18, 19, 21, 23, 24, 25, 29, 34, 35, 42, 43, 44, 48]);
const SEISMIC_MOD = new Set([4, 5, 12, 13, 14, 22, 26, 27, 31, 36, 38, 40, 41, 46]);
const WILDFIRE_HIGH = new Set([5, 6, 9, 10, 15, 18, 21, 24, 26, 35, 36, 40, 41, 42, 44]);
const PORT_HUBS = new Set([6, 13, 16, 18, 21, 23, 27, 31, 35, 42, 46]);
const CHU_HUBS = new Set([5, 6, 7, 9, 13, 15, 16, 19, 22, 23, 25, 30, 31, 35]);
const UNESCO_HERITAGE_WILAYAS = new Set([5, 11, 16, 19, 28, 42, 47, 56]);
const SAHARAN_ECO_TOURISM = new Set([1, 3, 7, 8, 11, 30, 33, 37, 39, 47, 49, 52, 55, 56]);
const COASTAL_THERMAL_POLES = new Set([2, 6, 13, 15, 16, 18, 21, 23, 24, 25, 27, 31, 35, 36, 40, 42, 46]);

export const INITIAL_WILAYAS: WilayaRecord[] = [
  {num:1, n:"أدرار", en:"Adrar", lat:27.87, lon:-0.29, region:'Sahara', pop:500, price:35000, flood:0.05, soil:30, rain:30, ndvi:0.12, dams:0, wells:950, waterDef:-42, markets:8, coverage:38, energy:65, roads:60, labor:40, industry:45},
  {num:2, n:"الشلف", en:"Chlef", lat:36.16, lon:1.33, region:'North-West', pop:1150, price:72000, flood:0.40, soil:78, rain:400, ndvi:0.50, dams:4, wells:620, waterDef:-11, markets:26, coverage:70, energy:76, roads:84, labor:68, industry:62},
  {num:3, n:"الأغواط", en:"Laghouat", lat:33.80, lon:2.87, region:'High-Plateaus', pop:600, price:52000, flood:0.10, soil:52, rain:180, ndvi:0.26, dams:1, wells:600, waterDef:-25, markets:13, coverage:58, energy:72, roads:76, labor:52, industry:52},
  {num:4, n:"أم البواقي", en:"Oum El Bouaghi", lat:35.87, lon:7.11, region:'High-Plateaus', pop:750, price:48000, flood:0.08, soil:72, rain:380, ndvi:0.42, dams:2, wells:500, waterDef:-12, markets:16, coverage:62, energy:68, roads:76, labor:55, industry:48},
  {num:5, n:"باتنة", en:"Batna", lat:35.55, lon:6.17, region:'High-Plateaus', pop:1300, price:62000, flood:0.14, soil:68, rain:320, ndvi:0.40, dams:3, wells:750, waterDef:-16, markets:24, coverage:64, energy:73, roads:79, labor:63, industry:56},
  {num:6, n:"بجاية", en:"Bejaia", lat:36.75, lon:5.08, region:'North-Center', pop:950, price:98000, flood:0.55, soil:58, rain:900, ndvi:0.68, dams:1, wells:180, waterDef:5, markets:24, coverage:70, energy:70, roads:72, labor:65, industry:50},
  {num:7, n:"بسكرة", en:"Biskra", lat:34.85, lon:5.72, region:'Sahara', pop:900, price:65000, flood:0.20, soil:55, rain:150, ndvi:0.30, dams:2, wells:1200, waterDef:-22, markets:20, coverage:65, energy:78, roads:82, labor:60, industry:58},
  {num:8, n:"بشار", en:"Bechar", lat:31.61, lon:-2.22, region:'Sahara', pop:350, price:38000, flood:0.10, soil:34, rain:110, ndvi:0.16, dams:2, wells:500, waterDef:-33, markets:7, coverage:45, energy:62, roads:65, labor:42, industry:40},
  {num:9, n:"البليدة", en:"Blida", lat:36.47, lon:2.83, region:'North-Center', pop:1200, price:135000, flood:0.50, soil:88, rain:600, ndvi:0.60, dams:2, wells:550, waterDef:-8, markets:30, coverage:80, energy:82, roads:90, labor:75, industry:68},
  {num:10, n:"البويرة", en:"Bouira", lat:36.37, lon:3.90, region:'North-Center', pop:800, price:62000, flood:0.30, soil:68, rain:650, ndvi:0.58, dams:2, wells:300, waterDef:-4, markets:18, coverage:66, energy:70, roads:76, labor:58, industry:52},
  {num:11, n:"تمنراست", en:"Tamanrasset", lat:22.78, lon:5.52, region:'Sahara', pop:250, price:30000, flood:0.08, soil:28, rain:40, ndvi:0.10, dams:0, wells:400, waterDef:-38, markets:5, coverage:30, energy:55, roads:50, labor:35, industry:30},
  {num:12, n:"تبسة", en:"Tebessa", lat:35.40, lon:8.12, region:'High-Plateaus', pop:750, price:45000, flood:0.10, soil:62, rain:350, ndvi:0.40, dams:2, wells:450, waterDef:-14, markets:15, coverage:60, energy:66, roads:72, labor:52, industry:50},
  {num:13, n:"تلمسان", en:"Tlemcen", lat:34.88, lon:-1.31, region:'North-West', pop:1050, price:88000, flood:0.12, soil:74, rain:450, ndvi:0.48, dams:5, wells:480, waterDef:-6, markets:32, coverage:74, energy:75, roads:80, labor:70, industry:55},
  {num:14, n:"تيارت", en:"Tiaret", lat:35.37, lon:1.32, region:'High-Plateaus', pop:1000, price:54000, flood:0.10, soil:76, rain:350, ndvi:0.44, dams:3, wells:650, waterDef:-14, markets:22, coverage:62, energy:70, roads:78, labor:62, industry:55},
  {num:15, n:"تيزي وزو", en:"Tizi Ouzou", lat:36.72, lon:4.05, region:'North-Center', pop:1150, price:85000, flood:0.32, soil:60, rain:800, ndvi:0.62, dams:2, wells:260, waterDef:-2, markets:28, coverage:68, energy:72, roads:74, labor:66, industry:48},
  {num:16, n:"الجزائر", en:"Algiers", lat:36.75, lon:3.06, region:'North-Center', pop:3354, price:185000, flood:0.35, soil:55, rain:650, ndvi:0.42, dams:0, wells:120, waterDef:-5, markets:88, coverage:95, energy:95, roads:98, labor:90, industry:85},
  {num:17, n:"الجلفة", en:"Djelfa", lat:34.67, lon:2.77, region:'High-Plateaus', pop:1400, price:48000, flood:0.08, soil:60, rain:280, ndvi:0.32, dams:2, wells:800, waterDef:-20, markets:18, coverage:52, energy:68, roads:74, labor:58, industry:48},
  {num:18, n:"جيجل", en:"Jijel", lat:36.81, lon:5.77, region:'North-East', pop:650, price:70000, flood:0.48, soil:56, rain:950, ndvi:0.70, dams:1, wells:150, waterDef:8, markets:15, coverage:66, energy:68, roads:70, labor:55, industry:42},
  {num:19, n:"سطيف", en:"Setif", lat:36.19, lon:5.41, region:'High-Plateaus', pop:1800, price:95000, flood:0.15, soil:82, rain:450, ndvi:0.55, dams:3, wells:900, waterDef:-12, markets:48, coverage:78, energy:80, roads:88, labor:82, industry:70},
  {num:20, n:"سعيدة", en:"Saida", lat:34.83, lon:0.15, region:'High-Plateaus', pop:380, price:52000, flood:0.08, soil:66, rain:380, ndvi:0.42, dams:2, wells:280, waterDef:-10, markets:10, coverage:60, energy:64, roads:70, labor:48, industry:45},
  {num:21, n:"سكيكدة", en:"Skikda", lat:36.88, lon:6.91, region:'North-East', pop:1000, price:88000, flood:0.35, soil:60, rain:750, ndvi:0.60, dams:3, wells:220, waterDef:-2, markets:24, coverage:72, energy:88, roads:82, labor:66, industry:78},
  {num:22, n:"سيدي بلعباس", en:"Sidi Bel Abbes", lat:35.19, lon:-0.63, region:'North-West', pop:700, price:68000, flood:0.12, soil:72, rain:380, ndvi:0.46, dams:3, wells:520, waterDef:-13, markets:19, coverage:66, energy:71, roads:81, labor:60, industry:57},
  {num:23, n:"عنابة", en:"Annaba", lat:36.90, lon:7.76, region:'North-East', pop:700, price:105000, flood:0.45, soil:62, rain:680, ndvi:0.52, dams:2, wells:210, waterDef:-4, markets:22, coverage:86, energy:88, roads:85, labor:70, industry:78},
  {num:24, n:"قالمة", en:"Guelma", lat:36.46, lon:7.43, region:'North-East', pop:550, price:55000, flood:0.25, soil:74, rain:600, ndvi:0.55, dams:2, wells:240, waterDef:-5, markets:13, coverage:64, energy:66, roads:74, labor:52, industry:48},
  {num:25, n:"قسنطينة", en:"Constantine", lat:36.36, lon:6.61, region:'North-East', pop:1100, price:110000, flood:0.28, soil:70, rain:520, ndvi:0.50, dams:2, wells:420, waterDef:-10, markets:35, coverage:82, energy:85, roads:90, labor:80, industry:72},
  {num:26, n:"المدية", en:"Medea", lat:36.26, lon:2.75, region:'North-Center', pop:850, price:58000, flood:0.15, soil:70, rain:550, ndvi:0.52, dams:3, wells:350, waterDef:-6, markets:19, coverage:62, energy:68, roads:76, labor:56, industry:50},
  {num:27, n:"مستغانم", en:"Mostaganem", lat:35.93, lon:0.09, region:'North-West', pop:850, price:78000, flood:0.22, soil:80, rain:420, ndvi:0.52, dams:3, wells:500, waterDef:-9, markets:20, coverage:72, energy:74, roads:80, labor:64, industry:60},
  {num:28, n:"المسيلة", en:"M'Sila", lat:35.71, lon:4.55, region:'High-Plateaus', pop:1150, price:42000, flood:0.10, soil:58, rain:250, ndvi:0.30, dams:2, wells:700, waterDef:-20, markets:17, coverage:55, energy:66, roads:72, labor:55, industry:46},
  {num:29, n:"معسكر", en:"Mascara", lat:35.40, lon:0.14, region:'North-West', pop:850, price:50000, flood:0.12, soil:72, rain:400, ndvi:0.45, dams:3, wells:450, waterDef:-11, markets:18, coverage:62, energy:68, roads:76, labor:56, industry:52},
  {num:30, n:"ورقلة", en:"Ouargla", lat:31.95, lon:5.33, region:'Sahara', pop:650, price:55000, flood:0.05, soil:35, rain:60, ndvi:0.18, dams:0, wells:1100, waterDef:-35, markets:14, coverage:55, energy:85, roads:75, labor:55, industry:75},
  {num:31, n:"وهران", en:"Oran", lat:35.70, lon:-0.64, region:'North-West', pop:1750, price:145000, flood:0.25, soil:60, rain:380, ndvi:0.38, dams:2, wells:340, waterDef:-18, markets:52, coverage:88, energy:90, roads:92, labor:85, industry:80},
  {num:32, n:"البيض", en:"El Bayadh", lat:33.68, lon:1.02, region:'High-Plateaus', pop:300, price:38000, flood:0.06, soil:45, rain:250, ndvi:0.24, dams:1, wells:350, waterDef:-18, markets:7, coverage:48, energy:60, roads:66, labor:40, industry:38},
  {num:33, n:"إليزي", en:"Illizi", lat:26.51, lon:8.47, region:'Sahara', pop:60, price:28000, flood:0.04, soil:25, rain:25, ndvi:0.08, dams:0, wells:120, waterDef:-30, markets:2, coverage:30, energy:55, roads:45, labor:25, industry:55},
  {num:34, n:"برج بوعريريج", en:"Bordj Bou Arreridj", lat:36.07, lon:4.77, region:'High-Plateaus', pop:700, price:60000, flood:0.12, soil:70, rain:400, ndvi:0.46, dams:2, wells:380, waterDef:-10, markets:16, coverage:64, energy:72, roads:80, labor:58, industry:60},
  {num:35, n:"بومرداس", en:"Boumerdes", lat:36.77, lon:3.48, region:'North-Center', pop:900, price:105000, flood:0.30, soil:66, rain:700, ndvi:0.58, dams:2, wells:260, waterDef:-3, markets:22, coverage:74, energy:78, roads:86, labor:62, industry:66},
  {num:36, n:"الطارف", en:"El Tarf", lat:36.77, lon:8.31, region:'North-East', pop:450, price:52000, flood:0.40, soil:60, rain:800, ndvi:0.62, dams:2, wells:180, waterDef:2, markets:11, coverage:62, energy:64, roads:70, labor:48, industry:44},
  {num:37, n:"تندوف", en:"Tindouf", lat:27.67, lon:-8.15, region:'Sahara', pop:180, price:30000, flood:0.05, soil:28, rain:50, ndvi:0.10, dams:0, wells:200, waterDef:-32, markets:4, coverage:35, energy:55, roads:50, labor:30, industry:35},
  {num:38, n:"تيسمسيلت", en:"Tissemsilt", lat:35.61, lon:1.81, region:'High-Plateaus', pop:350, price:42000, flood:0.10, soil:64, rain:420, ndvi:0.44, dams:2, wells:250, waterDef:-9, markets:9, coverage:58, energy:62, roads:70, labor:45, industry:42},
  {num:39, n:"الوادي", en:"El Oued", lat:33.37, lon:6.86, region:'Sahara', pop:800, price:45000, flood:0.06, soil:42, rain:90, ndvi:0.24, dams:0, wells:1300, waterDef:-30, markets:16, coverage:60, energy:74, roads:76, labor:56, industry:54},
  {num:40, n:"خنشلة", en:"Khenchela", lat:35.43, lon:7.14, region:'High-Plateaus', pop:450, price:40000, flood:0.10, soil:62, rain:400, ndvi:0.42, dams:2, wells:300, waterDef:-12, markets:10, coverage:58, energy:62, roads:70, labor:46, industry:42},
  {num:41, n:"سوق أهراس", en:"Souk Ahras", lat:36.28, lon:7.95, region:'North-East', pop:500, price:45000, flood:0.18, soil:68, rain:550, ndvi:0.50, dams:2, wells:220, waterDef:-6, markets:11, coverage:60, energy:62, roads:72, labor:48, industry:44},
  {num:42, n:"تيبازة", en:"Tipaza", lat:36.59, lon:2.45, region:'North-Center', pop:650, price:95000, flood:0.25, soil:64, rain:600, ndvi:0.55, dams:2, wells:240, waterDef:-4, markets:15, coverage:68, energy:70, roads:78, labor:52, industry:52},
  {num:43, n:"ميلة", en:"Mila", lat:36.45, lon:6.26, region:'North-East', pop:850, price:48000, flood:0.28, soil:72, rain:550, ndvi:0.52, dams:3, wells:350, waterDef:-7, markets:17, coverage:60, energy:66, roads:74, labor:55, industry:50},
  {num:44, n:"عين الدفلى", en:"Ain Defla", lat:36.26, lon:1.97, region:'North-Center', pop:900, price:52000, flood:0.30, soil:74, rain:500, ndvi:0.50, dams:3, wells:400, waterDef:-8, markets:18, coverage:60, energy:66, roads:76, labor:56, industry:50},
  {num:45, n:"النعامة", en:"Naama", lat:33.27, lon:-0.31, region:'High-Plateaus', pop:250, price:36000, flood:0.06, soil:48, rain:220, ndvi:0.26, dams:1, wells:300, waterDef:-20, markets:6, coverage:48, energy:60, roads:64, labor:38, industry:36},
  {num:46, n:"عين تموشنت", en:"Ain Temouchent", lat:35.30, lon:-1.14, region:'North-West', pop:450, price:60000, flood:0.10, soil:70, rain:400, ndvi:0.46, dams:2, wells:260, waterDef:-9, markets:11, coverage:64, energy:66, roads:74, labor:48, industry:48},
  {num:47, n:"غرداية", en:"Ghardaia", lat:32.48, lon:3.67, region:'Sahara', pop:450, price:60000, flood:0.30, soil:40, rain:80, ndvi:0.20, dams:1, wells:700, waterDef:-28, markets:12, coverage:60, energy:80, roads:78, labor:50, industry:60},
  {num:48, n:"غليزان", en:"Relizane", lat:35.74, lon:0.56, region:'North-West', pop:800, price:50000, flood:0.20, soil:74, rain:400, ndvi:0.46, dams:3, wells:420, waterDef:-10, markets:17, coverage:60, energy:66, roads:76, labor:54, industry:52},
  {num:49, n:"تيميمون", en:"Timimoun", lat:29.26, lon:0.23, region:'Sahara', pop:130, price:30000, flood:0.04, soil:30, rain:40, ndvi:0.12, dams:0, wells:250, waterDef:-35, markets:3, coverage:35, energy:55, roads:52, labor:30, industry:32},
  {num:50, n:"برج باجي مختار", en:"Bordj Badji Mokhtar", lat:21.33, lon:0.95, region:'Sahara', pop:20, price:22000, flood:0.03, soil:22, rain:30, ndvi:0.06, dams:0, wells:60, waterDef:-36, markets:1, coverage:22, energy:45, roads:35, labor:15, industry:22},
  {num:51, n:"أولاد جلال", en:"Ouled Djellal", lat:34.42, lon:5.07, region:'Sahara', pop:220, price:38000, flood:0.06, soil:48, rain:150, ndvi:0.24, dams:0, wells:350, waterDef:-24, markets:5, coverage:50, energy:62, roads:68, labor:36, industry:38},
  {num:52, n:"بني عباس", en:"Beni Abbes", lat:30.13, lon:-2.17, region:'Sahara', pop:70, price:28000, flood:0.05, soil:30, rain:70, ndvi:0.12, dams:1, wells:150, waterDef:-30, markets:2, coverage:35, energy:55, roads:52, labor:25, industry:30},
  {num:53, n:"عين صالح", en:"In Salah", lat:27.20, lon:2.47, region:'Sahara', pop:60, price:28000, flood:0.04, soil:26, rain:25, ndvi:0.08, dams:0, wells:140, waterDef:-34, markets:2, coverage:30, energy:60, roads:48, labor:22, industry:50},
  {num:54, n:"عين قزام", en:"In Guezzam", lat:19.57, lon:5.77, region:'Sahara', pop:15, price:20000, flood:0.03, soil:22, rain:35, ndvi:0.06, dams:0, wells:40, waterDef:-34, markets:1, coverage:20, energy:45, roads:35, labor:12, industry:20},
  {num:55, n:"تقرت", en:"Touggourt", lat:33.10, lon:6.06, region:'Sahara', pop:250, price:40000, flood:0.05, soil:40, rain:80, ndvi:0.22, dams:0, wells:400, waterDef:-28, markets:6, coverage:52, energy:66, roads:70, labor:38, industry:42},
  {num:56, n:"جانت", en:"Djanet", lat:24.55, lon:9.48, region:'Sahara', pop:20, price:26000, flood:0.04, soil:24, rain:25, ndvi:0.08, dams:0, wells:50, waterDef:-30, markets:1, coverage:28, energy:50, roads:42, labor:15, industry:28},
  {num:57, n:"المغير", en:"El M'Ghair", lat:33.95, lon:5.92, region:'Sahara', pop:170, price:36000, flood:0.05, soil:40, rain:90, ndvi:0.22, dams:0, wells:320, waterDef:-27, markets:4, coverage:50, energy:62, roads:66, labor:32, industry:36},
  {num:58, n:"المنيعة", en:"El Meniaa", lat:30.58, lon:2.88, region:'Sahara', pop:70, price:30000, flood:0.04, soil:32, rain:60, ndvi:0.14, dams:0, wells:180, waterDef:-32, markets:2, coverage:35, energy:55, roads:55, labor:25, industry:32},
].map(w => {
  const rainSlope = -(w.rain * (w.region === 'Sahara' ? 0.008 : 0.012) + (w.num % 3) * 0.4);
  const waterSlope = -(0.35 + (w.wells / 900) * 0.65 - w.dams * 0.12 + (w.pop / 2000) * 0.35);
  const popSlope = Math.max(0.8, w.pop * (w.region === 'Sahara' ? 0.019 : 0.014));
  const priceSlope = Math.round(w.price * (0.025 + (w.industry / 100) * 0.018));

  const hospitals = Math.max(2, Math.round(w.pop / 95 + (CHU_HUBS.has(w.num) ? 4 : 0) + (w.region !== 'Sahara' ? 1 : 0)));
  const healthCoverage = Math.max(22, Math.min(96, Math.round(w.coverage * 0.45 + w.roads * 0.25 + w.energy * 0.15 + (CHU_HUBS.has(w.num) ? 14 : 4) - (w.region === 'Sahara' ? 8 : 0))));
  const seismicRisk = Math.max(0.05, Math.min(0.92, Math.round((SEISMIC_HIGH.has(w.num) ? 0.62 + (w.num % 4) * 0.06 : SEISMIC_MOD.has(w.num) ? 0.34 + (w.num % 3) * 0.05 : w.region === 'Sahara' ? 0.08 : 0.22) * 100) / 100));
  const wildfireRisk = Math.max(0.02, Math.min(0.92, Math.round((w.ndvi * 0.72 + (WILDFIRE_HIGH.has(w.num) ? 0.26 : 0) - (w.region === 'Sahara' ? 0.14 : 0)) * 100) / 100));
  const hazardIndex = Math.max(5, Math.min(98, Math.round(w.flood * 100 * 0.38 + seismicRisk * 100 * 0.34 + wildfireRisk * 100 * 0.28 + (w.rain < 120 ? 16 : 0))));
  const railAccess = RAIL_WILAYAS.has(w.num);
  const transportScore = Math.max(25, Math.min(98, Math.round(w.roads * 0.62 + (railAccess ? 18 : 0) + (PORT_HUBS.has(w.num) ? 10 : 0) + w.coverage * 0.12)));
  const heritageSites = Math.max(2, Math.round(3 + (UNESCO_HERITAGE_WILAYAS.has(w.num) ? 8 : 0) + (SAHARAN_ECO_TOURISM.has(w.num) ? 4 : 0) + (COASTAL_THERMAL_POLES.has(w.num) ? 3 : 0) + (w.num % 4)));
  const hotels = Math.max(4, Math.round(w.pop / 28 + (COASTAL_THERMAL_POLES.has(w.num) ? 14 : 0) + (UNESCO_HERITAGE_WILAYAS.has(w.num) ? 9 : 0) + (SAHARAN_ECO_TOURISM.has(w.num) ? 6 : 0) + (w.num === 16 || w.num === 31 ? 45 : 0)));
  const tourismScore = Math.max(24, Math.min(97, Math.round(heritageSites * 2.4 + Math.min(35, hotels * 0.42) + w.coverage * 0.16 + w.roads * 0.14 + (railAccess ? 6 : 0) + (COASTAL_THERMAL_POLES.has(w.num) || UNESCO_HERITAGE_WILAYAS.has(w.num) || SAHARAN_ECO_TOURISM.has(w.num) ? 8 : 0))));

  return {
    ...w,
    hospitals,
    healthCoverage,
    seismicRisk,
    wildfireRisk,
    hazardIndex,
    railAccess,
    transportScore,
    hotels,
    heritageSites,
    tourismScore,
    historicalYears: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
    historicalRain: generateHistory(w.rain, rainSlope, Math.max(2, w.rain * (0.06 + (w.num % 4) * 0.015)), w.num * 0.7),
    historicalWaterDef: generateHistory(w.waterDef, waterSlope, 0.9 + (w.num % 5) * 0.28, w.num * 1.1),
    historicalPop: generateHistory(w.pop, popSlope, Math.max(0.5, w.pop * 0.006), w.num * 0.5),
    historicalPrice: generateHistory(w.price, priceSlope, Math.round(w.price * (0.018 + (w.num % 3) * 0.005)), w.num * 1.3)
  };
});

export function getWilayaDisplayName(w: WilayaRecord, lang: 'ar' | 'en' = 'ar'): string {
  if (lang === 'ar') {
    return `${w.num}. ${w.n} (${w.en})`;
  }
  return `${w.num}. ${w.en} · ${w.n}`;
}

export function validateAlgerianCoordinates(lat: number, lon: number): boolean {
  // Approximate bounding box of Algeria: Lat 18.5 to 37.5, Lon -9.0 to 12.5
  return lat >= 18.5 && lat <= 37.5 && lon >= -9.0 && lon <= 12.5;
}
