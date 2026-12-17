import { TestBed } from '@angular/core/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

import { setupAdminStatsFallbackTranslations } from './admin-statistics.constants';

describe('setupAdminStatsFallbackTranslations', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
    });
  });

  it('does not mark unloaded languages as translated', () => {
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('fr', { ADMIN_STATS: {} });

    setupAdminStatsFallbackTranslations(translate);

    expect(translate.translations['fr']).toBeTruthy();
    expect(translate.translations['ar']).toBeUndefined();
    expect(translate.translations['en']).toBeUndefined();
  });
});
