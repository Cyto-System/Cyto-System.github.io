import React from 'react';
import type { Lang } from '../../lib/cytoDomain';
import { EyebrowHeading } from './shared';

export const CoSciResults: React.FC<{ lang: Lang }> = ({ lang }) => {
  const zh = lang === 'zh';
  return (
    <div className="space-y-8">
        <EyebrowHeading
          id="cosci-results"
          index="03"
          kicker="STUDY RESULTS"
          title={zh ? '研究结果' : 'Study results'}
          accent={zh ? '两项算法评估与三项开放式生信研究' : 'Two algorithm evaluations and three open-ended bioinformatics studies'}
        />
      <section aria-labelledby="cosci-algorithm-results" className="space-y-4">
        <h4 id="cosci-algorithm-results" className="text-lg font-semibold text-[#0C261B]">{zh ? '算法开发：定量评估' : 'Algorithm development: quantitative evaluation'}</h4>
        <div className="grid gap-4 lg:grid-cols-2">
          {[
            {
              title: zh ? 'OpenProblems · 单细胞 RNA 测序去噪' : 'OpenProblems · Single-cell RNA-seq denoising',
              preview: 'openproblems-benchmark.png', original: 'openproblems-fig5.png',
              source: zh ? '查看去噪基准比较（正文图 5a）' : 'View denoising benchmarks (Fig. 5a)',
              alt: zh ? '三组织平均 MSE（越低越好）：ALRA 0.2813，DCA 0.2346，MAGIC 0.2013，Cyto.CoScientist 0.1919。' : 'Three-tissue mean MSE (lower is better): ALRA 0.2813, DCA 0.2346, MAGIC 0.2013, Cyto.CoScientist 0.1919.',
              result: zh ? '改用图传播算子后，最终算法在三种组织上的均方误差均低于 MAGIC。等权平均 MSE 为 0.1919，比 MAGIC 的 0.2013 低 4.7%。' : 'The final graph-propagation denoiser reduced mean squared error relative to MAGIC in all three tissues. Equally weighted mean MSE was 0.1919 versus 0.2013 for MAGIC, a 4.7% reduction.',
            },
            {
              title: zh ? 'TCGA-LUAD · 多组学生存预测' : 'TCGA-LUAD · Multi-omics survival prediction',
              preview: 'luad-benchmark.png', original: 'luad-table-s6.png',
              source: zh ? '查看生存预测基准比较（补充表 S6）' : 'View survival prediction benchmarks (Table S6)',
              alt: zh ? 'Harrell C 指数（越高越好）：匹配复现的 DeepProg 为 0.5950，Cyto.CoScientist 为 0.6458。' : 'Harrell’s C-index (higher is better): matched DeepProg 0.5950, Cyto.CoScientist 0.6458.',
              result: zh ? '在相同的 336 人训练集和 84 人评估集上，Cyto.CoScientist 的 C 指数为 0.6458，比匹配复现的 DeepProg（0.5950）高 0.0508。评估集的得分参与了模型选择，仍需在独立队列验证。' : 'On the same split of 336 training and 84 evaluation patients, the C-index reached 0.6458, up 0.0508 from matched DeepProg (0.5950). Scores on the evaluation split informed model selection. External validation remains open.',
            },
          ].map(({ title, original, source, preview, alt, result }) => (
            <article key={preview} className="flex flex-col gap-3 rounded-xl border border-emerald-950/10 bg-white p-5">
              <h5 className="font-semibold text-[#0C261B]">{title}</h5>
              <a href={`/assets/coscientist/results/${original}`} target="_blank" rel="noreferrer" className="flex flex-1 flex-col justify-between rounded-md focus-visible:outline-2 focus-visible:outline-emerald-700">
                <img src={`/assets/coscientist/results/${preview}`} width={415} height={407} alt={alt} className="h-auto w-full max-w-[360px] self-center" />
                <span className="mt-2 text-xs font-semibold text-emerald-800 underline underline-offset-2">{source}</span>
              </a>
              <p className="text-sm leading-relaxed text-slate-700">{result}</p>
            </article>
          ))}
        </div>
      </section>
      <section aria-labelledby="cosci-inquiry-results" className="space-y-4">
        <h4 id="cosci-inquiry-results" className="text-lg font-semibold text-[#0C261B]">
          {zh ? '开放式生信研究：主要发现与后续计划' : 'Open-ended bioinformatics: findings and next steps'}
        </h4>
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            {
              panel: '10a',
              preview: 'sepsis-panel.png',
              original: 'fig3_sepsis_round2_findings.png',
              caption: zh ? '同一患者第 1 天至第 7 天的苯丙氨酸变化' : 'Day 1 to day 7 phenylalanine changes within patients',
              title: zh ? '脓毒症死亡风险' : 'Sepsis mortality',
              finding: zh ? '在 20 名患者第 1 天与第 7 天的配对样本中，以另外 19 种氨基酸为参照，苯丙氨酸的相对水平在死亡组和存活组平均均下降。死亡组降幅较小，但组间差异的 95% 置信区间包含零。' : 'In paired day 1 and day 7 samples from 20 patients, phenylalanine declined on average in both groups relative to 19 other amino acids. The decline was smaller in non-survivors, but the 95% confidence interval for the difference included zero.',
              nextStep: zh ? '在独立脓毒症队列中，利用第 1 天和第 7 天的配对血浆样本，检验 28 天内死亡患者的苯丙氨酸相对降幅是否小于存活患者。' : 'Use paired day 1 and day 7 plasma samples from an independent sepsis cohort to test whether the relative decline in phenylalanine is smaller in patients who die within 28 days than in survivors.',
            },
            {
              panel: '11c',
              preview: 'escc-panel.png',
              original: 'fig1_escc_bcell_decoupling.png',
              caption: zh ? '记忆 B 细胞比例变化与状态内 TOP2A 表达' : 'Memory B-cell proportions and within-state TOP2A expression',
              title: zh ? '食管鳞癌淋巴结转移' : 'Lymph node metastasis in esophageal squamous cell carcinoma',
              finding: zh ? '在 12 名患者的配对淋巴结中，转移灶的记忆 B 细胞占比平均低 17.0 个百分点。10 名可评估患者的记忆 B 细胞内 TOP2A 表达均升高。多数标注为 B 细胞的 CXCL13 阳性细胞也带有 T 细胞标志，信号来源仍待确认。' : 'Across 12 paired comparisons, the memory B-cell share averaged 17.0 percentage points lower in metastatic nodes. TOP2A expression within memory B cells rose in all 10 evaluable pairs. Most CXCL13-positive cells labeled as B cells also carried T-cell markers, leaving the cellular source uncertain.',
              nextStep: zh ? '在同一患者的配对淋巴结切片上原位定位 CXCL13 RNA，依据细胞边界区分信号来自 B 细胞还是邻近细胞。' : 'Localize CXCL13 RNA in paired lymph node sections from the same patient and use cell boundaries to distinguish transcripts in B cells from those in neighboring cells.',
            },
            {
              panel: '13e',
              preview: 'anzhen-panel.png',
              original: 'fig1_anzhen_single_dual_smad3.png',
              caption: zh ? '13 例患者中 SMAD3 区域的甲基化与染色质可及性' : 'SMAD3 methylation and chromatin accessibility across 13 cases',
              title: zh ? '急性主动脉夹层五组学研究' : 'Five-omics analysis of acute aortic dissection',
              finding: zh ? '在 13 名患者中，SMAD3 区域的血浆游离 DNA 甲基化与外周血单个核细胞染色质可及性呈负相关（ρ = −0.841，48 项比较校正后 q = 0.0091）。这一跨材料关联尚无法确定细胞内的调控机制。另有 3 人携带 CP6B 变异，其余 15 人的基因型未知。' : 'Across 13 cases, plasma cell-free DNA methylation at SMAD3 correlated inversely with chromatin accessibility in peripheral blood mononuclear cells (ρ = −0.841, q = 0.0091 across 48 comparisons). This leaves the cellular mechanism unresolved. Three participants carried a CP6B variant and the other 15 had unknown genotypes.',
              nextStep: zh ? '在独立主动脉夹层队列中检验 SMAD3 区域甲基化与染色质可及性的负相关。另对原队列全体参与者完成 CP6B 分型，再评估其等位基因效应。' : 'Test whether the inverse association between SMAD3 methylation and chromatin accessibility replicates in an independent aortic dissection cohort. Genotype CP6B in all participants in the original cohort before assessing allelic effects.',
            },
          ].map(({ title, finding, nextStep, preview, original, panel, caption }) => (
            <article key={title} className="space-y-3 rounded-xl border border-emerald-950/10 bg-white p-5">
              <h5 className="font-semibold text-[#0C261B]">{title}</h5>
              <figure className="space-y-2">
                <a href={`/assets/coscientist/results/${original}`} target="_blank" rel="noreferrer" className="group block rounded-md focus-visible:outline-2 focus-visible:outline-emerald-700">
                  <img src={`/assets/coscientist/results/${preview}`} loading="lazy" alt={caption} className="aspect-[6/5] w-full object-contain" />
                  <span className="mt-2 inline-block text-xs font-semibold text-emerald-800 underline underline-offset-2">{zh ? `正文图 ${panel} · 查看完整原图` : `Fig. ${panel} · View full figure`}</span>
                </a>
                <figcaption className="text-sm font-medium leading-snug text-[#29483A]">{caption}</figcaption>
              </figure>
              <p className="text-sm leading-relaxed text-slate-700">{finding}</p>
              <p className="border-t border-emerald-950/10 pt-3 text-sm leading-relaxed text-slate-600">
                <strong className="font-semibold text-[#29483A]">{zh ? '后续计划：' : 'Next steps: '}</strong>
                {nextStep}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
