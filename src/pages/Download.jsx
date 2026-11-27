
import React from 'react'

import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Divider
} from '@mui/material'
import { displayDownloadAPI } from '../services/apiServices';import {useState,  useEffect } from 'react';
import Modal from '@mui/material/Modal';
import Charts from '../components/Charts'


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};




export default function Download() {
 const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);


const [downloadData,setDownloadData]=useState([])
console.log(downloadData);


  const getAllhistory=async()=>{
    try{
      const response=await displayDownloadAPI()
      console.log(response);
      setDownloadData(response.data)
      
    }catch(error){
      console.log(error);
      
    }
  }
  
  useEffect(()=>{getAllhistory()},[] )



  return (
    <Container sx={{mb:'100px'}}><Box
  sx={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    mt: 3,
    mb: 3
  }}
>
  <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>All downloaded Resume Details</Typography>
      <Button onClick={handleOpen} sx={{
        
      backgroundColor: '#79502f',
      color: 'white',
      textTransform: 'none',
      '&:hover': {
        backgroundColor: '#5e3b22'
      }
    }}>View In Chart</Button>
    <Modal
  open={open}
  onClose={handleClose}
  aria-labelledby="modal-modal-title"
  aria-describedby="modal-modal-description"
>
  <Box sx={style}>
    <Typography id="modal-modal-title" variant="h6" component="h2">
      Text in a modal
    </Typography>
    <Typography id="modal-modal-description" sx={{ mt: 2 }}>
     <Charts/>
    </Typography>
  </Box>
</Modal>
</Box>
 
<Typography sx={{ mt: 3, mb: 5, fontWeight: 'bold' }}>
  Total Downloaded resumes from our site is{' '}
  <Box
    component="span"
    sx={{ color: '#e63950', fontSize: 25, fontWeight: 'bold' }}
  >
    10
  </Box>
</Typography>

<Box sx={{display:'flex', 
        flexWrap:'wrap' , 
        gap:5,
        '&>: not(style)':{ width: 350, height:500,}}}>

  
{
  downloadData.length>0?
  downloadData.map(item=>(
<>
<Paper elevation={4} sx={{   width: '100%',
    height: 450,
    p: 2,
    boxSizing: 'border-box',
    overflowY: 'auto',
    borderRadius: 2 }}>
    <Typography sx={{ fontSize: 12, fontWeight: 'bold', mb: 4 }}
    >Resume 1 {item.name} Review at :  Date:{item?.formattedDate}
</Typography>
    
     <Typography sx={{ fontWeight: 'bold', fontSize: 16 }}>
     {item.name}
    </Typography>

    <Typography sx={{ fontSize: 10 }}>Phone: {item.phone}</Typography>
    <Typography sx={{ fontSize: 10 }}>Email: {item.email}</Typography>
    <Typography sx={{ fontSize: 10 }}>
      Linkedin: {item.linkedIn}
    </Typography>
    <Typography sx={{ fontSize: 10 }}>
      Github: {item.github}
    </Typography>
    <Typography sx={{ fontSize: 10, mb: 1 }}>
      Location: {item.location}
    </Typography>

    <Divider />

    <Typography sx={{ fontWeight: 'bold', mt: 1 }}>
      Professional Summary
    </Typography>
    <Typography sx={{ fontSize: 10, mb: 1 }}>
      {item.summary}
     
    </Typography>

    <Divider />

    <Typography sx={{ fontWeight: 'bold', mt: 1 }}>
      Technical Skills
    </Typography>
    <Typography sx={{ fontSize: 2, lineHeight: 2.2 }}>
      {item.skills.map(item=><Button  size="small" sx={{
        fontSize: 8,}}>{item}</Button>)}
      
    </Typography>

    <Divider />

    <Typography sx={{ fontWeight: 'bold', mt: 1 }}>
      Education
    </Typography>
    <Typography sx={{ fontSize: 10 }}>
    Degree:  {item.degree}
    </Typography>
    <Typography sx={{ fontSize: 10 }}>
      University/College Name : {item.college}
    </Typography>
    <Typography sx={{ fontSize: 10 }}>
      Year of Graduation : {item.year}
    </Typography>
    
 
  </Paper>



</>

  ))
  :"no downloads"
}
</Box>
</Container>

  )
}
