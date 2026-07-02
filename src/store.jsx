import React, { createContext, useContext, useReducer } from 'react';

// 1. Define the Initial State
const initialStore = [
    {
        id: "1",
        fullName: "John Doe",
        email: "john.doe@example.com",
        experiences: [
            { company: "ABC Inc.", years: "3" }
        ]
    }
];

// 2. Define the Reducer Function
function storeReducer(state, action) {
    switch (action.type) {
        case 'update_resume': {
            return state.map(resume =>
                resume.id === action.payload.id ? action.payload : resume
            );
        }
        default:
            return state;
    }
}

// 3. Create Context
const StoreContext = createContext(null);

// 4. Provider Component
export function StoreProvider({ children }) {
    const [store, dispatch] = useReducer(storeReducer, initialStore);

    return (
        <StoreContext.Provider value={{ store, dispatch }}>
            {children}
        </StoreContext.Provider>
    );
}

// 5. Custom Hook for easy access
export function useGlobalStore() {
    return useContext(StoreContext);
}
