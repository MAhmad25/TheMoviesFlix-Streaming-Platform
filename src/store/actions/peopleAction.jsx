import { getPeople } from "../reducers/peopleSlicer";
export { removePeople } from "../reducers/peopleSlicer";
import api from "../../utils/axios";
export const asyncPeopleLoader = (id, signal) => async (dispatch) => {
      const [details, castedMovies] = await Promise.all([
            api.get(`/person/${id}`, { signal }),
            api.get(`/person/${id}/credits`, { signal }),
      ]);
      if (signal?.aborted) return;
      const idDetail = {
            personDetail: details.data,
            castedMovies: castedMovies.data,
      };
      dispatch(getPeople(idDetail));
};
