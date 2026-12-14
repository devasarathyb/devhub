import {
  addDependenciesToPackageJson,
  formatFiles,
  generateFiles,
  names,
  type Tree,
} from '@nx/devkit';
import { readFileSync } from 'node:fs';
import * as path from 'node:path';
import type { PresetGeneratorSchema } from './schema';

export async function presetGenerator(tree: Tree, options: PresetGeneratorSchema) {
  const workspaceName = names(options.name).fileName;
  const pluginPackage = JSON.parse(
    readFileSync(path.join(__dirname, '../../../package.json'), 'utf8')
  ) as { version: string };

  generateFiles(tree, path.join(__dirname, 'files'), '.', {
    name: workspaceName,
  });

  const installPlugin = addDependenciesToPackageJson(tree, {}, {
    '@devhub/mern-plugin': pluginPackage.version,
  });

  await formatFiles(tree);
  return installPlugin;
}

export default presetGenerator;
