import React from 'react'
import Paper from '@mui/material/Paper'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import { Button } from '@mui/material'

export default function Preview({resumeDetails}) {
 
  return (
    <div>
        
        <Typography sx={{mt:3}}>Preview</Typography>
       
  <Paper elevation={4} sx={{ p: 2.5, width: 450, height:400 , mb:10, mt:4 }}>
   
     
    <Typography sx={{ fontWeight: 'bold', fontSize: 16 }}>
      {resumeDetails.name}
    </Typography>

    <Typography sx={{ fontSize: 10 }}>Phone: {resumeDetails.contactNumber}</Typography>
    <Typography sx={{ fontSize: 10 }}>Email: {resumeDetails.email}</Typography>
    <Typography sx={{ fontSize: 10 }}>
      Linkedin: {resumeDetails.linkedIn}
    </Typography>
    <Typography sx={{ fontSize: 10 }}>
      Github: {resumeDetails.github}
    </Typography>
    <Typography sx={{ fontSize: 10, mb: 1 }}>
      Location:{resumeDetails.location}
    </Typography>

    <Divider />

    <Typography sx={{ fontWeight: 'bold', mt: 1 }}>
      Professional Summary
    </Typography>
    <Typography sx={{ fontSize: 10, mb: 1 }}>
     {resumeDetails.summary}
    </Typography>

    <Divider />

    <Typography sx={{ fontWeight: 'bold', mt: 1 }}>
      Technical Skills
    </Typography>
   
      {
      resumeDetails?.skills?.map(item=>(
   <Button>
    {item}
   </Button>
    ))}
    <Divider />

    <Typography sx={{ fontWeight: 'bold', mt: 1 }}>
      Education
    </Typography>
    <Typography sx={{ fontSize: 10 }}>
      Bachelor's Degree in B Tech in Computer Science
    </Typography>
    <Typography sx={{ fontSize: 10 }}>
      University/College Name : SRM Institute of Science and Technology
    </Typography>
    <Typography sx={{ fontSize: 10 }}>
      Year of Graduation : 2021
    </Typography>
 
  </Paper>
    
    </div>
  )
}
