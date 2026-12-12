import {CannotAccessProjectError} from '../common/errors.ts';
import request from '../common/request.ts';

interface ProjectMetadataResponse {
  title?: string;
  project_token?: string;
}

const getProjectMetadata = async (id: string): Promise<{title?: string; token?: string}> => {
  try {
    const meta = (await request({
      url: [
        // Hopefully one of these URLs won't be blocked.
        `https://trampoline.sailfish.studio/api/projects/${id}`,
        `https://trampoline.sailfish.studio/api/projects/${id}`
      ],
      type: 'json'
    })) as ProjectMetadataResponse;
    return {
      title: meta.title,
      token: meta.project_token
    };
  } catch (e) {
    if (e && (e as {status?: number}).status === 404) {
      throw new CannotAccessProjectError(`Cannot access project ${id}`);
    }
    throw e;
  }
};

export default getProjectMetadata;
