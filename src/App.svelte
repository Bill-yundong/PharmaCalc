<script>
  import Heatmap from './components/Heatmap.svelte';
  import DrugSelector from './components/DrugSelector.svelte';
  import WarningSystem from './components/WarningSystem.svelte';
  import { drugStore } from './stores/drugStore.js';

  let selectedDrugs = [];

  function handleDrugSelect(drug) {
    if (!selectedDrugs.find(d => d.id === drug.id)) {
      selectedDrugs = [...selectedDrugs, drug];
    }
  }

  function handleDrugRemove(drugId) {
    selectedDrugs = selectedDrugs.filter(d => d.id !== drugId);
  }
</script>

<div class="app-container">
  <header class="app-header">
    <h1>PharmaCalc</h1>
    <p>多药联用风险预测系统</p>
  </header>

  <div class="main-content">
    <aside class="sidebar">
      <DrugSelector {selectedDrugs} on:select={handleDrugSelect} on:remove={handleDrugRemove} />
    </aside>

    <main class="content-area">
      <WarningSystem {selectedDrugs} />
      <Heatmap {selectedDrugs} />
    </main>
  </div>
</div>

<style>
  .app-container {
    min-height: 100vh;
    background: rgba(255, 255, 255, 0.95);
  }

  .app-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 1.5rem 2rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  }

  .app-header h1 {
    font-size: 2rem;
    font-weight: 700;
    margin: 0 0 0.25rem 0;
  }

  .app-header p {
    font-size: 0.95rem;
    opacity: 0.9;
    margin: 0;
  }

  .main-content {
    display: grid;
    grid-template-columns: 300px 1fr;
    gap: 2rem;
    padding: 2rem;
    max-width: 1600px;
    margin: 0 auto;
  }

  .sidebar {
    background: white;
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    height: fit-content;
    position: sticky;
    top: 2rem;
  }

  .content-area {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  @media (max-width: 900px) {
    .main-content {
      grid-template-columns: 1fr;
    }
  }
</style>
