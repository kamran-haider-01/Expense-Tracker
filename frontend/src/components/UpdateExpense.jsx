import React, { useEffect, useState } from 'react'

import { Button } from './ui/button'
import { Label } from './ui/label'
import { Input } from './ui/input'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import axios from 'axios'
import { toast } from 'sonner'
import { Edit2, Loader2 } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { setExpenses, setSelectedExpense } from '../redux/expenseSlice'

const UpdateExpense = ({ expense }) => {
  const { expenses, selectedExpense } = useSelector(store => store.expense);
  const [expenseData, setExpenseData] = useState({
    description: selectedExpense?.description,
    amount: selectedExpense?.amount,
    category: selectedExpense?.category
  });
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    setExpenseData({
      description: selectedExpense?.description,
      amount: selectedExpense?.amount,
      category: selectedExpense?.category
    })
    console.log(expenseData)
  }, [selectedExpense]);

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setExpenseData((prevData) => ({ ...prevData, [name]: value }));
  }

  const changeCategoryHandler = (value) => {
    setExpenseData((prevData) => ({ ...prevData, category: value }))
  }

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.put(`http://localhost:8000/api/v1/expense/update/${expense._id}`, expenseData, {
        headers: {
          'Content-Type': 'application/json'
        },
        withCredentials: true
      })
      if (res.data.success) {
        const updatedExpenses= expenses.map(exp => exp._id == expense._id? res.data.expense: exp);
        dispatch(setExpenses(updatedExpenses))
        toast.success(res.data.message);
        setIsOpen(false)
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    } finally {
      setLoading(false)
    }
  }
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button onClick={() => {
          dispatch(setSelectedExpense(expense));
          setIsOpen(false)
        }} size="icon" className="rounded-full border border-green-600 text-green-600 hover:border-transparent" variant='outline' ><Edit2 /></Button>
      </DialogTrigger>
      <DialogContent className='data-[state=open]:zoom-in-0! data-[state=open]:duration-600 sm:max-w-106.25'>
        <DialogHeader>
          <DialogTitle>Update Expense</DialogTitle>
          <DialogDescription>Update your Expense here. Click "Update" when you're done</DialogDescription>
        </DialogHeader>
        <form onSubmit={submitHandler}>
          <div className='grid gap-4'>
            <div className='grid gap-3'>
              <Label htmlFor='description'>Description</Label>
              <Input
                id='description'
                name='description'
                placeholder='Enter description here'
                value={expenseData.description}
                onChange={changeEventHandler}
              />
            </div>
            <div className='grid gap-3'>
              <Label htmlFor='amount'>Amount</Label>
              <Input
                id='amount'
                name='amount'
                placeholder='xxx in ₹'
                value={expenseData.amount}
                onChange={changeEventHandler}
              />
            </div>
            <Select value={expenseData.category} onValueChange={changeCategoryHandler}>
              <SelectTrigger className="w-45">
                <SelectValue placeholder="Select Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="Rent">Rent</SelectItem>
                  <SelectItem value="Clothing">Clothing</SelectItem>
                  <SelectItem value="Shopping">Shopping</SelectItem>
                  <SelectItem value="Food">Food</SelectItem>
                  <SelectItem value="Others">Others</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            {
              loading ? <Button className="w-full my-4">
                <Loader2 className='mr-2 h-4 animate-spin' />
                Please wait
              </Button> :
                <>
                  <DialogClose asChild>
                    <Button variant='outline'>Cancel</Button>
                  </DialogClose>
                  <Button type='submit'>Update</Button>
                </>
            }
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default UpdateExpense