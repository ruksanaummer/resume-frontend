import React from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import ResumeInput from '../components/ResumeInput';
import Preview from '../components/Preview'
import {useState}  from 'react';




export default function Info() {
   const [resumeDetails, setresumeDetails]=useState({
      name:"",
      location:"",
      jobTitle:"",
      email:"",
      contactNumber:"",
      linkedIn:"",
      github:"",
      degree:"",
      college:"",
      year:" ",
      skills:[],
      summary:""
  
    })
    console.log(resumeDetails);

  return (
    <div>
      <Stack direction={'row'} sx={{display:'flex',
        alignItems:'center',
        justifyContent:'space-evenly',
        
       }}>
        <Box sx={{width:'700px', mt:'50px'}}>
          <ResumeInput resumeDetails={resumeDetails}
          setresumeDetails={setresumeDetails}/>
        </Box>
       


       <Box sx={{width:'350px'}}>
        <Preview resumeDetails={resumeDetails}/>
       </Box>
      </Stack>
    </div>
  )
}
