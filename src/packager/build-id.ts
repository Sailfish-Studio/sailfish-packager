const SCAFFOLDING_BUILD_ID: string | undefined = process.env.SCAFFOLDING_BUILD_ID;

const verifyBuildId = (buildId: string, source: string): boolean => {
  if (source.endsWith('=^..^=')) {
    return source.endsWith(`${buildId} =^..^=`);
  }
  return true;
};

export {
  SCAFFOLDING_BUILD_ID as buildId,
  verifyBuildId
};
