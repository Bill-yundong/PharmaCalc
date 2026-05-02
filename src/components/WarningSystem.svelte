<script>
  import { onMount } from 'svelte';
  import { sampleInteractions } from '../data/sampleData.js';
  import { DrugDatabase } from '../utils/database.js';

  export let selectedDrugs = [];

  let warnings = [];
  let db;

  const severityConfig = {
    low: { label: '低风险', color: '#22c55e', bgColor: '#f0fdf4', icon: 'ℹ️' },
    medium: { label: '中等风险', color: '#f59e0b', bgColor: '#fffbeb', icon: '⚠️' },
    high: { label: '高风险', color: '#f97316', bgColor: '#fff7ed', icon: '🔶' },
    critical: { label: '严重风险', color: '#ef4444', bgColor: '#fef2f2', icon: '🚨' }
  };

  async function checkInteractions() {
    if (selectedDrugs.length < 2) {
      warnings = [];
      return;
    }

    const foundWarnings = [];
    const drugIds = selectedDrugs.map(d => d.id);

    for (let i = 0; i < drugIds.length; i++) {
      for (let j = i + 1; j < drugIds.length; j++) {
        const id1 = drugIds[i];
        const id2 = drugIds[j];

        const interaction = sampleInteractions.find(int =>
          (int.drugAId === id1 && int.drugBId === id2) ||
          (int.drugAId === id2 && int.drugBId === id1)
        );

        if (interaction) {
          const drugA = selectedDrugs.find(d => d.id === interaction.drugAId);
          const drugB = selectedDrugs.find(d => d.id === interaction.drugBId);
          foundWarnings.push({
            ...interaction,
            drugA,
            drugB
          });
        }
      }
    }

    warnings = foundWarnings.sort((a, b) => {
      const order = { critical: 0, high: 1, medium: 2, low: 3 };
      return order[a.severity] - order[b.severity];
    });
  }

  $: checkInteractions();
</script>

<div class="warning-system">
  <div class="warning-header">
    <h2>禁忌症预警</h2>
    {#if warnings.length > 0}
      <span class="warning-count">{warnings.length} 个警告</span>
    {/if}
  </div>

  {#if selectedDrugs.length < 2}
    <div class="placeholder">请选择至少 2 种药物以检查相互作用</div>
  {:else if warnings.length === 0}
    <div class="success-message">
      <span class="success-icon">✓</span>
      <span>未检测到已知的药物相互作用</span>
    </div>
  {:else}
    <div class="warnings-list">
      {#each warnings as warning (warning.id)}
        <div
          class="warning-card"
          style:--severity-color={severityConfig[warning.severity].color}
          style:--severity-bg={severityConfig[warning.severity].bgColor}
        >
          <div class="warning-icon">{severityConfig[warning.severity].icon}</div>
          <div class="warning-content">
            <div class="warning-title">
              <span class="severity-badge">{severityConfig[warning.severity].label}</span>
              <span class="drug-pair">{warning.drugA.name} ↔ {warning.drugB.name}</span>
            </div>
            <p class="warning-description">{warning.description}</p>
            <div class="recommendation">
              <strong>建议：</strong>{warning.recommendation}
            </div>
          </div>
        </div>
      {/each}
    </div>
  {/if}
</div>

<style>
  .warning-system {
    background: white;
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  }

  .warning-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
  }

  .warning-header h2 {
    font-size: 1.25rem;
    color: #1f2937;
    margin: 0;
  }

  .warning-count {
    background: #fef2f2;
    color: #dc2626;
    padding: 0.35rem 0.75rem;
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 600;
  }

  .placeholder {
    text-align: center;
    padding: 2.5rem;
    color: #9ca3af;
    font-size: 0.95rem;
  }

  .success-message {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    padding: 2rem;
    background: #f0fdf4;
    border-radius: 10px;
    color: #16a34a;
    font-weight: 500;
  }

  .success-icon {
    font-size: 1.5rem;
  }

  .warnings-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .warning-card {
    display: flex;
    gap: 1rem;
    padding: 1.25rem;
    background: var(--severity-bg);
    border-left: 4px solid var(--severity-color);
    border-radius: 8px;
  }

  .warning-icon {
    font-size: 1.5rem;
    flex-shrink: 0;
  }

  .warning-content {
    flex: 1;
  }

  .warning-title {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 0.5rem;
    flex-wrap: wrap;
  }

  .severity-badge {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    background: var(--severity-color);
    color: white;
    border-radius: 12px;
    font-size: 0.75rem;
    font-weight: 600;
  }

  .drug-pair {
    font-weight: 600;
    color: #1f2937;
    font-size: 0.95rem;
  }

  .warning-description {
    color: #4b5563;
    font-size: 0.9rem;
    margin: 0.5rem 0;
    line-height: 1.5;
  }

  .recommendation {
    margin-top: 0.5rem;
    padding-top: 0.75rem;
    border-top: 1px dashed rgba(0, 0, 0, 0.1);
    font-size: 0.875rem;
    color: #374151;
    line-height: 1.5;
  }
</style>
