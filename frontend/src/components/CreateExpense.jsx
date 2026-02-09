import React, { useState } from 'react'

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
import { Loader2 } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { setExpenses } from '../redux/expenseSlice'

const CreateExpense = () => {
    const [expenseData, setExpenseData] = useState({
        description: "",
        amount: 0,
        category: ""
    });
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const dispatch= useDispatch();
    const {expenses}= useSelector(store=> store.expense);

    const changeEventHandler = (e) => {
        const { name, value } = e.target;
        setExpenseData((prevData)=> ({ ...prevData, [name]: value }));
    }

    const changeCategoryHandler = (value) => {
        setExpenseData((prevData)=> ({ ...prevData, category: value }));
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const res = await axios.post("http://localhost:8000/api/v1/expense/add", expenseData, {
                headers: {
                    'Content-Type': 'application/json'
                },
                withCredentials: true
            })
            if (res.data.success) {
                dispatch(setExpenses([...expenses, res.data.expense]))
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
                <Button onClick={() => { setIsOpen(true) }}>Add Expense</Button>
            </DialogTrigger>
            <DialogContent className='data-[state=open]:zoom-in-0! data-[state=open]:duration-600 sm:max-w-106.25'>
                <DialogHeader>
                    <DialogTitle>Add Expense</DialogTitle>
                    <DialogDescription>Input your Expense. Click "Add" when you're done</DialogDescription>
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
                        <Select onValueChange={changeCategoryHandler}>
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
                                <Loader2 className='mr-2 h-4 animate-spin'/>
                                Please wait
                            </Button> : 
                            <>
                                <DialogClose asChild>
                                    <Button variant='outline'>Cancel</Button>
                                </DialogClose>
                                <Button type='submit'>Add</Button>
                            </>
                        }
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default CreateExpense