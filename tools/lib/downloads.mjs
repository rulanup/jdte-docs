// Channels are resolved at build time. Never guess a file from a neighboring release.
export function downloadLinks(site, version = site.version) {
  const {curseforge, files} = site.downloads;
  const preview = site.preview && version === site.version;
  const id = !preview && Object.hasOwn(files,version) ? files[version] : undefined;
  if (id !== undefined && (!Number.isSafeInteger(id) || id <= 0)) throw Error('Invalid CurseForge file ID: '+version);
  return {
    curseforge: id ? curseforge+'/files/'+id : curseforge,
    exact: id !== undefined,
    github: site.repository+'/releases'+(preview?'':'/tag/v'+version)
  };
}
