export class InteractionModel {
  constructor() {
    this.initialized = false;
  }

  async init() {
    if (this.initialized) return;
    this.initialized = true;
    console.log('Wasm 模型已初始化（模拟）');
  }

  calculateAffinity(drugA, drugB) {
    const baseScore = Math.abs(drugA.id.charCodeAt(0) - drugB.id.charCodeAt(0)) / 100;
    const randomFactor = Math.random() * 0.3;
    return Math.min(1, Math.max(0, baseScore + randomFactor));
  }

  calculateRiskScore(affinity, severity) {
    const severityWeights = { low: 0.3, medium: 0.6, high: 0.9, critical: 1.0 };
    const weight = severityWeights[severity] || 0.5;
    return affinity * weight;
  }

  batchCalculate(drugs) {
    const results = [];
    for (let i = 0; i < drugs.length; i++) {
      for (let j = i + 1; j < drugs.length; j++) {
        const affinity = this.calculateAffinity(drugs[i], drugs[j]);
        results.push({
          drugA: drugs[i],
          drugB: drugs[j],
          affinity,
          timestamp: Date.now()
        });
      }
    }
    return results;
  }
}

export const model = new InteractionModel();
