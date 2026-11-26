/* 36 号 · 疾病概要数据（小巨宝 · 骨巨细胞瘤 GCTB） */
(function (global) {
  'use strict';

  global.DISEASE_PRIMER = {
    title: '骨巨细胞瘤（Giant Cell Tumor of Bone, GCTB）',
    subtitle: '第 ② 层患者向解释 · 不构成诊断或治疗选择 · 具体方案请以骨肿瘤主诊医生与 MDT 评估为准',
    disclaimer: '本页仅用于帮助患者与照护者理解公开医学指南与就诊沟通背景；「选哪个方案 / 何时停药或手术」固定出口：这一句需要问你的医生。',
    sections: [
      {
        id: 'definition',
        title: '定义',
        intro: '骨巨细胞瘤（GCTB，罕见病 #36）是一种好发于青壮年长骨骨端（如股骨远端、胫骨近端、桡骨远端）或骶骨/脊柱的局部侵袭性、富破骨细胞样巨细胞骨肿瘤。',
        points: [
          '分子病理特征：超过 90% 的 GCTB 携带组蛋白 H3.3 编码基因 H3F3A 的 p.Gly34Trp（G34W）错义突变，抗 H3.3 G34W 免疫组化染色是区分动脉瘤样骨囊肿（ABC）或棕色瘤的关键确诊依据。',
          '发病机制与局部侵袭：肿瘤基质细胞高表达 RANKL，持续激活破骨细胞样多核巨细胞引发溶骨破坏；虽绝大多数为良性交界性病变，但有较高局部复发率，约 1%–4% 可发生肺部转移。',
          '本工作台仅记录已确认的病理分型、Campanacci 分级、钙磷骨转换指标、地舒单抗给药与口腔安全核对及功能随访事实，不替代骨肿瘤专科诊断。'
        ],
        sources: [
          {
            org: 'Orphanet',
            doc: 'Giant cell tumor of bone (ORPHA:363976)',
            version: '官方罕见病目录条目',
            url: 'https://www.orpha.net/en/disease/detail/363976',
            entry: true,
            kind: 'hub',
            note: 'Orphanet 公开罕见病知识库条目'
          },
          {
            org: 'PubMed / WHO',
            doc: 'H3F3A G34W immunohistochemistry in giant cell tumor of bone',
            version: '分子病理参考入口',
            url: 'https://pubmed.ncbi.nlm.nih.gov/28248816/',
            original: true,
            kind: 'fulltext',
            note: 'PubMed 官方病理研究摘要页'
          }
        ]
      },
      {
        id: 'evidence',
        title: '医学资料规范和指南情况',
        intro: 'NCCN《骨肿瘤临床实践指南》、ESMO-EURACAN 骨肿瘤指南及 FDA 说明书均明确了 GCTB 的病理确诊、Campanacci 分级、地舒单抗安全红线与肺部随访规范。',
        points: [
          '外科分级与基线排查：影像学采用 Campanacci I/II/III 级评估骨皮质完整性与软组织侵犯；所有确诊患者均应完成基线胸部 CT 排查肺转移。',
          '安全红线一（低钙血症防控）：使用 RANKL 抑制剂地舒单抗前，必须纠正低钙血症与维生素 D 缺乏，常规补充钙剂和维生素 D，每次注射前核查血钙、血磷与 25-OH-VD。',
          '安全红线二（下颌骨坏死 ONJ 防控）：启动地舒单抗前必须完成全面口腔检查与必要牙科处理；治疗期间保持良好口腔卫生，严禁非必要侵入性拔牙或牙槽手术。'
        ],
        sources: [
          {
            org: 'NCCN',
            doc: 'NCCN Clinical Practice Guidelines in Oncology: Bone Cancer',
            version: '官方临床指南入口',
            url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1418',
            entry: true,
            kind: 'hub',
            note: '需在 NCCN 官网注册登录后查阅全文'
          },
          {
            org: 'ESMO / PubMed',
            doc: 'Bone sarcomas: ESMO-EURACAN-GENTURIS-ERN PaedCan Clinical Practice Guideline (PMID 34500044)',
            version: '2021 · PMID 34500044',
            url: 'https://pubmed.ncbi.nlm.nih.gov/34500044/',
            original: true,
            kind: 'fulltext',
            note: 'ESMO 骨肿瘤官方指南 PubMed 条目'
          }
        ]
      },
      {
        id: 'landscape',
        title: '目前治疗全景概要',
        ordering: {
          mode: 'source-order',
          sourceUrl: 'https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=125320',
          rationale: '按可切除病灶外科刮除/整块切除、不可切除或新辅助 RANKL 靶向治疗及术后长期随访的指南顺序列出，不作方案优劣排序'
        },
        intro: 'GCTB 的治疗强调在根治肿瘤与保留关节功能之间取得平衡，核心路径包括外科刮除/重建与 RANKL 靶向治疗（地舒单抗）。',
        points: [
          '病灶内刮除术与辅助灭活：适用于大多数四肢 Campanacci I/II 级及部分 III 级病灶，联合高速磨钻、苯酚/液氮/氩气刀局部辅助处理及骨水泥（PMMA）或植骨填充，术后追踪 MSTS 关节功能评分。',
          '整块切除（En bloc）与重建：对于骨皮质广泛破坏、关节面塌陷或多次复发的病灶，由骨肿瘤外科评估整块切除及肿瘤型假体/异体骨重建。',
          '地舒单抗（Denosumab）靶向治疗：用于不可切除、骶骨/脊柱复杂部位、复发转移或术前新辅助降期；标准方案为 120 mg 皮下注射（第 1、8、15、29 天负荷后每 4 周一次）。以上全景仅列公开医学路径，不代表任何一项适合你，具体「是否适用地舒单抗或何种手术方式」，这一句需要问你的医生。'
        ],
        table: {
          head: ['管理阶段', '公开指南常见路径（不替代个体化医嘱）'],
          rows: [
            ['可切除四肢病灶', '病灶内刮除 + 高速磨钻/局部辅助灭活 + 骨水泥或植骨填充；必要时整块切除重建'],
            ['不可切除 / 骶骨脊柱 / 降期', '地舒单抗 120 mg（D1/8/15/29 后 Q4W）+ 口腔基线清理 + 钙剂及维生素 D 补充'],
            ['术后与长期随访', '离散节点 MSTS 关节功能评分 + 原发灶 X 线/CT/MRI + 定期胸部 CT 肺部监测']
          ]
        },
        sources: [
          {
            org: 'FDA / DailyMed',
            doc: 'XGEVA (denosumab) injection — Giant Cell Tumor of Bone Prescribing Information',
            version: 'FDA 官方说明书入口',
            url: 'https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=125320',
            entry: true,
            kind: 'hub',
            note: 'FDA 官方药物说明书与安全警告查询入口'
          }
        ]
      },
      {
        id: 'trend',
        title: '发展趋势',
        intro: '以下仅列已发表或已公开登记的客观临床研究进展，不作疗效推荐或预后推断。',
        points: [
          '地舒单抗降阶梯与延长间隔：多项临床研究正在评估长期稳定患者将给药间隔由每 4 周延长至每 8 周或 12 周，以减少下颌骨坏死（ONJ）与非典型股骨骨折等累积毒性。',
          '新辅助短疗程与手术边界优化：针对术前地舒单抗形成厚硬化壳可能增加刮除术残留复发风险的临床争议，国际多中心研究正探索最佳术前疗程窗与术中导航辅助。',
          'H3F3A G34W 分子监测与新型抗 RANKL 生物类似药：针对不可切除或肺转移 GCTB 的新型靶向及随访方案正持续在 ClinicalTrials.gov 登记推进。'
        ],
        sources: [
          {
            org: 'ClinicalTrials.gov',
            doc: 'Giant Cell Tumor of Bone Clinical Trials Registry',
            version: '官方临床试验检索入口',
            url: 'https://clinicaltrials.gov/search?cond=Giant+Cell+Tumor+of+Bone',
            entry: true,
            kind: 'hub',
            note: 'ClinicalTrials.gov GCTB 官方登记研究列表'
          }
        ]
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
