export const sampleDrugs = [
  { id: 'drug001', name: '阿司匹林', category: '解热镇痛药', description: '用于缓解轻至中度疼痛' },
  { id: 'drug002', name: '布洛芬', category: '解热镇痛药', description: '抗炎、镇痛、解热' },
  { id: 'drug003', name: '华法林', category: '抗凝药', description: '预防和治疗血栓栓塞性疾病' },
  { id: 'drug004', name: '地高辛', category: '强心苷', description: '用于心力衰竭和心律失常' },
  { id: 'drug005', name: '氨氯地平', category: '钙通道阻滞剂', description: '治疗高血压和心绞痛' },
  { id: 'drug006', name: '阿托伐他汀', category: '他汀类', description: '降低血脂' },
  { id: 'drug007', name: '奥美拉唑', category: '质子泵抑制剂', description: '抑制胃酸分泌' },
  { id: 'drug008', name: '氯吡格雷', category: '抗血小板药', description: '预防动脉粥样硬化血栓事件' },
  { id: 'drug009', name: '二甲双胍', category: '双胍类', description: '2型糖尿病一线用药' },
  { id: 'drug010', name: '格列齐特', category: '磺脲类', description: '刺激胰岛素分泌' }
];

export const sampleInteractions = [
  {
    id: 'int001',
    drugAId: 'drug001',
    drugBId: 'drug003',
    severity: 'high',
    description: '阿司匹林可增强华法林的抗凝作用，增加出血风险',
    recommendation: '避免联用，如需联用需密切监测INR'
  },
  {
    id: 'int002',
    drugAId: 'drug001',
    drugBId: 'drug002',
    severity: 'medium',
    description: '联用可能增加胃肠道不良反应风险',
    recommendation: '建议间隔服用，监测胃肠道症状'
  },
  {
    id: 'int003',
    drugAId: 'drug003',
    drugBId: 'drug006',
    severity: 'medium',
    description: '阿托伐他汀可能增强华法林作用',
    recommendation: '监测INR，必要时调整华法林剂量'
  },
  {
    id: 'int004',
    drugAId: 'drug004',
    drugBId: 'drug007',
    severity: 'medium',
    description: '奥美拉唑可能增加地高辛血药浓度',
    recommendation: '监测地高辛血药浓度'
  },
  {
    id: 'int005',
    drugAId: 'drug003',
    drugBId: 'drug008',
    severity: 'critical',
    description: '联用显著增加出血风险',
    recommendation: '严格避免联用，除非获益明确大于风险'
  },
  {
    id: 'int006',
    drugAId: 'drug009',
    drugBId: 'drug010',
    severity: 'medium',
    description: '联用可能增加低血糖风险',
    recommendation: '密切监测血糖'
  },
  {
    id: 'int007',
    drugAId: 'drug005',
    drugBId: 'drug006',
    severity: 'low',
    description: '可能轻微增加肌病风险',
    recommendation: '注意观察肌肉症状'
  }
];
