import paramsYamlRaw from '../../config/_default/params.yaml?raw';
import menusYamlRaw from '../../config/_default/menus.yaml?raw';
import homeMdRaw from '../../content/_index.md?raw';
import adminMdRaw from '../../content/authors/admin/_index.md?raw';
import supercapacitorMdRaw from '../../content/projects/industry-supercapacitor/index.md?raw';
import publicationsIndexMdRaw from '../../content/publications/_index.md?raw';
import ja431Raw from '../data/ja431Raw.json';

import {
  parseAdminProfile,
  parseSelectedPublications,
  parseSiteConfig,
  parseSupercapacitorProject,
  type SiteData,
} from './contentParser';
import { buildFusedJa431Data, type FusedJa431Data } from './ja431Logic';

const config = parseSiteConfig(paramsYamlRaw, menusYamlRaw);
const profile = parseAdminProfile(adminMdRaw, homeMdRaw);
const projectsAndPatents = parseSupercapacitorProject(supercapacitorMdRaw);
const publicationsData = parseSelectedPublications(publicationsIndexMdRaw);

export const siteData: SiteData = {
  config,
  profile,
  projectsAndPatents,
  publicationsTitle: publicationsData.title,
  publicationsSummary: publicationsData.summary,
  publications: publicationsData.publications,
};

export const ja431Data: FusedJa431Data = buildFusedJa431Data(ja431Raw);
