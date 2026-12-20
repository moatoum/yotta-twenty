import { type Manifest } from 'twenty-shared/application';

export type BundledApplication = {
  version: string;
  manifest: Manifest;
  // Packed app (npm pack output) shipped in the image; manifest-only apps have none
  packageTarballPath?: string;
  isPreInstalled?: boolean;
};
