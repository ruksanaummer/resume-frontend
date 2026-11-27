import React from 'react'
import Paper from '@mui/material/Paper'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography'
import SimCardDownloadIcon from '@mui/icons-material/SimCardDownload';
import EditSquareIcon from '@mui/icons-material/EditSquare';
import KeyboardDoubleArrowLeftIcon from '@mui/icons-material/KeyboardDoubleArrowLeft';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider'

import { Link } from 'react-router-dom'
import Edit from '../components/Edit';
import { downloadResumeAPI, uploadToCloudinary, viewResumeAPI } from '../services/apiServices';
import { useParams } from 'react-router-dom'
import { useEffect,useState } from 'react';
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'




export default function View() {
  
  
 const [resumeDetails,setResumeDetails]=useState({})
  //const params = useParams()
  //console.log(params); 
  
const {id} = useParams()
console.log(id);



  const getAResume=async(id)=>{
    try{
      const response = await viewResumeAPI(id)
      console.log(response);
       setResumeDetails(response.data)
       console.log(resumeDetails);
       
    
    }catch(err){
      console.log(err);
      
    }
  }
const downloadCv=async()=>{
  try{
  
  if(response.status==201){
    alert("Resume Downloaded...")
  }
  }
  catch(error){
    console.log(error);
    
  }
}
const downloadPDF=async()=>{
 const canvas=await html2canvas(document.getElementById('pdf'),{scale:3})
 console.log(canvas);
 //canvas to imageURL
 const imageURL=canvas.toDataURL("image/png")
 console.log(imageURL);
 // creating pdf formate
    const pdf =new jsPDF("p","mm","a4")

    //define width and height
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth)/canvas.width;

    //add image to pdf
    pdf.addImage(imageURL,'PNG',0,0,pdfWidth,pdfHeight);

    //save the pdf
    pdf.save('resume.pdf')

    const timeZone = new Date()
    console.log(timeZone);

    const formattedDate = `${timeZone.toLocaleDateString()},${timeZone.toLocaleTimeString()}`
    console.log(formattedDate);

    try{
     const response = await uploadToCloudinary(imageURL)
     console.log(response);

     //save to download 
     const result=await downloadResumeAPI({...resumeDetails, 
      //add new id
      id:Date.now(),
       resumeId:resumeDetails.id,
       formattedDate,
       imageURL:response.secure_url
      })
     console.log(result);

    }catch(error){
      console.log(error);
      
    }
    
  }

useEffect(()=>{
  getAResume(id)
},[id])

  return (
    <div>
     
       <Stack direction='row'  spacing={4} sx={{justifyContent:'center', mt:3}} >
          
          <Box sx={{ display:'flex' , alignItems: 'center'  }}>
           <Button onClick={downloadCv} > </Button>
           <Button onClick={downloadPDF} sx={{color:'black'}}><SimCardDownloadIcon></SimCardDownloadIcon>Download PDF</Button>
        </Box>
          
          <Box sx={{ display:'flex' , alignItems: 'center' }}><Button sx={{color:'black'}}><EditSquareIcon></EditSquareIcon><Edit resumeDetails={resumeDetails} setResumeDetails={setResumeDetails}/></Button>
         </Box>

         <Box sx={{ display:'flex', alignItems: 'center'  }}> 
          <Button sx={{color:'black'}}><KeyboardDoubleArrowLeftIcon sx={{ color:'brown'}}></KeyboardDoubleArrowLeftIcon> Home</Button>
        </Box>
        
        </Stack>



       

<Paper id='pdf'
  elevation={3}
  sx={{
    width: '70%',
    mx: 'auto',
    mt: 4,
    mb: 10,
    p: 4,
    backgroundColor: 'white',
    color: 'black'
  }}
>
 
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
