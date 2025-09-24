import React from 'react'
import Navbar from './Navbar'
import Header from './Header'
import { Button } from "@/components/ui/button";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      <Navbar></Navbar>
      {/* <Header/> */}
      {/* <Categories/>
      <LatestJobs/>
      <Footer/> */}
      



    
      {/* Navbar
      <header className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-indigo-600">Sahaayak</h1>
        <nav className="flex space-x-6">
          <a href="#" className="hover:text-indigo-600">Home</a>
          <a href="#" className="hover:text-indigo-600">Candidates</a>
          <a href="#" className="hover:text-indigo-600">Scribes</a>
          <a href="#" className="hover:text-indigo-600">NGO</a>
          <a href="#" className="hover:text-indigo-600">About</a>
        </nav>
        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg">
          Login
        </Button>
      </header> */}

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center bg-gray-100">
        <div className=" flex items-center justify-center rounded-lg">  {/*w-40 h-40 bg-gray-300*/}
          <p className="text-gray-600">Sahaayak is a platform that connects candidates with trusted scribes.
Whether you are a student preparing for exams or a volunteer willing to help, Sahaayak makes the process of finding and registering scribes easier, faster, and reliable.</p>
        </div>
      </section>

      {/* Content Section */}
      <section className="bg-white p-10 text-center">
        <h2 className="text-lg font-semibold mb-3">
          General Instructions for Candidate and Scribe
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-10">
          Quidam alii sunt, et non est in nostra potestate. Quae omnia in nostra
          sententia, persuit, cupiditatem, adversatio, ex quibus in Verbo,
          quicquid non suis actibus nostris.
        </p>

        <h2 className="text-lg font-semibold mb-3">About Sahaayak</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Quidam alii sunt, et non est in nostra potestate. Quae omnia in nostra
          sententia, persuit, cupiditatem, adversatio, ex quibus in Verbo,
          quicquid non suis actibus nostris.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-gray-200 py-4 text-center text-sm text-gray-700">
        <div className="flex justify-center space-x-6">
          <a href="#">Footer</a>
          <a href="#">Link 1</a>
          <a href="#">Link 2</a>
          <a href="#">Link 3</a>
          <a href="#">Link 4</a>
        </div>
      </footer>

    </div>
  )
}

export default Home
