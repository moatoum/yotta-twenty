import { existsSync, readdirSync, readFileSync } from 'fs';
import { join } from 'path';

import { type Manifest } from 'twenty-shared/application';
import { type PackageJson } from 'type-fest';

import { type BundledApplication } from 'src/engine/core-modules/application/application-bundled/types/bundled-application.type';

const BUNDLED_APPS_DIRECTORY =
  process.env.BUNDLED_APPS_DIRECTORY ?? join(process.cwd(), 'bundled-apps');

// Each folder holds package.tgz plus its manifest.json and package.json, read without extracting
export const loadPackagedBundledApplications = (): BundledApplication[] => {
  if (!existsSync(BUNDLED_APPS_DIRECTORY)) {
    return [];
  }

  return readdirSync(BUNDLED_APPS_DIRECTORY, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => join(BUNDLED_APPS_DIRECTORY, entry.name))
    .filter((directory) =>
      ['package.tgz', 'manifest.json', 'package.json'].every((file) =>
        existsSync(join(directory, file)),
      ),
    )
    .map((directory) => {
      const manifest = JSON.parse(
        readFileSync(join(directory, 'manifest.json'), 'utf-8'),
      ) as Manifest;
      const packageJson = JSON.parse(
        readFileSync(join(directory, 'package.json'), 'utf-8'),
      ) as PackageJson;

      return {
        version: packageJson.version ?? '0.0.0',
        manifest,
        packageTarballPath: join(directory, 'package.tgz'),
        isPreInstalled: true,
      };
    });
};
