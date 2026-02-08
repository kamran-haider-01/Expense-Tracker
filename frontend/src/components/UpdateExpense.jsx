import { Edit2 } from 'lucide-react'
import React from 'react'
import { Button } from './ui/button'

const UpdateExpense = () => {
  return (
    <div>
        <Button size="icon" className="rounded-full border border-black hover:border-transparent" variant="outline"> <Edit2 className='h-4 w-4' /> </Button>
    </div>
  )
}

export default UpdateExpense