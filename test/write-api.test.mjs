import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { EventEmitter } from 'node:events';
import { Workbench, ENTRY_KINDS } from '../dsh/workbench.js';
import { readJsonBody } from '../dsh/server.js';

test('write-api: coexistence (2 demo + 1 user = 3), 8-kind write+readback, 2 privacy modes + export filter', () => {
  const dir = mkdtempSync(join(tmpdir(), 'gctb-write-'));
  const wb = new Workbench({ root: dir, tokenFile: join(dir, 'tok') });
  try {
    const created = wb.createProfile({ name: '王测试', tag: '自建随访', facts: { conditionNote: '左胫骨近端骨巨细胞瘤术后随访' } });
    assert.equal(created.ok, true);
    assert.equal(created.is_demo, 0);

    const list = wb.listProfiles();
    assert.equal(list.length, 3);
    assert.equal(list.filter((p) => p.is_demo === 1).length, 2);
    assert.equal(list.filter((p) => p.is_demo === 0).length, 1);

    const pk = created.profileKey;
    assert.equal(ENTRY_KINDS.length, 8);
    wb.addEntry(pk, 'workup', { title: 'H3F3A G34W 免疫组化与增强 MRI', result: 'G34W 阳性，Campanacci II 级', status: '已确认' });
    wb.addEntry(pk, 'lab', { code: 'ca', value: 2.31, date: '2026-11-27', org: '甲院' });
    wb.addEntry(pk, 'treatment', { title: '地舒单抗 120mg 皮下注射', date: '2026-11-27', detail: '注射前血钙正常、口腔无异常' });
    wb.addEntry(pk, 'question', { text: '下次复查胸部 CT 与 MSTS 评估间隔是否维持 3 个月？' });
    wb.addEntry(pk, 'hospital', { name: '示例医院', role: '骨肿瘤科' });
    wb.addEntry(pk, 'report', { title: '病理与影像复查报告', date: '2026-11-27' });
    wb.addEntry(pk, 'doc', { title: 'H3F3A 病理报告', date: '2026-11-27' });
    const mRes = wb.addEntry(pk, 'mind', { kind: 'feel', role: '患者', text: '记录一条康复感受', is_private: false });

    const boot = wb.bootstrap();
    const u = boot.profiles[pk];
    assert.equal(u.workups.length, 1);
    assert.equal(u.labs.length, 1);
    assert.equal(u.labs[0].value, 2.31);
    assert.equal(u.treatments.length, 1);
    assert.equal(u.questions.length, 1);
    assert.equal(u.hospitals.length, 1);
    assert.equal(u.reports.length, 1);
    assert.equal(u.docs.length, 1);
    assert.equal(u.mind.length, 1);

    wb.setPrivacy(pk, 'mind', mRes.id, true);
    assert.equal(wb.exportProfile(pk).mind.length, 0);

    wb.setPrivacy(pk, 'mind', 'feel0', false);
    assert.equal(wb.exportProfile(pk).mind.length, 1);

    assert.throws(() => wb.addEntry('non-existent', 'lab', { code: 'ca', value: 2.3 }), /档案不存在/);
    assert.throws(() => wb.addEntry(pk, 'unknown-kind', {}), /不支持的记录类型/);
  } finally {
    wb.close();
    rmSync(dir, { recursive: true, force: true });
  }
});

test('readJsonBody enforces size limit (413) and bad JSON (400)', async () => {
  const reqBig = new EventEmitter();
  const pBig = readJsonBody(reqBig, 100);
  reqBig.emit('data', Buffer.alloc(150, 'a'));
  reqBig.emit('end');
  await assert.rejects(pBig, (e) => e.statusCode === 413);

  const reqBad = new EventEmitter();
  const pBad = readJsonBody(reqBad, 100);
  reqBad.emit('data', Buffer.from('{bad-json'));
  reqBad.emit('end');
  await assert.rejects(pBad, (e) => e.statusCode === 400);
});
