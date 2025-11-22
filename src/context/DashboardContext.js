import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { generateMockData } from '../data/mockData';

const DashboardContext = createContext();

const initialState = {
  data: {
    sales: [],
    traffic: [],
    users: [],
    revenue: []
  },
  filters: {
    dateRange: '7d',
    category: 'all'
  },
  searchTerm: '',
  currentPage: 1,
  itemsPerPage: 10,
  loading: false
};

function dashboardReducer(state, action) {
  switch (action.type) {
    case 'SET_DATA':
      return { ...state, data: action.payload };
    case 'SET_FILTER':
      return { 
        ...state, 
        filters: { ...state.filters, [action.key]: action.value },
        currentPage: 1
      };
    case 'SET_SEARCH':
      return { ...state, searchTerm: action.payload, currentPage: 1 };
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
}

export function DashboardProvider({ children }) {
  const [state, dispatch] = useReducer(dashboardReducer, initialState);

  useEffect(() => {
    loadData();
  }, [state.filters]);

  const loadData = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    // Simulate API call
    setTimeout(() => {
      const mockData = generateMockData(state.filters);
      dispatch({ type: 'SET_DATA', payload: mockData });
      dispatch({ type: 'SET_LOADING', payload: false });
    }, 500);
  };

  const setFilter = (key, value) => {
    dispatch({ type: 'SET_FILTER', key, value });
  };

  const setSearch = (term) => {
    dispatch({ type: 'SET_SEARCH', payload: term });
  };

  const setPage = (page) => {
    dispatch({ type: 'SET_PAGE', payload: page });
  };

  const value = {
    ...state,
    setFilter,
    setSearch,
    setPage,
    loadData
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}