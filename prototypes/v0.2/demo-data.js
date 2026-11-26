/* 小巨宝（GctbPal）· 骨巨细胞瘤合成示例数据（严格不含任何判读/定级/资格字段） */
(function (global) {
  'use strict';

  function clone(x) { return JSON.parse(JSON.stringify(x)); }

  var APP_INFO = {
    version: 'v0.1.0',
    build: '2026-11-27',
    notice: '以下为 2 组合成示例档案（仅用于演示工作台功能），所有数值均来自公开指南典型场景模拟；地舒单抗注射前必须核查血钙与 25-OH-VD 并完成口腔安全评估。'
  };

  var METRIC_GROUPS = [
    { key: 'mineral_safety', title: '钙磷代谢与地舒单抗安全红线', desc: '注射前必须核查血钙、血磷与 25-OH-VD，严防严重低钙血症' },
    { key: 'bone_turnover', title: '骨转换与全身状态指标', desc: 'ALP 与 β-CTX 反映破骨抑制及成骨硬化壳修复动态' },
    { key: 'function_imaging', title: '关节功能与病灶随访', desc: 'MSTS 评分（离散节点）与影像病灶最大径变化' }
  ];

  var METRIC_DEFS = [
    {
      code: 'ca', title: '血钙 (Ca)', unit: 'mmol/L', group: 'mineral_safety', kind: 'numeric',
      refRange: '2.11 – 2.52 mmol/L',
      safetyNote: '安全红线：地舒单抗注射前必须确认血钙处于正常范围且无手足麻木/抽搐；常规联合钙剂 ≥500 mg/d。'
    },
    {
      code: 'p', title: '血磷 (P)', unit: 'mmol/L', group: 'mineral_safety', kind: 'numeric',
      refRange: '0.85 – 1.51 mmol/L',
      safetyNote: '地舒单抗强效抑制骨吸收期间易伴发低磷血症，需与血钙同步监测。'
    },
    {
      code: 'vit_d', title: '25-羟维生素 D', unit: 'ng/mL', group: 'mineral_safety', kind: 'numeric',
      refRange: '30.0 – 100.0 ng/mL',
      safetyNote: '安全红线：启动地舒单抗前需纠正维生素 D 缺乏（建议 ≥30 ng/mL），降低严重低钙发生率。'
    },
    {
      code: 'alp', title: '碱性磷酸酶 (ALP)', unit: 'U/L', group: 'bone_turnover', kind: 'numeric',
      refRange: '45 – 125 U/L',
      safetyNote: '骨形成与硬化壳重塑活跃度指标，术后骨愈合或地舒单抗起效期间可呈阶段性波动。'
    },
    {
      code: 'beta_ctx', title: '骨吸收标志物 (β-CTX)', unit: 'ng/mL', group: 'bone_turnover', kind: 'numeric',
      refRange: '0.10 – 0.58 ng/mL',
      safetyNote: '反映破骨细胞骨吸收活性；地舒单抗有效阻断 RANKL 后 β-CTX 通常显著下降。'
    },
    {
      code: 'hb', title: '血红蛋白 (Hb)', unit: 'g/L', group: 'bone_turnover', kind: 'numeric',
      refRange: '115 – 175 g/L',
      safetyNote: '评估围术期出血恢复与全身营养状况。'
    },
    {
      code: 'msts_score', title: 'MSTS 关节功能评分', unit: '分', group: 'function_imaging', kind: 'discrete',
      refRange: '24 – 30 分（满分 30）',
      safetyNote: '按术后 1/3/6/12 个月离散节点评估疼痛、功能、心理接受度、支具、行走与步态。'
    },
    {
      code: 'lesion_size', title: '病灶最大径 / 硬化壳', unit: 'mm', group: 'function_imaging', kind: 'numeric',
      refRange: '动态对比基线径线',
      safetyNote: '结合 X 线/CT 测量病灶最大径与周边骨皮质硬化壳厚度，评估局部稳定或复发迹象。'
    }
  ];

  var FICTIONAL_TRIALS = [
    {
      trialKey: 'NCT-DEMO-GCTB-01',
      title: '【示例】不可切除或骶骨骨巨细胞瘤地舒单抗延长给药间隔（Q12W vs Q4W）安全性观察研究',
      studyType: 'Interventional',
      status: 'Recruiting',
      country: '多中心（示例）',
      sourceUrl: 'https://clinicaltrials.gov/',
      fictional: true
    },
    {
      trialKey: 'NCT-DEMO-GCTB-02',
      title: '【示例】四肢 Campanacci II/III 级 GCTB 刮除骨水泥术后 MSTS 功能与局部复发登记队列',
      studyType: 'Observational',
      status: 'Active, not recruiting',
      country: '中国（示例）',
      sourceUrl: 'https://clinicaltrials.gov/',
      fictional: true
    }
  ];

  var REAL_SAMPLE_TRIALS = [];
  var SNAPSHOT_META = {
    snapshotDate: '2026-11-27',
    recordCount: 0,
    relevant: 0,
    channels: []
  };

  var PROFILES = {
    'gctb-a': {
      profileKey: 'gctb-a',
      name: '林同学',
      tag: '25岁 · 右股骨远端 Campanacci II 级刮除骨水泥术后功能康复期',
      is_demo: 1,
      createdOn: '2026-06-10',
      meta: {
        stageLabel: '25岁 · 刮除+骨水泥术后第 5 个月功能康复期',
        subtypeNote: '右股骨远端 Campanacci II 级 · H3F3A G34W 阳性 · 骨水泥（PMMA）填充',
        conditionNote: '右股骨远端骨巨细胞瘤（Campanacci II 级，刮除术+高速磨钻+骨水泥填充术后）',
        pathologyConfirmed: 'H3F3A G34W IHC 阳性，多核巨细胞富集，无恶变征象',
        genomicStatus: 'H3F3A p.Gly34Trp (G34W) 免疫组化阳性已确认',
        preferInterventional: false
      },
      actionPlan: [
        '按骨科康复计划进行右膝屈伸肌力训练，下月复诊记录第 6 个月 MSTS 关节功能评分。',
        '每 3–6 个月复查右股骨远端正侧位 X 线/CT 观察骨水泥界面，同时按期完成胸部 CT 肺部随访。',
        '日常保持血钙、血磷与 25-OH-VD 监测，如有局部隐痛加重或肿胀及时提前复诊。'
      ],
      workups: [
        { id: 'w-a1', date: '2026-06-10', category: '病理与基因', title: '右股骨远端穿刺活检 + H3F3A G34W IHC', status: '已确认', result: '典型骨巨细胞瘤，抗 H3.3 G34W 核强阳性', source: '本院病理科' },
        { id: 'w-a2', date: '2026-06-12', category: '原发灶影像', title: '右膝 X 线 + 增强 MRI', status: '已确认', result: '右股骨远端偏心性溶骨破坏 48 mm，皮质变薄完整（Campanacci II 级）', source: '本院放射科' },
        { id: 'w-a3', date: '2026-06-14', category: '肺部基线', title: '胸部高分辨 CT 平扫', status: '已确认', result: '双肺清晰，未见转移结节', source: '本院放射科' },
        { id: 'w-a4', date: '2026-10-20', category: '术后复查', title: '右股骨远端 X 线 + 胸部 CT 复查', status: '已确认', result: '骨水泥填充位置良好，界面稳定无透亮带；双肺未见异常', source: '本院骨肿瘤门诊' }
      ],
      labs: [
        { id: 'la-1', code: 'ca', value: 2.34, unit: 'mmol/L', date: '2026-06-12', org: '本院检验科', method: '生化', refRange: '2.11-2.52', source: '术前基线' },
        { id: 'la-2', code: 'ca', value: 2.28, unit: 'mmol/L', date: '2026-08-18', org: '本院检验科', method: '生化', refRange: '2.11-2.52', source: '术后 2 月' },
        { id: 'la-3', code: 'ca', value: 2.36, unit: 'mmol/L', date: '2026-10-20', org: '本院检验科', method: '生化', refRange: '2.11-2.52', source: '术后 4 月' },
        { id: 'la-4', code: 'p', value: 1.18, unit: 'mmol/L', date: '2026-06-12', org: '本院检验科', method: '生化', refRange: '0.85-1.51', source: '术前基线' },
        { id: 'la-5', code: 'p', value: 1.22, unit: 'mmol/L', date: '2026-10-20', org: '本院检验科', method: '生化', refRange: '0.85-1.51', source: '术后 4 月' },
        { id: 'la-6', code: 'vit_d', value: 26.4, unit: 'ng/mL', date: '2026-06-12', org: '本院检验科', method: '化学发光', refRange: '30-100', source: '术前基线' },
        { id: 'la-7', code: 'vit_d', value: 34.8, unit: 'ng/mL', date: '2026-10-20', org: '本院检验科', method: '化学发光', refRange: '30-100', source: '补充维D后' },
        { id: 'la-8', code: 'alp', value: 138, unit: 'U/L', date: '2026-06-12', org: '本院检验科', method: '生化', refRange: '45-125', source: '术前基线' },
        { id: 'la-9', code: 'alp', value: 112, unit: 'U/L', date: '2026-08-18', org: '本院检验科', method: '生化', refRange: '45-125', source: '术后 2 月' },
        { id: 'la-10', code: 'alp', value: 86, unit: 'U/L', date: '2026-10-20', org: '本院检验科', method: '生化', refRange: '45-125', source: '术后 4 月' },
        { id: 'la-11', code: 'beta_ctx', value: 0.62, unit: 'ng/mL', date: '2026-06-12', org: '本院检验科', method: '电化学发光', refRange: '0.10-0.58', source: '术前基线' },
        { id: 'la-12', code: 'beta_ctx', value: 0.34, unit: 'ng/mL', date: '2026-10-20', org: '本院检验科', method: '电化学发光', refRange: '0.10-0.58', source: '术后 4 月' },
        { id: 'la-13', code: 'hb', value: 136, unit: 'g/L', date: '2026-06-12', org: '本院检验科', method: '血常规', refRange: '115-175', source: '术前' },
        { id: 'la-14', code: 'hb', value: 142, unit: 'g/L', date: '2026-10-20', org: '本院检验科', method: '血常规', refRange: '115-175', source: '术后 4 月' },
        { id: 'la-15', code: 'msts_score', value: 18, unit: '分', date: '2026-07-22', org: '骨肿瘤康复门诊', method: 'MSTS 量表', refRange: '24-30', source: '术后 1 月' },
        { id: 'la-16', code: 'msts_score', value: 24, unit: '分', date: '2026-09-20', org: '骨肿瘤康复门诊', method: 'MSTS 量表', refRange: '24-30', source: '术后 3 月' },
        { id: 'la-17', code: 'msts_score', value: 27, unit: '分', date: '2026-11-20', org: '骨肿瘤康复门诊', method: 'MSTS 量表', refRange: '24-30', source: '术后 5 月' },
        { id: 'la-18', code: 'lesion_size', value: 48, unit: 'mm', date: '2026-06-12', org: '放射科', method: 'CT 测量', refRange: '基线 48mm', source: '术前' },
        { id: 'la-19', code: 'lesion_size', value: 0, unit: 'mm', date: '2026-10-20', org: '放射科', method: 'CT 测量', refRange: '刮除骨水泥填充', source: '术后无残余' }
      ],
      treatments: [
        {
          id: 'ta-1', kind: 'surgery', date: '2026-06-22', endDate: '2026-06-22',
          title: '右股骨远端病灶内刮除 + 高速磨钻 + 骨水泥（PMMA）填充术',
          category: '外科手术', org: '骨肿瘤科', status: '已完成',
          detail: '开窗彻底刮除肿瘤组织，高速磨钻打磨瘤腔壁，苯酚灭活后予以 PMMA 骨水泥填充并内固定保护关节面。'
        },
        {
          id: 'ta-2', kind: 'rehab', date: '2026-07-01', endDate: '2026-11-26',
          title: '下肢关节活动度与负重步态阶梯康复',
          category: '术后康复', org: '康复医学科', status: '进行中',
          detail: '术后 6 周起逐步部分负重，第 3 个月 MSTS 评分升至 24 分，第 5 个月达 27 分，已恢复日常步行。'
        }
      ],
      timeline: [
        { id: 'ev-a1', date: '2026-06-10', type: 'pathology', title: '活检确认 H3F3A G34W 阳性 GCTB', detail: '右股骨远端 Campanacci II 级，基线胸部 CT 阴性' },
        { id: 'ev-a2', date: '2026-06-22', type: 'surgery', title: '完成病灶内刮除 + 高速磨钻 + 骨水泥填充术', detail: '手术顺利，保留自身膝关节功能' },
        { id: 'ev-a3', date: '2026-09-20', type: 'followup', title: '术后 3 个月复查与 MSTS 评分 24 分', detail: '局部 X 线稳定，开始无拐正常步态训练' },
        { id: 'ev-a4', date: '2026-11-20', type: 'followup', title: '术后 5 个月 MSTS 评分 27 分', detail: '血钙、ALP 与 β-CTX 平稳，计划 6 个月复查胸部 CT' }
      ],
      questions: [
        { id: 'q-a1', text: '术后 6 个月及 1 年的右膝 CT 与胸部 CT 复查间隔是否维持每 3–6 个月一次？', answered: false },
        { id: 'q-a2', text: '目前骨水泥界面稳定，是否可以逐步恢复慢跑或低冲击游泳运动？', answered: false }
      ],
      documents: [
        { id: 'doc-a1', name: '右股骨远端病理及H3F3A_G34W报告.pdf', type: '病理报告', date: '2026-06-10', status: '已解析' },
        { id: 'doc-a2', name: '术后4月膝关节X线与胸部CT复查.pdf', type: '影像报告', date: '2026-10-20', status: '已解析' }
      ],
      reports: [
        { id: 'rep-a1', title: '右股骨远端病理及H3F3A_G34W报告.pdf', type: '病理报告', date: '2026-06-10', status: '已解析' },
        { id: 'rep-a2', title: '术后4月膝关节X线与胸部CT复查.pdf', type: '影像报告', date: '2026-10-20', status: '已解析' }
      ],
      savedTrials: [],
      journal: [
        { id: 'j-a1', date: '2026-11-20', mood: '稳步康复', note: '右膝屈伸角度进一步改善，平地步行无明显疼痛。', is_private: false }
      ]
    },
    'gctb-b': {
      profileKey: 'gctb-b',
      name: '张先生',
      tag: '36岁 · 骶骨 Campanacci III 级不可切除地舒单抗靶向与安全监测期',
      is_demo: 1,
      createdOn: '2026-05-08',
      meta: {
        stageLabel: '36岁 · 地舒单抗 120mg Q4W 维持与钙磷/口腔安全监测期',
        subtypeNote: '骶骨 S1–S3 Campanacci III 级 · H3F3A G34W 阳性 · 地舒单抗第 7 周期',
        conditionNote: '骶骨不可切除骨巨细胞瘤（Campanacci III 级，地舒单抗长期靶向控制中）',
        pathologyConfirmed: 'H3F3A G34W 阳性，骶骨富巨细胞病变，穿刺前已排除甲状旁腺棕色瘤',
        genomicStatus: 'H3F3A G34W 突变阳性（Sanger 测序确认）',
        preferInterventional: true
      },
      actionPlan: [
        '安全红线核对：每次注射地舒单抗（120 mg）前 48 小时内必须复查血钙（Ca）与血磷（P），每日坚持钙剂 600 mg + 维生素 D3 800 IU。',
        '口腔 ONJ 红线：用药期间保持每日温和刷牙与漱口，严禁自行拔牙或有创牙槽手术；若出现牙龈肿痛、颌骨酸痛或骨面暴露立即就诊口腔颌面外科。',
        '下周期复查增强 CT 评估骶骨硬化壳增厚情况，并按期复查胸部 CT 监测双肺。'
      ],
      workups: [
        { id: 'w-b1', date: '2026-05-08', category: '病理与基因', title: '骶骨穿刺活检 + H3F3A G34W 测序', status: '已确认', result: 'GCTB 确诊，H3F3A G34W 突变阳性；PTH 正常排除棕色瘤', source: '骨肿瘤病理中心' },
        { id: 'w-b2', date: '2026-05-12', category: '口腔安全基线', title: '地舒单抗前口腔全景片与牙周清理', status: '已确认', result: '拔除残根并完成龈上洁治，愈合后获准启动 RANKL 靶向治疗', source: '口腔颌面外科' },
        { id: 'w-b3', date: '2026-05-15', category: '原发灶影像', title: '骨盆增强 MRI + 骶骨三维 CT', status: '已确认', result: 'S1–S3 膨胀性溶骨病灶 68 mm，伴前方软组织肿块（Campanacci III 级）', source: '放射科' },
        { id: 'w-b4', date: '2026-11-10', category: '疗效复查', title: '骶骨 CT + 胸部 CT 复查', status: '已确认', result: '病灶周边形成明显连续高密度硬化壳，最大径缩至 54 mm；双肺未见转移', source: '放射科' }
      ],
      labs: [
        { id: 'lb-1', code: 'ca', value: 2.32, unit: 'mmol/L', date: '2026-05-14', org: '本院检验科', method: '生化', refRange: '2.11-2.52', source: '用药前基线' },
        { id: 'lb-2', code: 'ca', value: 2.08, unit: 'mmol/L', date: '2026-06-12', org: '本院检验科', method: '生化', refRange: '2.11-2.52', source: '负荷期一过性偏低' },
        { id: 'lb-3', code: 'ca', value: 2.21, unit: 'mmol/L', date: '2026-08-14', org: '本院检验科', method: '生化', refRange: '2.11-2.52', source: '加量补钙后' },
        { id: 'lb-4', code: 'ca', value: 2.29, unit: 'mmol/L', date: '2026-11-18', org: '本院检验科', method: '生化', refRange: '2.11-2.52', source: '第7周期前核对' },
        { id: 'lb-5', code: 'p', value: 1.12, unit: 'mmol/L', date: '2026-05-14', org: '本院检验科', method: '生化', refRange: '0.85-1.51', source: '基线' },
        { id: 'lb-6', code: 'p', value: 0.82, unit: 'mmol/L', date: '2026-06-12', org: '本院检验科', method: '生化', refRange: '0.85-1.51', source: '负荷期' },
        { id: 'lb-7', code: 'p', value: 1.04, unit: 'mmol/L', date: '2026-11-18', org: '本院检验科', method: '生化', refRange: '0.85-1.51', source: '维持期平稳' },
        { id: 'lb-8', code: 'vit_d', value: 21.5, unit: 'ng/mL', date: '2026-05-14', org: '本院检验科', method: '化学发光', refRange: '30-100', source: '基线偏低' },
        { id: 'lb-9', code: 'vit_d', value: 38.6, unit: 'ng/mL', date: '2026-11-18', org: '本院检验科', method: '化学发光', refRange: '30-100', source: '规律补充后' },
        { id: 'lb-10', code: 'alp', value: 164, unit: 'U/L', date: '2026-05-14', org: '本院检验科', method: '生化', refRange: '45-125', source: '基线' },
        { id: 'lb-11', code: 'alp', value: 118, unit: 'U/L', date: '2026-08-14', org: '本院检验科', method: '生化', refRange: '45-125', source: '维持期' },
        { id: 'lb-12', code: 'alp', value: 92, unit: 'U/L', date: '2026-11-18', org: '本院检验科', method: '生化', refRange: '45-125', source: '第7周期前' },
        { id: 'lb-13', code: 'beta_ctx', value: 0.94, unit: 'ng/mL', date: '2026-05-14', org: '本院检验科', method: '电化学发光', refRange: '0.10-0.58', source: '基线显著升高' },
        { id: 'lb-14', code: 'beta_ctx', value: 0.22, unit: 'ng/mL', date: '2026-08-14', org: '本院检验科', method: '电化学发光', refRange: '0.10-0.58', source: '地舒单抗起效' },
        { id: 'lb-15', code: 'beta_ctx', value: 0.16, unit: 'ng/mL', date: '2026-11-18', org: '本院检验科', method: '电化学发光', refRange: '0.10-0.58', source: '持续抑制' },
        { id: 'lb-16', code: 'hb', value: 132, unit: 'g/L', date: '2026-05-14', org: '本院检验科', method: '血常规', refRange: '115-175', source: '基线' },
        { id: 'lb-17', code: 'hb', value: 139, unit: 'g/L', date: '2026-11-18', org: '本院检验科', method: '血常规', refRange: '115-175', source: '维持期' },
        { id: 'lb-18', code: 'msts_score', value: 19, unit: '分', date: '2026-05-14', org: '骨肿瘤门诊', method: 'MSTS 量表', refRange: '24-30', source: '治疗前' },
        { id: 'lb-19', code: 'msts_score', value: 25, unit: '分', date: '2026-11-18', org: '骨肿瘤门诊', method: 'MSTS 量表', refRange: '24-30', source: '治疗 6 月' },
        { id: 'lb-20', code: 'lesion_size', value: 68, unit: 'mm', date: '2026-05-15', org: '放射科', method: 'CT 测量', refRange: '基线 68mm', source: '治疗前' },
        { id: 'lb-21', code: 'lesion_size', value: 54, unit: 'mm', date: '2026-11-10', org: '放射科', method: 'CT 测量', refRange: '硬化壳形成', source: '第6周期后' }
      ],
      treatments: [
        {
          id: 'tb-1', kind: 'denosumab', date: '2026-05-20', endDate: '2026-06-17',
          title: '地舒单抗（Denosumab）120 mg 负荷期（D1 / D8 / D15 / D29）',
          category: 'RANKL 靶向治疗', org: '骨肿瘤内科', status: '已完成',
          detail: '口腔清理愈合并补充维生素 D 后启动；D29 曾出现一过性轻度低钙（2.08 mmol/L），调整钙剂剂量后恢复。'
        },
        {
          id: 'tb-2', kind: 'denosumab', date: '2026-07-15', endDate: '2026-11-26',
          title: '地舒单抗 120 mg Q4W 维持治疗 + 钙剂/维生素 D 联合',
          category: 'RANKL 靶向维持', org: '骨肿瘤内科', status: '进行中',
          detail: '每 4 周注射一次，注射前均核查血钙、血磷及口腔黏膜无异常；β-CTX 由 0.94 降至 0.16 ng/mL，骶骨硬化壳形成。'
        }
      ],
      timeline: [
        { id: 'ev-b1', date: '2026-05-08', type: 'pathology', title: '骶骨活检确诊 GCTB（H3F3A G34W 阳性）', detail: 'Campanacci III 级不可切除，完成口腔全景片及牙周清理' },
        { id: 'ev-b2', date: '2026-05-20', type: 'denosumab', title: '启动地舒单抗 120 mg 负荷期治疗', detail: '同步口服钙剂与维生素 D3 预防低钙血症' },
        { id: 'ev-b3', date: '2026-06-12', type: 'safety', title: '负荷期血钙一过性偏低（2.08 mmol/L）', detail: '无抽搐症状，上调钙剂补充分次后回升至正常' },
        { id: 'ev-b4', date: '2026-11-10', type: 'followup', title: '第 6 周期复查：骶骨硬化壳形成、肿瘤缩至 54 mm', detail: '胸部 CT 阴性，口腔黏膜完整无 ONJ 迹象' }
      ],
      questions: [
        { id: 'q-b1', text: '目前骶骨硬化壳已较稳定，后续是否可评估延长地舒单抗给药间隔（如 Q8W 或 Q12W）以降低 ONJ 累积风险？', answered: false },
        { id: 'q-b2', text: '近期若需进行常规洗牙，是否只需非侵入性操作而避免深部牙周刮治？', answered: false }
      ],
      documents: [
        { id: 'doc-b1', name: '骶骨穿刺病理与H3F3A测序报告.pdf', type: '病理报告', date: '2026-05-08', status: '已解析' },
        { id: 'doc-b2', name: '地舒单抗前口腔安全评估记录.pdf', type: '口腔评估', date: '2026-05-12', status: '已解析' },
        { id: 'doc-b3', name: '第6周期骶骨CT与血钙磷化验单.pdf', type: '综合随访', date: '2026-11-10', status: '已解析' }
      ],
      reports: [
        { id: 'rep-b1', title: '骶骨穿刺病理与H3F3A测序报告.pdf', type: '病理报告', date: '2026-05-08', status: '已解析' },
        { id: 'rep-b2', title: '地舒单抗前口腔安全评估记录.pdf', type: '口腔评估', date: '2026-05-12', status: '已解析' },
        { id: 'rep-b3', title: '第6周期骶骨CT与血钙磷化验单.pdf', type: '综合随访', date: '2026-11-10', status: '已解析' }
      ],
      savedTrials: [],
      journal: [
        { id: 'j-b1', date: '2026-11-18', mood: '平稳安心', note: '第 7 周期注射前血钙 2.29 mmol/L，口腔黏膜无不适。', is_private: false }
      ]
    }
  };

  function buildDemoState() {
    var profiles = clone(PROFILES);
    var firstKey = 'gctb-a';
    return {
      appInfo: clone(APP_INFO),
      metricGroups: clone(METRIC_GROUPS),
      metricDefs: clone(METRIC_DEFS),
      fictionalTrials: clone(FICTIONAL_TRIALS),
      realSampleTrials: clone(REAL_SAMPLE_TRIALS),
      snapshotMeta: clone(SNAPSHOT_META),
      profiles: profiles,
      activeProfileKey: firstKey
    };
  }

  global.DEMO_DATA = {
    clone: clone,
    APP_INFO: APP_INFO,
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    FICTIONAL_TRIALS: FICTIONAL_TRIALS,
    REAL_SAMPLE_TRIALS: REAL_SAMPLE_TRIALS,
    SNAPSHOT_META: SNAPSHOT_META,
    PROFILES: PROFILES,
    buildDemoState: buildDemoState
  };
  global.GCTB_DEMO = global.DEMO_DATA;
})(typeof window !== 'undefined' ? window : globalThis);
