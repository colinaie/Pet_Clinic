import { IPetType, ISelectOption } from '../../types';
import { url, fetchWithAuth, parseJsonResponse } from '../../util';

const toSelectOptions = (pettypes: IPetType[]): ISelectOption[] => pettypes.map(pettype => ({ value: pettype.id, name: pettype.name }));

export default (ownerId: string, petLoaderPromise: Promise<any>): Promise<any> => {
  return Promise.all(
    [fetchWithAuth(url('/api/pettypes'))
      .then(parseJsonResponse)
      .then(toSelectOptions),
    fetchWithAuth(url('/api/owners/' + ownerId))
      .then(parseJsonResponse),
      petLoaderPromise,
    ]
  ).then(results => ({
    pettypes: results[0],
    owner: results[1],
    pet: results[2]
  }));
};
