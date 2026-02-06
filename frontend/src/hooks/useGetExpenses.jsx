import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { setExpenses } from "../redux/expenseSlice";

const useGetExpenses= () => {
    const dispatch = useDispatch();
    const {category, markasdone} = useSelector(store => store.expense);

    useEffect(()=>{
        const fetchExpenses= async () => {
            try {
                axios.defaults.withCredentials=true;
                const res= await axios.get(`http://localhost:8000/api/v1/expense/getAll?category=${category}&done=${markasdone}`);
                if(res.data.success){
                    dispatch(setExpenses(res.data.expense))
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchExpenses();
    }, [dispatch, category, markasdone])
}

export default useGetExpenses;