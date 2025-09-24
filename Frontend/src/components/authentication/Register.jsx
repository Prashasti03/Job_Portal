import React, {useState} from 'react'
import Navbar from '../components_lite/Navbar'
import {Label} from '../ui/label'
import {Input} from '../ui/input'
import {RadioGroup, RadioGroupItem} from '../ui/radio-group'
import { Button } from '../ui/button'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading } from '../../redux/authSlice'

const Register = () => {
    const [input, setInput] = useState({
    fullname:"",
    email:"",
    password:"",
    role:"",
    file:"",
    phoneNumber:"",
  })

  const navigate = useNavigate()
  const {loading} = useSelector(store => store.auth)
  const dispatch = useDispatch()

  const changeEventHandler = (e) => {
    setInput({...input, [e.target.name]: e.target.value})
  }

  const changeFileHandler = (e) => {
    setInput({...input, file: e.target.files?.[0]})
  }

  const submitHandler = async(e) =>{
    e.preventDefault();
    const formData = new FormData()
    formData.append("fullname", input.fullname)
    formData.append("email", input.email)
    formData.append("password", input.password)
    formData.append("role", input.role)
    formData.append("phoneNumber", input.phoneNumber)
    if(input.file){
      formData.append("file", input.file)
    }

    try {
      dispatch(setLoading(true))
      const res = await axios.post(`${USER_API_ENDPOINT}/register`,formData, {
      headers:{
      "Content-Type":"multipart/form-data",},
      withCredentials:true,
      })  // import USER_API_ENDPOINT from @/utils/data
      if(res.data.success){
        navigate("/login")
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
            <form onSubmit={submitHandler} className='w-full sm:w-1/2 shadow-lg rounded-xl border border-gray-500 rounded-md p-8 space-y-5 my-10'>
                <h1 className='font-bold text-2xl mb-5 text-center text-blue-600'>Register</h1>

                {/* Common fields */}
                <div className='my-2'>
                  <Label htmlFor="fullname">Name</Label>
                  <Input type="text" placeholder="John Doe" value={input.fullname} name="fullname" onChange={changeEventHandler} className='mt-2'></Input>
                </div>

                <div className='my-2'>
                  <Label htmlFor="email">Email</Label>
                  <Input type="email" value={input.email} name="email" onChange={changeEventHandler} placeholder="johndoe@gmail.com" className='mt-2'></Input>
                </div>

                <div className='my-2'>
                  <Label htmlFor="phoneNumber">Mobile no.</Label>
                  <Input type="tel" value={input.phoneNumber} name="phoneNumber" onChange={changeEventHandler} placeholder="+1234567890" className='mt-2'></Input>
                </div>

                <div className='my-2'>
                  <Label htmlFor="password">Password</Label>
                  <Input type="password" value={input.password} name="password" onChange={changeEventHandler} placeholder="***********" className='mt-2'></Input>
                  <p className="text-xs text-gray-500 mt-1">Must be at least 8 characters</p>
                </div>

                <div className='flex items-center justify-between'>
                  <Label htmlFor="role">Role</Label>
                  <RadioGroup value={input.role} onChange={changeEventHandler} name="role" className='flex items-center gap-4 '>
                    <div className="flex items-center gap-3">
                      <Input type='radio' name='role' value='Student' checked = {input.role === 'Student'} onChange={changeEventHandler} className='cursor-pointer'></Input>
                      <Label htmlFor="r1">Student</Label>
                    </div>
                    <div className="flex items-center gap-3">
                      <Input type='radio' name='role' value='Recruiter' checked = {input.role === 'Recruiter'} onChange={changeEventHandler} className='cursor-pointer'></Input>
                      <Label htmlFor="r2">Recruiter</Label>
                      {/* <RadioGroupItem value="student" id="student" />
                      <Label htmlFor="student">Student</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="recruiter" id="recruiter" />
                      <Label htmlFor="recruiter">Recruiter</Label>
                    </div>
                  </RadioGroup>                   */}
                  
                  </div>
                  </RadioGroup>
                </div>

                <div className='flex items-center gap-2'>
                    <Label htmlFor="file">Profile Photo</Label>
                    <Input type='file' name="file" onChange={changeFileHandler} accept='image/*' className='cursor-pointer'></Input>    {/*image/* accepts image of any format */}
                  </div>

                  {
                  loading? (
                    <div className='flex items-center justify-center my-10'>
                      <div className='spinner-border text-blue-600' role='status'>
                        <span className='sr-only'>Loading...</span>
                      </div>
                    </div>
                  ):(
                     <Button type="submit" className="w-full mt-4">Register</Button>
                  )
                }

                  
                  

                  {/* Already have an account then login */}
                  <p className='text-gray-500 text-md my-2'>
                    Already have an account? <Link to='/login'className='text-blue-700'>Login</Link>
                  </p>
            </form>
        </div>
    </div>
  )
}

export default Register
