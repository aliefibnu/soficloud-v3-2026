import { Component, ChangeDetectionStrategy } from '@angular/core';
import { IndustryHero } from '../../sections/industry-hero/industry-hero';
import { ErpOverview } from '../../sections/erp-overview/erp-overview';
import { Difference } from '../../sections/difference/difference';
import { Infrastructure } from '../../sections/infrastructure/infrastructure';
import { Access } from '../../sections/access/access';
import { Operations } from '../../sections/operations/operations';
import { Modules } from '../../sections/modules/modules';
import { Benefits } from '../../sections/benefits/benefits';
import { WhySoficloud } from '../../sections/why-soficloud/why-soficloud';
import { Customers } from '../../sections/customers/customers';
import { Cta } from '../../sections/cta/cta';

@Component({
  selector: 'app-home',
  imports: [
    IndustryHero,
    ErpOverview,
    Difference,
    Infrastructure,
    Access,
    Operations,
    Modules,
    Benefits,
    WhySoficloud,
    Customers,
    Cta,
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <app-industry-hero />
    <app-erp-overview />
    <app-difference />
    <app-infrastructure />
    <app-access />
    <app-operations />
    <app-modules />
    <app-benefits />
    <app-why-soficloud />
    <app-customers />
    <app-cta />
  `,
})
export class Home {}
