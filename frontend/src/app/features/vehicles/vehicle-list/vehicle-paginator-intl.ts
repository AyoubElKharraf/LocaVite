import { DestroyRef, Injectable, inject } from '@angular/core';
import { MatPaginatorIntl } from '@angular/material/paginator';
import { TranslateService } from '@ngx-translate/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

const PAGINATION_KEYS = [
  'VEHICLES.PAGINATION.ITEMS_PER_PAGE',
  'VEHICLES.PAGINATION.NEXT_PAGE',
  'VEHICLES.PAGINATION.PREV_PAGE',
  'VEHICLES.PAGINATION.FIRST_PAGE',
  'VEHICLES.PAGINATION.LAST_PAGE',
  'VEHICLES.PAGINATION.RANGE',
  'VEHICLES.PAGINATION.NO_ITEMS',
];

@Injectable()
export class VehiclePaginatorIntl extends MatPaginatorIntl {
  private readonly translate = inject(TranslateService);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    super();

    this.getRangeLabel = (page, pageSize, length) => {
      if (length === 0) {
        return String(this.translate.instant('VEHICLES.PAGINATION.NO_ITEMS'));
      }

      const start = page * pageSize + 1;
      const end = Math.min(start + pageSize - 1, length);
      return String(
        this.translate.instant('VEHICLES.PAGINATION.RANGE', {
          start,
          end,
          length,
        }),
      );
    };

    this.translate
      .stream(PAGINATION_KEYS)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.itemsPerPageLabel = String(
          this.translate.instant('VEHICLES.PAGINATION.ITEMS_PER_PAGE'),
        );
        this.nextPageLabel = String(this.translate.instant('VEHICLES.PAGINATION.NEXT_PAGE'));
        this.previousPageLabel = String(this.translate.instant('VEHICLES.PAGINATION.PREV_PAGE'));
        this.firstPageLabel = String(this.translate.instant('VEHICLES.PAGINATION.FIRST_PAGE'));
        this.lastPageLabel = String(this.translate.instant('VEHICLES.PAGINATION.LAST_PAGE'));
        this.changes.next();
      });
  }
}
