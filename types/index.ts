/**
 * Data Model Type Definitions
 * DFM CEO Dashboard
 *
 * This file contains TypeScript interfaces for all core entities in the system.
 * These types are used throughout the application components.
 */

// ============================================================================
// CORE ENTITIES
// ============================================================================

/**
 * Plant - Manufacturing facility that produces finished goods
 */
export interface Plant {
  id: string
  name: string
  location: string
  capacity?: number
  status: 'active' | 'inactive' | 'maintenance'
}

/**
 * ProductionLine - Individual production line within a plant
 */
export interface ProductionLine {
  id: string
  plantId: string
  name: string
  capacity?: number
  status: 'running' | 'stopped' | 'changeover' | 'maintenance'
  operationalHours?: number
  changeoverTime?: number
}

/**
 * SKU - Stock Keeping Unit (product)
 */
export interface SKU {
  id: string
  code: string
  name: string
  category?: string
  segment?: string
  unitOfMeasure: string
  shelfLifeDays?: number
}

/**
 * Batch - Production batch with shelf life tracking
 */
export interface Batch {
  id: string
  batchNumber: string
  skuId: string
  productionDate: Date | string
  expiryDate: Date | string
  shelfLifeRemaining: number // percentage
  locationId: string // Plant ID or CFA ID
  locationType: 'plant' | 'cfa'
  quantity: number
  status: 'fresh' | 'aging' | 'near-expiry' | 'expired'
}

/**
 * CFA - Customer Fulfillment Area (distribution center)
 */
export interface CFA {
  id: string
  name: string
  location: string
  capacity?: number
  channelType: 'GT' | 'MT' | 'Institutions' | 'Mixed'
  status: 'active' | 'inactive'
}

/**
 * Order - Customer order fulfilled by a CFA
 */
export interface Order {
  id: string
  orderNumber: string
  cfaId: string
  customerName: string
  orderDate: Date | string
  requestedDeliveryDate: Date | string
  actualDeliveryDate?: Date | string
  status: 'pending' | 'processing' | 'dispatched' | 'delivered' | 'cancelled'
  otifStatus: 'on-time-in-full' | 'late' | 'partial' | 'late-partial'
  cartonFillRate: number // percentage
  skuFillRate: number // percentage
  bbndStatus: boolean // Billed But Not Dispatched
}

/**
 * OrderLine - Individual SKU within an order
 */
export interface OrderLine {
  id: string
  orderId: string
  skuId: string
  quantityOrdered: number
  quantityFulfilled: number
  unitPrice: number
}

/**
 * Truck - Vehicle for transporting materials and products
 */
export interface Truck {
  id: string
  truckNumber: string
  loadType: 'L1' | 'L2' | 'RM' // L1: Plant to CFA, L2: CFA to Customer, RM: Raw Material
  loadingTime?: Date | string
  unloadingTime?: Date | string
  transitTime?: number // hours
  turnaroundTime?: number // hours
  loadability?: number // percentage
  status: 'loading' | 'in-transit' | 'unloading' | 'completed' | 'delayed'
}

/**
 * Supplier - Vendor providing raw materials and packaging
 */
export interface Supplier {
  id: string
  name: string
  materialType: 'raw-material' | 'packaging-material' | 'both'
  paymentTerms: string // e.g., "Net 30", "Net 45"
  companyEntity: 'HO' | 'Plant' | 'CFA'
  status: 'active' | 'inactive'
}

/**
 * Invoice - Supplier payment invoice
 */
export interface Invoice {
  id: string
  invoiceNumber: string
  supplierId: string
  companyEntity: 'HO' | 'Plant' | 'CFA'
  entityId?: string // Specific Plant ID or CFA ID if applicable
  invoiceDate: Date | string
  dueDate: Date | string
  amount: number // in INR
  paymentStatus: 'paid' | 'pending' | 'overdue'
  daysOverdue: number
  agingBucket: '1-7' | '8-15' | '16-30' | '31-60' | '60+' | 'on-time'
}

// ============================================================================
// METRICS & KPI TYPES
// ============================================================================

/**
 * Time Period Filter
 */
export type TimePeriod = 'today' | 'mtd' | 'last-7-days' | 'last-30-days'

/**
 * Trend Point - Single data point in a time series
 */
export interface TrendPoint {
  date: Date | string
  value: number
  label?: string
}

/**
 * Production Metrics
 */
export interface ProductionMetrics {
  totalProduction: number
  target?: number
  variance?: number
  trend?: TrendPoint[]
  byPlant?: PlantProduction[]
  byLine?: LineProduction[]
}

export interface PlantProduction {
  plantId: string
  plantName: string
  production: number
  target?: number
  variance?: number
}

export interface LineProduction {
  lineId: string
  lineName: string
  plantId: string
  plantName: string
  production: number
  operationalHours?: number
  changeoverTime?: number
}

/**
 * Dispatch Metrics
 */
export interface DispatchMetrics {
  totalDispatched: number
  target?: number
  variance?: number
  trend?: TrendPoint[]
  byPlant?: PlantDispatch[]
  byCFA?: CFADispatch[]
}

export interface PlantDispatch {
  plantId: string
  plantName: string
  dispatched: number
  target?: number
}

export interface CFADispatch {
  cfaId: string
  cfaName: string
  received: number
  target?: number
}

/**
 * OTIF Metrics (On Time In Full)
 */
export interface OTIFMetrics {
  percentage: number
  target?: number
  variance?: number
  trend?: TrendPoint[]
  rootCauses?: OTIFRootCause[]
  byCFA?: CFAOTIFMetrics[]
}

export interface OTIFRootCause {
  reason: 'stock-unavailable' | 'warehouse-delay' | 'transit-delay' | 'other'
  impact: number // percentage points
  count: number
}

export interface CFAOTIFMetrics {
  cfaId: string
  cfaName: string
  percentage: number
  ordersOnTime: number
  totalOrders: number
}

/**
 * Fill Rate Metrics
 */
export interface FillRateMetrics {
  cartonFillRate: number
  skuFillRate: number
  trend?: TrendPoint[]
  rootCauses?: FillRateRootCause[]
}

export interface FillRateRootCause {
  reason: string
  impact: number // percentage points
}

/**
 * Inventory Metrics
 */
export interface InventoryMetrics {
  rmUnloadingDelays: number // count of trucks not unloaded in 24hrs
  pmUnloadingDelays: number // packaging material delays
  stockouts: number // count of SKUs out of stock
  nearExpiry: number // count of batches < 50% shelf life
  rejections: number // count of rejected batches
  stockAge: StockAgeMetrics
}

export interface StockAgeMetrics {
  averageAge: number // days
  byBucket: StockAgeBucket[]
}

export interface StockAgeBucket {
  range: string // e.g., "0-30 days", "31-60 days"
  count: number
  percentage: number
}

/**
 * Logistics Metrics
 */
export interface LogisticsMetrics {
  truckL1Performance: TruckPerformance // Plant to CFA
  truckL2Performance: TruckPerformance // CFA to Customer
  loadabilityToCFA: number // percentage
  loadabilityDirect: number // percentage
  averageTurnaroundTime: number // hours
}

export interface TruckPerformance {
  totalTrips: number
  onTimeTrips: number
  delayedTrips: number
  averageTransitTime: number // hours
  averageTurnaroundTime: number // hours
}

/**
 * Quality Metrics
 */
export interface QualityMetrics {
  airLeakTests: AirLeakMetrics
  defectRate?: number
  rejectionRate?: number
}

export interface AirLeakMetrics {
  totalTests: number
  passed: number
  failed: number
  passRate: number // percentage
  byPlant?: PlantAirLeakMetrics[]
}

export interface PlantAirLeakMetrics {
  plantId: string
  plantName: string
  tests: number
  passed: number
  failed: number
  passRate: number
}

/**
 * Stock Management Metrics (CFA)
 */
export interface StockManagementMetrics {
  stockCoverage: StockCoverageMetrics
  bbnd: BBNDMetrics // Billed But Not Dispatched
  stockAge: StockAgeMetrics
}

export interface StockCoverageMetrics {
  averageCoverage: number // days
  norm: number // target days
  variance: number // days vs norm
  byChannel?: ChannelStockCoverage[]
  bySKU?: SKUStockCoverage[]
}

export interface ChannelStockCoverage {
  channel: 'GT' | 'MT' | 'Institutions'
  coverage: number // days
  norm: number
  variance: number
}

export interface SKUStockCoverage {
  skuId: string
  skuName: string
  coverage: number // days
  norm: number
  variance: number
}

export interface BBNDMetrics {
  totalValue: number // INR
  totalOrders: number
  averageAge: number // days
  byCustomer?: CustomerBBND[]
}

export interface CustomerBBND {
  customerName: string
  value: number // INR
  ordersCount: number
  averageAge: number // days
}

/**
 * Payment Performance Metrics
 */
export interface PaymentMetrics {
  overdueInvoicesCount: number
  overdueAmount: number // INR
  averageDaysOverdue: number
  supplierPaymentStatus: SupplierPaymentStatus
  byEntity?: EntityPaymentMetrics[]
  bySupplier?: SupplierPaymentMetrics[]
  agingAnalysis?: PaymentAgingBucket[]
}

export interface SupplierPaymentStatus {
  onTimePercentage: number
  latePercentage: number
  totalSuppliers: number
  suppliersOnTime: number
  suppliersLate: number
}

export interface EntityPaymentMetrics {
  entity: 'HO' | 'Plant' | 'CFA'
  entityId?: string
  entityName?: string
  overdueInvoices: number
  overdueAmount: number // INR
  averageDaysOverdue: number
  trend?: TrendPoint[]
  topSuppliers?: SupplierPaymentMetrics[]
}

export interface SupplierPaymentMetrics {
  supplierId: string
  supplierName: string
  companyEntity: 'HO' | 'Plant' | 'CFA'
  overdueInvoices: number
  overdueAmount: number // INR
  averageDaysOverdue: number
  paymentTerms: string
  oldestInvoiceDate: Date | string
  status: 'warning' | 'critical' | 'on-time'
}

export interface PaymentAgingBucket {
  range: '1-7' | '8-15' | '16-30' | '31-60' | '60+'
  invoiceCount: number
  amount: number // INR
  percentage: number
}

/**
 * Combined KPI Metrics for Dashboard
 */
export interface KPIMetrics {
  production?: ProductionMetrics
  dispatch?: DispatchMetrics
  otif?: OTIFMetrics
  fillRate?: FillRateMetrics
  inventory?: InventoryMetrics
  logistics?: LogisticsMetrics
  quality?: QualityMetrics
  stockManagement?: StockManagementMetrics
  payment?: PaymentMetrics
}

// ============================================================================
// COMPONENT PROP TYPES
// ============================================================================

/**
 * Plant Performance Dashboard Props
 */
export interface PlantPerformanceProps {
  // Master data
  plants: Plant[]
  productionLines: ProductionLine[]
  skus: SKU[]
  batches: Batch[]
  trucks: Truck[]

  // KPI metrics
  kpiMetrics: KPIMetrics

  // Current state
  selectedPeriod?: TimePeriod

  // Callbacks
  onPeriodChange?: (period: TimePeriod) => void
  onPlantDrillDown?: (plantId: string) => void
  onLineDrillDown?: (lineId: string) => void
  onSKUDrillDown?: (skuId: string) => void
  onCFADrillDown?: (cfaId: string) => void
  onViewRootCause?: (metric: string, breakdown: string) => void
  onExportPDF?: () => void
}

/**
 * CFA Performance Dashboard Props
 */
export interface CFAPerformanceProps {
  // Master data
  cfas: CFA[]
  orders: Order[]
  skus: SKU[]
  batches: Batch[]

  // KPI metrics
  kpiMetrics: KPIMetrics

  // Current state
  selectedPeriod?: TimePeriod

  // Callbacks
  onPeriodChange?: (period: TimePeriod) => void
  onCFADrillDown?: (cfaId: string) => void
  onOrderDrillDown?: (orderId: string) => void
  onCustomerDrillDown?: (customerName: string) => void
  onSKUDrillDown?: (skuId: string) => void
  onViewRootCause?: (metric: string, breakdown: string) => void
  onExportPDF?: () => void
}

/**
 * Payment Performance Dashboard Props
 */
export interface PaymentPerformanceProps {
  // Master data
  suppliers: Supplier[]
  invoices: Invoice[]
  plants: Plant[]
  cfas: CFA[]

  // KPI metrics
  kpiMetrics: KPIMetrics

  // Current state
  selectedPeriod?: TimePeriod

  // Callbacks
  onPeriodChange?: (period: TimePeriod) => void
  onSupplierDrillDown?: (supplierId: string) => void
  onPlantDrillDown?: (plantId: string) => void
  onCFADrillDown?: (cfaId: string) => void
  onInvoiceDrillDown?: (invoiceId: string) => void
  onExportPDF?: () => void
  onExportSupplierCSV?: () => void
}

/**
 * Shell Component Props
 */
export interface AppShellProps {
  currentUser?: {
    name: string
    email: string
    avatar?: string
  }
  currentPage: 'overview' | 'plant-performance' | 'cfa-performance' | 'payment-performance'
  onNavigate?: (page: string) => void
  onExportPDF?: () => void
  onLogout?: () => void
  children: React.ReactNode
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

/**
 * API Response wrapper
 */
export interface APIResponse<T> {
  data: T
  status: 'success' | 'error'
  message?: string
  timestamp: Date | string
}

/**
 * Pagination
 */
export interface PaginationParams {
  page: number
  pageSize: number
  totalPages: number
  totalRecords: number
}

/**
 * Sort configuration
 */
export interface SortConfig {
  field: string
  direction: 'asc' | 'desc'
}

/**
 * Filter configuration
 */
export interface FilterConfig {
  field: string
  operator: 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'contains' | 'in'
  value: any
}
