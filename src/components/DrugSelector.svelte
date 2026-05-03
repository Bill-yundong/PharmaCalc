<script>
  import { sampleDrugs } from '../data/sampleData.js';

  export let selectedDrugs = [];

  let searchTerm = '';

  $: filteredDrugs = sampleDrugs.filter(drug =>
    !selectedDrugs.some(d => d.id === drug.id) &&
    (drug.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
     drug.category.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  function selectDrug(drug) {
    if (!selectedDrugs.some(d => d.id === drug.id)) {
      selectedDrugs = [...selectedDrugs, drug];
    }
    searchTerm = '';
  }

  function removeDrug(drugId) {
    selectedDrugs = selectedDrugs.filter(d => d.id !== drugId);
  }
</script>

<div class="drug-selector">
  <h3>药物选择</h3>

  <div class="selected-section">
    <div class="section-title">已选择 ({selectedDrugs.length})</div>
    {#if selectedDrugs.length === 0}
      <div class="empty-text">暂无选择</div>
    {:else}
      <div class="selected-list">
        {#each selectedDrugs as drug (drug.id)}
          <div class="selected-drug">
            <span class="drug-name">{drug.name}</span>
            <button class="remove-btn" on:click|preventDefault={() => removeDrug(drug.id)}>×</button>
          </div>
        {/each}
      </div>
    {/if}
  </div>

  <div class="search-section">
    <input
      type="text"
      bind:value={searchTerm}
      placeholder="搜索药物名称或分类..."
      class="search-input"
    />
  </div>

  <div class="available-section">
    <div class="section-title">可用药物</div>
    <div class="drug-list">
      {#each filteredDrugs as drug (drug.id)}
        <div class="drug-item" on:click|preventDefault={() => selectDrug(drug)}>
          <div class="drug-info">
            <div class="drug-name">{drug.name}</div>
            <div class="drug-category">{drug.category}</div>
          </div>
          <div class="add-icon">+</div>
        </div>
      {/each}
      {#if filteredDrugs.length === 0}
        <div class="empty-text">未找到匹配的药物</div>
      {/if}
    </div>
  </div>
</div>

<style>
  .drug-selector h3 {
    margin: 0 0 1.25rem 0;
    font-size: 1.1rem;
    color: #1f2937;
  }

  .section-title {
    font-size: 0.85rem;
    font-weight: 600;
    color: #6b7280;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 0.75rem;
  }

  .selected-section {
    margin-bottom: 1.5rem;
  }

  .selected-list {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .selected-drug {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem 1rem;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 8px;
    font-size: 0.9rem;
  }

  .selected-drug .drug-name {
    font-weight: 500;
  }

  .remove-btn {
    background: rgba(255, 255, 255, 0.2);
    border: none;
    color: white;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.1rem;
    line-height: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s;
  }

  .remove-btn:hover {
    background: rgba(255, 255, 255, 0.35);
  }

  .search-section {
    margin-bottom: 1.5rem;
  }

  .search-input {
    width: 100%;
    padding: 0.75rem 1rem;
    border: 2px solid #e5e7eb;
    border-radius: 8px;
    font-size: 0.9rem;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .search-input:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }

  .drug-list {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    max-height: 400px;
    overflow-y: auto;
  }

  .drug-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.875rem 1rem;
    background: #f9fafb;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
  }

  .drug-item:hover {
    background: #f3f4f6;
    transform: translateX(4px);
  }

  .drug-info .drug-name {
    font-weight: 600;
    color: #1f2937;
    font-size: 0.95rem;
  }

  .drug-info .drug-category {
    font-size: 0.8rem;
    color: #6b7280;
    margin-top: 0.25rem;
  }

  .add-icon {
    width: 28px;
    height: 28px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    font-size: 1.1rem;
  }

  .empty-text {
    text-align: center;
    color: #9ca3af;
    font-size: 0.9rem;
    padding: 1.5rem;
  }

  .drug-list::-webkit-scrollbar {
    width: 6px;
  }

  .drug-list::-webkit-scrollbar-track {
    background: #f3f4f6;
    border-radius: 3px;
  }

  .drug-list::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 3px;
  }
</style>
