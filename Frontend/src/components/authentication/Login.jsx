
import React, { useState } from 'react'
import Navbar from '../components_lite/Navbar'
import {Label} from '../ui/label'
import {Input} from '../ui/input'
import {RadioGroup, RadioGroupItem} from '../ui/radio-group'
import { Button } from '../ui/button'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import axios from 'axios'
import {USER_API_ENDPOINT} from "/utils/data.js"
import { useDispatch, useSelector } from 'react-redux'
import { setLoading } from '../../redux/authSlice'
import { Loader2 } from 'lucide-react'

const Login = () => {

  const [input, setInput] = useState({
      email:"",
      password:"",
      role:"",
    })

    const navigate = useNavigate()
    const dispatch = useDispatch()
    const {loading} = useSelector(store => store.auth)
  
    const changeEventHandler = (e) => {
      setInput({...input, [e.target.name]: e.target.value})
    }
  
    const changeFileHandler = (e) => {
      setInput({...input, file: e.target.files?.[0]})
    }
  
    const submitHandler = async(e) =>{
    e.preventDefault();

    try {
      dispatch(setLoading(true))
      const res = await axios.post(`${USER_API_ENDPOINT}/login`,input, {
      headers:{
      "Content-Type":"application/json",},
      withCredentials:true,
      })  // import USER_API_ENDPOINT from @/utils/data
      if(res.data.success){
        navigate("/")
        toast.success(res.data.message)
    }    
      // download sonner from shadcn ui, bcz it contains toaster which we hv to use in main.jsx
    } catch (error) {
      console.log(error)
      const errorMessage = error.response ? error.response.data.message : "An unexpected error occured"
      toast.error(errorMessage)
    }finally{
      dispatch(setLoading(false))
    }
  }

  return (
    <div>
        <Navbar></Navbar>
        <div className='flex items-center justify-center max-w-7xl mx-auto'>
            <form onSubmit={submitHandler} className='w-1/2 border border-gray-500 rounded-md p-4 my-10'>
                <h1 className='font-bold text-xl mb-5 text-center text-blue-600'>Login</h1>
                <div className='my-2'>
                  <Label>Email</Label>
                  <Input type="email" value={input.email} name="email" onChange={changeEventHandler} placeholder="johndoe@gmail.com"></Input>
                </div>
                <div className='my-2'>
                  <Label>Password</Label>
                  <Input type="password" value={input.password} name="password" onChange={changeEventHandler} placeholder="***********"></Input>
                </div>
                <div className='flex items-center justify-between'>
                  <Label>Role</Label>
                  <RadioGroup value={input.role} onChange={changeEventHandler} name="role" className='flex items-center gap-4 '>
                    <div className="flex items-center gap-3">
                      <Input type='radio' name='role' value='Student' checked = {input.role === 'Student'} onChange={changeEventHandler} className='cursor-pointer'></Input>
                      <Label htmlFor="r1">Student</Label>
                    </div>
                    <div className="flex items-center gap-3">
                      <Input type='radio' name='role' value='Recruiter' checked = {input.role === 'Recruiter'} onChange={changeEventHandler} className='cursor-pointer'></Input>
                      <Label htmlFor="r2">Recruiter</Label>
                    </div>
                  </RadioGroup>                  
                </div>

                {
                  loading? (
                    <div className='flex items-center justify-center my-10'>
                      <div className='spinner-border text-blue-600' role='status'>
                        <span className='sr-only'>Loading...</span>
                      </div>
                    </div>
                  ):(
                     <button className='block w-full py-3 text-white bg-primary hover:bg-primary/90 rounded-md mt-4'>
                  Login
                  </button>
                  )
                }
                  
                <div className=' '>
                  {/* Don't have an account, then register */}
                  <p className='text-gray-500 text-md my-2'>
                    Don't have an account? <Link to='/register'className='text-blue-700'>Register</Link>
                  </p>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Login
