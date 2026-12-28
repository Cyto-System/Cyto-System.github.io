import React from 'react';
import type { Lang } from '../../lib/cytoDomain';
import { CoSciArchitecture } from './CoSciArchitecture';
import { CoSciResults } from './CoSciResults';
import { CoSciCaseFilms } from './CoSciCaseFilms';
import { CoSciCaseComparison } from './CoSciCaseComparison';
import { EyebrowHeading, ModelIntro } from './shared';

export const CoScientistPanel: React.FC<{ lang: Lang }> = ({ lang }) => {
  const zh = lang === 'zh';
  return (
    <div className="space-y-14 sm:space-y-16">
      <ModelIntro
        lang={lang}
        logo="/assets/coscientist/cytoco-logo.png"
        eyebrow="04 / CYTO.COSCIENTIST"
        name="Cyto.CoScientist"
        tagline={zh ? '基于 Re²Act 的自主生命科学研究智能体' : 'Drift-Resistant Autonomous Biological Discovery with Re²Act'}
        description={
          zh
            ? 'Cyto.CoScientist 通过 Re²Act（推理、修订、行动）开展生物信息学算法开发与开放式多组学研究。新证据出现时，智能体可以重启搁置的研究分支，修订假设、程序和分析方案。这种在模型参数固定时持续修订研究决策的过程称为任务内递归自改进（RSI）。'
            : 'Cyto.CoScientist uses Re²Act (Reason–Revise–Act) to develop bioinformatics algorithms and investigate open-ended multi-omics questions. As evidence changes, the agent can reopen a shelved branch and revise its hypotheses, programs or study design. This enables recursive self-improvement (RSI) within a study while model parameters stay fixed.'
        }
        subnav={[
          { href: '#cosci-architecture', label: zh ? '系统架构' : 'Architecture' },
          { href: '#cosci-cases', label: zh ? '五项研究案例' : 'Five case studies' },
          { href: '#cosci-results', label: zh ? '研究结果' : 'Study results' },
        ]}
        githubUrl="https://github.com/Cyto-System/Cyto.CoScientist"
        paperUrl="https://arxiv.org/abs/2611.37495"
        paperLabel={zh ? '技术报告（arXiv）' : 'Technical report (arXiv)'}
      />
      <div className="pt-12 sm:pt-14 border-t border-emerald-950/[0.08]">
        <CoSciArchitecture lang={lang} />
      </div>
      <div className="pt-12 sm:pt-14 border-t border-emerald-950/[0.08]">
        <div className="space-y-7 sm:space-y-8">
          <EyebrowHeading
            id="cosci-cases"
            index="02"
            kicker="CASE STUDIES"
            title={zh ? '五项研究案例' : 'Five case studies'}
            accent={zh ? '算法开发与开放式生信研究' : 'Algorithm development and open-ended bioinformatics inquiry'}
          />
          <CoSciCaseComparison lang={lang} />
          <CoSciCaseFilms lang={lang} />
        </div>
      </div>
      <div className="pt-12 sm:pt-14 border-t border-emerald-950/[0.08]">
        <CoSciResults lang={lang} />
      </div>
    </div>
  );
};
