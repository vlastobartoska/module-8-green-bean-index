import { createContext, useContext, useEffect, useReducer } from "react";
import { beanReducer, initialState } from "../reducer/beanReducer";

const BeanContext = createContext();

export const BeanProvider = ({ children }) => {
  const [state, dispatch] = useReducer(beanReducer, initialState);

  useEffect(() => {
    const fetchBeanData = async () => {
      dispatch({ type: "FETCH_START" });

      try {
        const baseUrl = "http://localhost:5000/api/beans";

        const [
          beansResponse,
          summaryResponse,
          quantityResponse,
          priceResponse,
          topScoringResponse,
        ] = await Promise.all([
          fetch(baseUrl),
          fetch(`${baseUrl}/summary`),
          fetch(`${baseUrl}/quantity-by-origin`),
          fetch(`${baseUrl}/average-price-by-process`),
          fetch(`${baseUrl}/top-scoring`),
        ]);

        const beans = await beansResponse.json();
        const summary = await summaryResponse.json();
        const quantityByOrigin = await quantityResponse.json();
        const averagePriceByProcess = await priceResponse.json();
        const topScoringBeans = await topScoringResponse.json();

        dispatch({
          type: "FETCH_SUCCESS",
          payload: {
            beans,
            summary,
            quantityByOrigin,
            averagePriceByProcess,
            topScoringBeans,
          },
        });
      } catch (error) {
        dispatch({
          type: "FETCH_ERROR",
          payload: "Failed to fetch green bean data. Make sure the backend is running.",
        });
      }
    };

    fetchBeanData();
  }, []);

  return (
    <BeanContext.Provider value={state}>
      {children}
    </BeanContext.Provider>
  );
};

export const useBeans = () => {
  return useContext(BeanContext);
};