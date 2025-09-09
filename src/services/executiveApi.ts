/**
 * Executive Dashboard API service for migration program oversight
 * Provides KPIs and data for executive/steerco decision making
 */

export interface ProgressKPI {
  value: number; // Overall progress percentage (0-100)
  trend: 'up' | 'down' | 'neutral';
  deltaPct: number; // Change from last period
  formula: 'workloads' | 'weighted' | 'milestones';
  scope: string; // Description of what's included
  updateFrequency: 'realtime' | 'hourly' | 'daily';
  lastUpdated: string;
}

export interface WaveCountsKPI {
  done: number;
  inProgress: number;
  pending: number;
  total: number;
  percentages: {
    done: number;
    inProgress: number;
    pending: number;
  };
  lastUpdated: string;
}

export interface CostSummaryKPI {
  estimated: number; // In GBP
  actual: number; // In GBP
  variance: {
    absolute: number; // Actual - Estimated
    percentage: number; // (Actual/Estimated - 1) * 100
  };
  currency: 'GBP' | 'USD';
  timeBasis: 'project-to-date' | 'fy-to-date' | 'total-forecast';
  breakdown: {
    migrationDelivery: number;
    runCosts: number;
    tooling: number;
    people: number;
  };
  lastUpdated: string;
}

export interface RiskAlert {
  id: string;
  title: string;
  system: string;
  owner: string;
  severity: 'High' | 'Medium' | 'Low';
  age: number; // Days since created
  nextAction: string;
  eta: string;
  description: string;
  impact: number; // 1-10 impact score
  createdDate: string;
  lastUpdated: string;
}

export interface TrendData {
  date: string;
  progress: number;
  cost: number;
  workloadsCompleted: number;
  risksCount: number;
}

export interface ExecutiveDashboardData {
  progress: ProgressKPI;
  waveCounts: WaveCountsKPI;
  costSummary: CostSummaryKPI;
  topRisks: RiskAlert[];
  trends: TrendData[];
  lastRefreshed: string;
}

class ExecutiveApiService {
  /**
   * Get executive dashboard data with default sensible values
   */
  async getExecutiveDashboard(): Promise<ExecutiveDashboardData> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Generate mock data with business logic
    const mockData: ExecutiveDashboardData = {
      progress: {
        value: 67.5, // 67.5% overall progress
        trend: 'up',
        deltaPct: 4.2, // +4.2% from last period
        formula: 'workloads', // Using completed_workloads / total_workloads
        scope: 'All migration projects across 3 waves',
        updateFrequency: 'daily',
        lastUpdated: new Date().toISOString()
      },
      waveCounts: {
        done: 12,
        inProgress: 8,
        pending: 15,
        total: 35,
        percentages: {
          done: 34.3, // 12/35
          inProgress: 22.9, // 8/35
          pending: 42.9 // 15/35
        },
        lastUpdated: new Date().toISOString()
      },
      costSummary: {
        estimated: 2450000, // £2.45M
        actual: 2180000, // £2.18M
        variance: {
          absolute: -270000, // £270k under budget
          percentage: -11.0 // 11% under budget
        },
        currency: 'GBP',
        timeBasis: 'project-to-date',
        breakdown: {
          migrationDelivery: 1450000,
          runCosts: 380000,
          tooling: 220000,
          people: 130000
        },
        lastUpdated: new Date().toISOString()
      },
      topRisks: this.generateMockRisks(),
      trends: this.generateTrendData(),
      lastRefreshed: new Date().toISOString()
    };

    return mockData;
  }

  /**
   * Generate mock risk alerts with realistic scenarios
   */
  private generateMockRisks(): RiskAlert[] {
    const risks: RiskAlert[] = [
      {
        id: 'risk-001',
        title: 'Legacy Database Migration Delays',
        system: 'Customer Management System',
        owner: 'Sarah Chen',
        severity: 'High',
        age: 12,
        nextAction: 'Vendor escalation meeting scheduled',
        eta: '2024-02-15',
        description: 'Oracle 11g to PostgreSQL migration facing schema complexity issues',
        impact: 9,
        createdDate: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
        lastUpdated: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'risk-002',
        title: 'Cloud Cost Overrun - Wave 2',
        system: 'Analytics Platform',
        owner: 'Marcus Rodriguez',
        severity: 'High',
        age: 8,
        nextAction: 'Cost optimization review with FinOps',
        eta: '2024-02-12',
        description: 'AWS spend 35% over forecast due to data transfer costs',
        impact: 8,
        createdDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
        lastUpdated: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'risk-003',
        title: 'Security Compliance Gap',
        system: 'Payment Processing',
        owner: 'Jennifer Walsh',
        severity: 'Medium',
        age: 5,
        nextAction: 'CISO review and remediation plan',
        eta: '2024-02-20',
        description: 'PCI DSS compliance verification pending for new cloud setup',
        impact: 7,
        createdDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        lastUpdated: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
      }
    ];

    // Sort by severity (High -> Medium -> Low), then by most recent
    return risks.sort((a, b) => {
      const severityOrder = { High: 3, Medium: 2, Low: 1 };
      if (severityOrder[a.severity] !== severityOrder[b.severity]) {
        return severityOrder[b.severity] - severityOrder[a.severity];
      }
      return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
    });
  }

  /**
   * Generate 30-day trend data for progress tracking
   */
  private generateTrendData(): TrendData[] {
    const trends: TrendData[] = [];
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);

    for (let i = 0; i < 30; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      
      // Simulate realistic progress growth with some variance
      const baseProgress = 45 + (i * 0.75); // Steady progress from 45% to 67.5%
      const variance = (Math.random() - 0.5) * 2; // ±1% variance
      const progress = Math.min(100, Math.max(0, baseProgress + variance));

      // Simulate cost accumulation with some daily variance
      const baseCost = 1800000 + (i * 12000); // Growing from £1.8M to £2.18M
      const costVariance = (Math.random() - 0.5) * 20000; // ±£10k variance
      const cost = Math.max(0, baseCost + costVariance);

      // Workloads completed over time
      const workloadsCompleted = Math.floor(8 + (i * 0.13)); // Growing from 8 to 12 workloads

      // Risk count fluctuation
      const risksCount = Math.max(1, Math.floor(3 + Math.random() * 3)); // 1-6 risks

      trends.push({
        date: date.toISOString().split('T')[0],
        progress: Math.round(progress * 10) / 10,
        cost: Math.round(cost),
        workloadsCompleted,
        risksCount
      });
    }

    return trends;
  }

  /**
   * Get detailed wave information
   */
  async getWaveDetails(): Promise<any> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));

    return {
      waves: [
        {
          id: 'wave-1',
          name: 'Foundation & Core Systems',
          status: 'completed',
          workloads: 12,
          completedWorkloads: 12,
          startDate: '2024-01-15',
          endDate: '2024-03-30',
          budget: 850000,
          actualCost: 820000
        },
        {
          id: 'wave-2',
          name: 'Customer-Facing Applications',
          status: 'in-progress',
          workloads: 8,
          completedWorkloads: 3,
          startDate: '2024-02-01',
          endDate: '2024-05-15',
          budget: 1200000,
          actualCost: 680000
        },
        {
          id: 'wave-3',
          name: 'Analytics & Reporting',
          status: 'pending',
          workloads: 15,
          completedWorkloads: 0,
          startDate: '2024-04-01',
          endDate: '2024-08-30',
          budget: 950000,
          actualCost: 0
        }
      ]
    };
  }
}

// Export singleton instance
export const executiveApiService = new ExecutiveApiService();
export default executiveApiService;
