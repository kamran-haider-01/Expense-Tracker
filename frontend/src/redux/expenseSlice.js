import { createSlice } from "@reduxjs/toolkit";

const expenseSlice= createSlice({
    name:"expense",
    initialState:{
        category:"All",
        markasdone:null,
        expenses:[],
        selectedExpense:null
    },
    reducers:{
        setCategory: (state,action) => {
            state.category =action.payload;
        },
        setMarkAsDone: (state,action) => {
            state.markasdone =action.payload;
        },
        setExpenses: (state, action) => {
            state.expenses= action.payload;
        },
        setSelectedExpense: (state, action) => {
            state.selectedExpense= action.payload;
        }
    }
})

export const {setCategory, setMarkAsDone, setExpenses, setSelectedExpense} = expenseSlice.actions;

export default expenseSlice.reducer;