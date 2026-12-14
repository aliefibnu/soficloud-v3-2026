import { FeatureDetail, FeaturePageContent } from '../features/feature-page';

/* Source: soficloud.com/strategy-Implementasi (English copy, edited). */

const DETAILS: FeatureDetail[] = [
  {
    id: 'project-preparation',
    label: $localize`Stage 1 / Project Preparation`,
    title: $localize`Set Clear Goals and Roles From Day One.`,
    accent: $localize`Clear Goals and Roles`,
    intro:
      $localize`Large, important projects need clear and detailed direction on what they must achieve, and everyone involved must understand their role. Project Preparation settles:`,
    icon: 'bi-flag',
    points: [
      {
        title: $localize`Project Kick-Off Presentation`,
        text: $localize`The main output of this stage: detailed direction for the project, so everyone shares the same understanding and knows their role.`,
      },
    ],
    list: [
      { title: $localize`Objectives`, text: $localize`what the project must achieve` },
      { title: $localize`Scope`, text: $localize`of the software to be used` },
      { title: $localize`Project leaders`, text: $localize`from your company and from us` },
      { title: $localize`Users`, text: $localize`the divisions and people involved` },
      { title: $localize`Data`, text: $localize`what is needed and who is responsible` },
      { title: $localize`Schedule`, text: $localize`including the go-live target` },
      { title: $localize`Supporting devices`, text: $localize`for running the software` },
    ],
  },
  {
    id: 'business-blueprint',
    label: $localize`Stage 2 / Business Blueprint`,
    title: $localize`Agree on How Your Business Will Run.`,
    accent: $localize`How Your Business Will Run`,
    icon: 'bi-diagram-3',
    points: [
      {
        title: $localize`Focus Group Discussions`,
        text: $localize`Review your current business processes in detail and plan improvements, including any adjustments and additions the system needs.`,
      },
      {
        title: $localize`Signed SOPs for Every Division`,
        text: $localize`The output is a detailed SOP for each division covering the agreed processes. The blueprint is shared with everyone involved and signed jointly, so all parties have the same understanding.`,
      },
    ],
  },
  {
    id: 'realization',
    label: $localize`Stage 3 / Realization`,
    title: $localize`Configure and Build Around Your SOPs.`,
    accent: $localize`Your SOPs`,
    icon: 'bi-code-square',
    points: [
      {
        title: $localize`Modules That Match the Blueprint`,
        text: $localize`Our team makes sure each module follows the agreed SOPs and modifies modules where needed, on an agreed schedule. Your users test every change thoroughly, monitored by a dedicated project team.`,
      },
      {
        title: $localize`Agile Development`,
        text: $localize`We work in an Agile way, with close, frequent interaction between our developers and your users so the solution is delivered on time.`,
      },
    ],
  },
  {
    id: 'final-preparation',
    label: $localize`Stage 4 / Final Preparation`,
    title: $localize`Test Everything Before Go-Live.`,
    accent: $localize`Before Go-Live`,
    intro:
      $localize`Final preparation tests the system as a whole. Our team and your users run a detailed joint simulation of the agreed SOPs on the finished system.`,
    icon: 'bi-clipboard-check',
    points: [],
    list: [
      { title: $localize`System testing`, text: $localize`against the agreed SOPs` },
      { title: $localize`Training`, text: $localize`for all users` },
      { title: $localize`Cut-off data`, text: $localize`all initial data prepared` },
      { title: $localize`Devices`, text: $localize`everything needed is ready` },
      { title: $localize`Everything else`, text: $localize`the system needs to run` },
    ],
  },
  {
    id: 'go-live',
    label: $localize`Stage 5 / Go Live & Support`,
    title: $localize`Go Live With a Team Behind You.`,
    accent: $localize`a Team Behind You`,
    icon: 'bi-rocket-takeoff',
    points: [
      {
        title: $localize`Monitored Go-Live`,
        text: $localize`The system goes into daily use. Internal and external monitoring teams make sure everything works well, and live monitoring shows where performance can be improved.`,
      },
      {
        title: $localize`Ongoing Support`,
        text: $localize`Our team keeps solving issues as they come up, whether in system configuration, master data changes or transaction recording, and can retrain users who need it.`,
      },
    ],
  },
];

export const IMPLEMENTATION_PAGE: FeaturePageContent = {
  hero: {
    label: $localize`ERP IMPLEMENTATION STRATEGY`,
    title: $localize`A Proven Path`,
    titleAccent: $localize`From Manual to Integrated.`,
    description:
      $localize`Implementing ERP involves almost every division and takes real discipline, and many companies have invested heavily in ERP only to see the implementation fail. Our tested methodology has helped many clients move from manual systems to integrated software.`,
  },
  flow: {
    title: $localize`Implementation roadmap`,
    steps: [
      { icon: 'bi-flag', title: $localize`Project Preparation`, text: $localize`Goals, scope, team and schedule` },
      { icon: 'bi-diagram-3', title: $localize`Business Blueprint`, text: $localize`Agreed processes and signed SOPs` },
      { icon: 'bi-code-square', title: $localize`Realization`, text: $localize`Configure and build, the Agile way` },
      { icon: 'bi-clipboard-check', title: $localize`Final Preparation`, text: $localize`Testing, training and cut-off data` },
      { icon: 'bi-rocket-takeoff', title: $localize`Go Live & Support`, text: $localize`Monitoring and ongoing support` },
    ],
  },
  details: DETAILS,
};
