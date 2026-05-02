<script>
  import { onMount, tick } from 'svelte';
  import { model } from '../utils/wasmModel.js';

  export let selectedDrugs = [];

  let canvas;
  let hoveredCell = null;

  const getColor = (value) => {
    if (value < 0.3) return `rgb(34, 197, 94, ${0.3 + value})`;
    if (value < 0.6) return `rgb(251, 191, 36, ${0.4 + value})`;
    if (value < 0.85) return `rgb(249, 115, 22, ${0.5 + value})`;
    return `rgb(239, 68, 68, ${0.6 + value})`;
  };

  const getSeverityLabel = (value) => {
    if (value < 0.3) return '低';
    if (value < 0.6) return '中';
    if (value < 0.85) return '高';
    return '极高';
  };

  async function drawHeatmap() {
    await tick();
    if (!canvas || selectedDrugs.length < 2) {
      hoveredCell = null;
      return;
    }

    const ctx = canvas.getContext('2d');
    const n = selectedDrugs.length;
    const cellSize = Math.min(60, (canvas.width - 120) / n);
    const startX = 100;
    const startY = 60;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let i = 0; i < n; i++) {
      ctx.save();
      ctx.translate(startX + i * cellSize + cellSize / 2, startY - 10);
      ctx.rotate(-Math.PI / 4);
      ctx.fillStyle = '#374151';
      ctx.font = '12px -apple-system, sans-serif';
      ctx.fillText(selectedDrugs[i].name, 0, 0);
      ctx.restore();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#374151';
      ctx.font = '12px -apple-system, sans-serif';
      ctx.fillText(selectedDrugs[i].name, 10, startY + i * cellSize + cellSize / 2);
      ctx.textAlign = 'center';
    }

    const interactions = model.batchCalculate(selectedDrugs);
    const matrix = {};
    interactions.forEach(int => {
      const key = `${int.drugA.id}-${int.drugB.id}`;
      matrix[key] = int.affinity;
    });

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const x = startX + i * cellSize;
        const y = startY + j * cellSize;

        if (i === j) {
          ctx.fillStyle = '#e5e7eb';
          ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);
        } else {
          const key1 = `${selectedDrugs[i].id}-${selectedDrugs[j].id}`;
          const key2 = `${selectedDrugs[j].id}-${selectedDrugs[i].id}`;
          const value = matrix[key1] || matrix[key2] || 0;
          ctx.fillStyle = getColor(value);
          ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);

          ctx.fillStyle = 'white';
          ctx.font = 'bold 11px -apple-system, sans-serif';
          ctx.fillText(Math.round(value * 100) + '%', x + cellSize / 2, y + cellSize / 2);
        }
      }
    }
  }

  function handleMouseMove(event) {
    if (selectedDrugs.length < 2) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const n = selectedDrugs.length;
    const cellSize = Math.min(60, (canvas.width - 120) / n);
    const startX = 100;
    const startY = 60;

    const i = Math.floor((x - startX) / cellSize);
    const j = Math.floor((y - startY) / cellSize);

    if (i >= 0 && i < n && j >= 0 && j < n && i !== j) {
      hoveredCell = { i, j, drugA: selectedDrugs[i], drugB: selectedDrugs[j] };
    } else {
      hoveredCell = null;
    }
  }

  $: {
    model.init();
    drawHeatmap();
  }
</script>

<div class="heatmap-container">
  <div class="heatmap-header">
    <h2>药物亲和力热力图</h2>
    <div class="legend">
      <span class="legend-label">风险等级：</span>
      <div class="legend-item"><span class="color low"></span> 低</div>
      <div class="legend-item"><span class="color medium"></span> 中</div>
      <div class="legend-item"><span class="color high"></span> 高</div>
      <div class="legend-item"><span class="color critical"></span> 极高</div>
    </div>
  </div>

  {#if selectedDrugs.length < 2}
    <div class="placeholder">请选择至少 2 种药物以查看热力图</div>
  {:else}
    <canvas
      bind:this={canvas}
      width={600}
      height={500}
      on:mousemove={handleMouseMove}
      on:mouseleave={() => hoveredCell = null}
    />
  {/if}

  {#if hoveredCell}
    <div class="tooltip">
      <strong>{hoveredCell.drugA.name}</strong> ↔ <strong>{hoveredCell.drugB.name}</strong>
    </div>
  {/if}
</div>

<style>
  .heatmap-container {
    background: white;
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    position: relative;
  }

  .heatmap-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .heatmap-header h2 {
    font-size: 1.25rem;
    color: #1f2937;
    margin: 0;
  }

  .legend {
    display: flex;
    gap: 1rem;
    align-items: center;
    flex-wrap: wrap;
  }

  .legend-label {
    font-size: 0.875rem;
    color: #6b7280;
  }

  .legend-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.85rem;
    color: #4b5563;
  }

  .legend-item .color {
    width: 16px;
    height: 16px;
    border-radius: 4px;
  }

  .color.low { background: #22c55e; }
  .color.medium { background: #fbbf24; }
  .color.high { background: #f97316; }
  .color.critical { background: #ef4444; }

  canvas {
    display: block;
    cursor: crosshair;
    max-width: 100%;
  }

  .placeholder {
    text-align: center;
    padding: 3rem;
    color: #9ca3af;
    font-size: 1rem;
  }

  .tooltip {
    position: absolute;
    background: rgba(31, 41, 55, 0.95);
    color: white;
    padding: 0.75rem 1rem;
    border-radius: 8px;
    font-size: 0.875rem;
    pointer-events: none;
    z-index: 100;
    top: 80px;
    right: 24px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }
</style>
