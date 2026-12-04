export const mount = process.env.PHOXEL_PRODUCTION === '1' ? '/phoxel-wiki' : '';
export const url = (path: string) => mount + path;
