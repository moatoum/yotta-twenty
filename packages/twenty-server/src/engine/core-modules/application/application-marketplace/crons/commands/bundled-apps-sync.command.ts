import { Command, CommandRunner } from 'nest-commander';

import { MarketplaceCatalogSyncService } from 'src/engine/core-modules/application/application-marketplace/marketplace-catalog-sync.service';

@Command({
  name: 'bundled-apps:sync',
  description:
    'Register the applications shipped in this image, without contacting the npm registry',
})
export class BundledAppsSyncCommand extends CommandRunner {
  constructor(
    private readonly marketplaceCatalogSyncService: MarketplaceCatalogSyncService,
  ) {
    super();
  }

  async run(): Promise<void> {
    await this.marketplaceCatalogSyncService.syncBundledApps();
  }
}
