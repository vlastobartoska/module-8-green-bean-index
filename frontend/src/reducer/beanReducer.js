export const initialState = {
  beans: [],
  summary: null,
  quantityByOrigin: [],
  averagePriceByProcess: [],
  topScoringBeans: [],
  loading: false,
  error: null,
};

export const beanReducer = (state, action) => {
  switch (action.type) {
    case "FETCH_START":
      return {
        ...state,
        loading: true,
        error: null,
      };

    case "FETCH_SUCCESS":
      return {
        ...state,
        loading: false,
        beans: action.payload.beans,
        summary: action.payload.summary,
        quantityByOrigin: action.payload.quantityByOrigin,
        averagePriceByProcess: action.payload.averagePriceByProcess,
        topScoringBeans: action.payload.topScoringBeans,
      };

    case "FETCH_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};