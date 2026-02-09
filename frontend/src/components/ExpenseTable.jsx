import React, { useEffect, useState } from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useSelector } from "react-redux"
import { Checkbox } from './ui/checkbox';
import { Edit2, Pencil, Trash } from 'lucide-react';
import { Button } from './ui/button';
import UpdateExpense from './UpdateExpense';
import axios from 'axios';
import { toast } from "sonner"

const ExpenseTable = () => {

  const { expenses } = useSelector(store => store.expense);
  const [localExpense, setLocalExpenses] = useState([]);
  const [checkedItems, setCheckedItems] = useState({});

  const initialChecked = {};
  for (const expense of expenses) {
    initialChecked[expense._id] = expense.done;
  }

  useEffect(() => {
    setLocalExpenses(expenses);
    setCheckedItems(initialChecked);
  }, [expenses]);

  const totalAmount = localExpense.reduce((acc, expense) => {
    if (!checkedItems[expense._id]) {
      return acc + expense.amount;
    }
    return acc;
  }, 0)

  const handleCheckboxChange = async (expenseId) => {
    const newStatus = !checkedItems[expenseId];
    try {
      const res = await axios.put(`http://localhost:8000/api/v1/expense/${expenseId}/done`, { done: newStatus }, {
        headers: {
          'Content-Type': 'application/json'
        },
        withCredentials: true
      });
      if (res.data.success) {
        toast.success(res.data.message);
        setCheckedItems((prevData) => ({
          ...prevData,
          [expenseId]: newStatus
        }))
        setLocalExpenses(localExpense.map(exp => expenseId == exp._id ? { ...exp, done: newStatus } : exp))
      }
    } catch (error) {
      console.log(error);
    }
  }
  const deleteExpenseHandler = async (expenseId) => {
    try {
      const res = await axios.delete(`http://localhost:8000/api/v1/expense/remove/${expenseId}`);
      if (res.data.success) {
        toast.success(res.data.message);
        const filteredExpense = localExpense.filter(expense => expense._id !== expenseId)
        setLocalExpenses(filteredExpense)
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <Table>
      <TableCaption>A list of your recent expenses.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-25">Status</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Date</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {localExpense.length == 0 ? <span className='flex items-center'> Add your first Expense here </span> :
          localExpense.map((expense) => (
            <TableRow key={expense._id}>
              <TableCell className="font-medium">
                <Checkbox checked={expense.done} onCheckedChange={() => handleCheckboxChange(expense._id)} />
              </TableCell>
              <TableCell className={`${expense.done ? "line-through": ""} whitespace-normal`} >{expense.description}</TableCell>
              <TableCell className={`${expense.done ? "line-through": ""}`} >{expense.amount}</TableCell>
              <TableCell className={`${expense.done ? "line-through": ""}`} >{expense.category}</TableCell>
              <TableCell className={`${expense.done ? "line-through": ""}`} >{expense.createdAt?.split("T")[0]}</TableCell>
              <TableCell className="text-right">
                <div className=' flex items-center justify-end gap-2'>
                  <Button onClick={() => deleteExpenseHandler(expense._id)} size="icon" className="rounded-full text-red-600 border border-red-600 hover:border-transparent" variant="outline"> <Trash className='h-4 w-4' /> </Button>
                  {/* <Button size="icon" className="rounded-full border border-black hover:border-transparent" variant="outline"> <Edit2 className='h-4 w-4' /> </Button> */}
                  <UpdateExpense expense={expense}/>
                </div>
              </TableCell>
            </TableRow>
          ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={5} className="font-bold text-xl" >Total</TableCell>
          <TableCell className="text-right font-bold text-xl">${totalAmount}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}

export default ExpenseTable