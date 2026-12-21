import type { Locale } from '../i18n/types.js';

/** Shared HorneroOS repository and live-website destinations used by route content and transition map. */
export const horneroRepositoryUrls = {
  website: 'https://www.horneroos.com',
  playground: 'https://www.horneroos.com/try',
  editions: 'https://www.horneroos.com/editions',
  extensions: 'https://www.horneroos.com/extensions',
  docs: 'https://www.horneroos.com/docs',
  composition: 'https://github.com/HorneroOS/hornero',
  shell: 'https://github.com/HorneroOS/shell',
  desktopDefaults: 'https://github.com/HorneroOS/config',
  systemCli: 'https://github.com/HorneroOS/hornero/tree/main/cli',
  greeter: 'https://github.com/HorneroOS/greeter',
  installer: 'https://github.com/HorneroOS/installer',
  dotfiles: 'https://github.com/ulises-jeremias/dotfiles',
} as const;

export const horneroSystemRepositories = [
  { id: 'shell', label: 'Desktop shell', href: horneroRepositoryUrls.shell },
  { id: 'defaults', label: 'Desktop defaults', href: horneroRepositoryUrls.desktopDefaults },
  { id: 'cli', label: 'System CLI', href: horneroRepositoryUrls.systemCli },
  { id: 'greeter', label: 'Login screen', href: horneroRepositoryUrls.greeter },
  { id: 'installer', label: 'Calamares installer & ISO', href: horneroRepositoryUrls.installer },
] as const;

const repoLabelsEs: Record<string, string> = {
  shell: 'Shell de escritorio',
  defaults: 'Configuración base',
  cli: 'CLI del sistema',
  greeter: 'Pantalla de acceso',
  installer: 'Instalador Calamares e ISO',
};

export function getLocalizedHorneroSystemRepositories(locale: Locale = 'en') {
  if (locale === 'en') return horneroSystemRepositories;
  return horneroSystemRepositories.map((repo) => ({
    ...repo,
    label: repoLabelsEs[repo.id] ?? repo.label,
  }));
}
