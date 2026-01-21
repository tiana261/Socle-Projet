import api from '../../../shared/api';

export async function fetchDrafts() {
  const { data } = await api.get('/sharepoint/drafts');
  return data;
}
