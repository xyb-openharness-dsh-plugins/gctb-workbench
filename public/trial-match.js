/* 35 号 · 临床试验展示层粗筛纯函数（小巨宝 · 骨巨细胞瘤 GCTB）
 * 规则：
 * 1. 可被 Node new Function 直接加载（无 ESM import/export 语法）；
 * 2. 仅从患者已确认档案字段与试验快照真实字段（title/studyType）对照；
 * 3. 待确认字段按 0 计（不送分），可对照项 < 2 不给百分数（返回 pct: null）；
 * 4. 证据链三态（match / mismatch / unknown），mismatch(✕) 与 unknown(?) 排在前面。
 */
(function (global) {
  'use strict';

  var GCTB_TITLE_RE = /(giant cell tumor|gctb|osteoclastoma|denosumab|rankl|h3f3a|g34w|bone tumor|骨巨细胞瘤|地舒单抗)/i;
  var STRICT_GCTB_RE = /(giant cell tumor|gctb|osteoclastoma|骨巨细胞瘤)/i;
  var INTERVENTIONAL_RE = /interventional|干预/i;
  var OBSERVATIONAL_RE = /observational|观察/i;

  function normText(v) {
    return String(v == null ? '' : v).trim();
  }

  function statusRank(s) {
    if (s === 'mismatch') return 0;
    if (s === 'unknown') return 1;
    return 2;
  }

  function matchTrial(profileFacts, trial) {
    var facts = profileFacts && typeof profileFacts === 'object' ? profileFacts : {};
    var title = normText(trial && trial.title);
    var studyType = normText(trial && trial.studyType);
    var evidence = [];

    // 1. 疾病范围对照
    var conditionNote = normText(facts.conditionNote);
    if (!conditionNote) {
      evidence.push({
        label: '疾病范围对照',
        status: 'unknown',
        patientValue: '档案未填写已确认病理/影像记录',
        requirement: title || '研究标题未标明',
        source: '档案基础字段 · 待确认'
      });
    } else if (STRICT_GCTB_RE.test(title) || (GCTB_TITLE_RE.test(title) && /骨巨细胞瘤|GCTB|Giant Cell Tumor|地舒单抗|H3F3A|Campanacci/i.test(conditionNote))) {
      evidence.push({
        label: '疾病范围对照',
        status: 'match',
        patientValue: conditionNote,
        requirement: '标题命中 GCTB / RANKL 靶向研究范围',
        source: '已确认临床记录'
      });
    } else {
      evidence.push({
        label: '疾病范围对照',
        status: 'mismatch',
        patientValue: conditionNote,
        requirement: title ? ('标题「' + title.slice(0, 48) + '」未见 GCTB 相关关键词') : '研究标题缺失',
        source: '已确认临床记录'
      });
    }

    // 2. 研究类型对照
    var preferInterventional = facts.preferInterventional;
    if (preferInterventional === undefined || preferInterventional === null || !studyType) {
      evidence.push({
        label: '研究类型对照',
        status: 'unknown',
        patientValue: preferInterventional == null ? '未设定是否优先干预性研究' : String(preferInterventional),
        requirement: studyType || '研究类型字段缺失（条目无法结构化）',
        source: '患者偏好 / 快照 studyType'
      });
    } else if ((preferInterventional && INTERVENTIONAL_RE.test(studyType)) || (!preferInterventional && OBSERVATIONAL_RE.test(studyType))) {
      evidence.push({
        label: '研究类型对照',
        status: 'match',
        patientValue: preferInterventional ? '关注干预性治疗研究' : '关注观察性/随访研究',
        requirement: studyType,
        source: '快照 studyType'
      });
    } else {
      evidence.push({
        label: '研究类型对照',
        status: 'mismatch',
        patientValue: preferInterventional ? '关注干预性治疗研究' : '关注观察性/随访研究',
        requirement: studyType,
        source: '快照 studyType'
      });
    }

    // 3. 病理/影像已确认状态对照
    var pathologyConfirmed = normText(facts.pathologyConfirmed);
    if (!pathologyConfirmed) {
      evidence.push({
        label: '病理与分级记录',
        status: 'unknown',
        patientValue: '待确认（尚未登记已确认病理或 Campanacci 分级依据）',
        requirement: '临床研究通常要求明确的组织学或影像分级证据',
        source: '溯源与检查记录 · 待确认'
      });
    } else if (/已确认|骨巨细胞瘤|GCTB|H3F3A|G34W|刮除|地舒单抗/.test(pathologyConfirmed)) {
      evidence.push({
        label: '病理与分级记录',
        status: 'match',
        patientValue: pathologyConfirmed,
        requirement: '具备已确认病理或影像分级依据（具体亚型以方案为准）',
        source: '溯源与检查记录'
      });
    } else {
      evidence.push({
        label: '病理与分级记录',
        status: 'mismatch',
        patientValue: pathologyConfirmed,
        requirement: '需明确 GCTB 相关病理依据',
        source: '溯源与检查记录'
      });
    }

    // 4. 分子检测（H3F3A G34W）对照
    var genomicStatus = normText(facts.genomicStatus);
    if (!genomicStatus) {
      evidence.push({
        label: 'H3F3A G34W 分子检测',
        status: 'unknown',
        patientValue: '待确认（尚未登记 H3F3A G34W 免疫组化或测序结果）',
        requirement: '部分骨巨细胞瘤研究要求确认 H3F3A G34W 状态',
        source: '病理与基因 · 待确认'
      });
    } else {
      evidence.push({
        label: 'H3F3A G34W 分子检测',
        status: 'match',
        patientValue: genomicStatus,
        requirement: '已具备分子病理检测记录，可用于入排细项核对',
        source: '病理与基因'
      });
    }

    evidence.sort(function (a, b) {
      return statusRank(a.status) - statusRank(b.status);
    });

    var comparable = evidence.filter(function (e) { return e.status !== 'unknown'; }).length;
    var matched = evidence.filter(function (e) { return e.status === 'match'; }).length;
    var pct = comparable < 2 ? null : Math.round((matched / evidence.length) * 100);
    var tier = pct === null ? 'insufficient' : (pct >= 75 ? 'high' : (pct >= 40 ? 'medium' : 'low'));
    var tierLabel = tier === 'high' ? '字段都对得上' : (tier === 'medium' ? '部分对得上' : (tier === 'low' ? '仅少量对得上' : '待补充'));

    return {
      pct: pct,
      tier: tier,
      tierLabel: tierLabel,
      matched: matched,
      comparable: comparable,
      total: evidence.length,
      denomText: matched + ' / ' + evidence.length + ' 项对得上（可对照 ' + comparable + ' 项，待确认按 0 计 · 仅登记字段对照，不是入组资格）',
      evidence: evidence
    };
  }

  global.TrialMatch = { matchTrial: matchTrial };
  global.GCTB_TRIAL_MATCH = global.TrialMatch;
})(typeof window !== 'undefined' ? window : globalThis);
