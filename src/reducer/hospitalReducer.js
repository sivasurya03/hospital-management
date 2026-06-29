export const initialState = {
  totalPatients: 120,
};

export function hospitalReducer(state, action) {
  switch (action.type) {
    case "ADD_PATIENT":
      return {
        ...state,
        totalPatients: state.totalPatients + 1,
      };

    case "REMOVE_PATIENT":
      return {
        ...state,
        totalPatients: state.totalPatients - 1,
      };

    default:
      return state;
  }
}