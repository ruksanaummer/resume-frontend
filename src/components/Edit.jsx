import React from 'react'
import {useState} from 'react'
import Modal from '@mui/material/Modal'; 
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import AppBar from '@mui/material/AppBar';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider'
import { useRef } from 'react';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 500,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,

  maxHeight: '80vh',
  overflowY: 'auto',
  overflowX: 'hidden'

};


export default function Edit({resumeDetails,setResumeDetails}) {
  console.log(resumeDetails);


  const skillRef=useRef()


   const [open, setOpen] = React.useState(false);
   const handleOpen = () => setOpen(true);
   const handleClose = () => setOpen(false);


const addSkill = (skill) => {
  console.log(skill);
  if(skill){
    const result= resumeDetails?.skills?.some(item=>item.includes(skill))
    if(result){
        alert("Skills Already exists")
    }else{
      alert("Added")
      setResumeDetails({...resumeDetails,skills:[...(resumeDetails?.skills || []),skill]})
    }
     skillRef.current.value=""
  }else{
     alert("Invalid")
  }
  
}

const removeSkill=(skill)=>{
  setResumeDetails({...resumeDetails,skills:resumeDetails?.skills.filter(item=>item!==skill)})
}
//const skills = ['ADOBE PHOTOSHOP', 'ADOBE ILLUSTRATOR', 'TYPOGRAPHY',
//'BRAND IDENTITY DESIGN','LAYOUT DESIGN','COLOR THEORY','CREATIVE THINKING',
//'VISUAL COMMUNICATION','LOGO DESIGN','IMAGE EDITING'];

 

  return (
    <div>
       

    
     <Button onClick={handleOpen} sx={{color:'black'}}>Edit CV</Button>
      <Modal
  open={open}
  onClose={handleClose}
  aria-labelledby="modal-modal-title"
  aria-describedby="modal-modal-description"
  
>
  
  <Box sx={style}>
      <AppBar position="static" sx={{background:'rgb(102, 63, 63)', color:"white" , height:'48px'}}><Typography id="modal-modal-title" variant="h6" component="h2" sx={{mt:1 ,mx:1}}>
     Edit Resume Details
    </Typography></AppBar>
    <Box id="modal-modal-description" sx={{ mt: 2 }}>
     <Typography variant='h5'>Personal Details</Typography>
               
            <TextField value={resumeDetails.name} onChange={(e)=>setResumeDetails({...resumeDetails,name:e.target.value})}  sx={{width:'700px'}} id="standard-basic" label="Full Name" variant="standard"  />
             
             <TextField value={resumeDetails.location} onChange={(e)=>setResumeDetails({...resumeDetails,location:e.target.value})} sx={{width:'700px'}} id="standard-basic" label="Location" variant="standard" />
           
           <TextField  value={resumeDetails.jobTitle} onChange={(e)=>setResumeDetails({...resumeDetails,jobTitle:e.target.value})} sx={{width:'700px', mb:3}} id="standard-basic" label="Choose Job Title" variant="standard" />
     
     <Typography variant='h5'>Contact Details</Typography> 
               <TextField  value={resumeDetails.email} onChange={(e)=>setResumeDetails({...resumeDetails,email:e.target.value})} sx={{width:'700px'}} id="standard-basic" label="Email" variant="standard"  />
             
             <TextField  value={resumeDetails.contactNumber} onChange={(e)=>setResumeDetails({...resumeDetails,contactNumber:e.target.value})} sx={{width:'700px'}} id="standard-basic" label="Contact Number" variant="standard" />
           
           <TextField  value={resumeDetails.linkedIn} onChange={(e)=>setResumeDetails({...resumeDetails,linkedIn:e.target.value})} sx={{width:'700px'}} id="standard-basic" label="LinkedIn Link" variant="standard" />
            
            <TextField value={resumeDetails.github} onChange={(e)=>setResumeDetails({...resumeDetails,github:e.target.value})}  sx={{width:'700px',mb:3}} id="standard-basic" label="Github Link" variant="standard" />
    </Box>

     <Typography variant='h5'>Education Details</Typography>
                <TextField value={resumeDetails.degree} onChange={(e)=>setResumeDetails({...resumeDetails,degree:e.target.value})} sx={{width:'700px'}} id="standard-basic" label="Bachelor's Degree" variant="standard" />
          
          <TextField value={resumeDetails.college} onChange={(e)=>setResumeDetails({...resumeDetails,college:e.target.value})}  sx={{width:'700px'}} id="standard-basic" label="College/University Name" variant="standard" />
           
           <TextField  value={resumeDetails.year} onChange={(e)=>setResumeDetails({...resumeDetails,year:e.target.value})} sx={{width:'700px', mb:3}} id="standard-basic" label="Year Of Education" variant="standard" />

           <Typography  variant ='h5' sx={{mb:2}}>Skills</Typography>
           
           <Stack direction="row" spacing={2} sx={{alignItems:'center'}} >
      <TextField inputRef={skillRef}      
        label="Add New Skill"
        variant="outlined"
        fullWidth
        size="small"
      />

      <Button  onClick={()=>addSkill(skillRef.current.value)} variant="contained" sx={{color:'white', backgroundColor: 'rgb(106, 75, 75)',}}>
        Add
      </Button>
      
    </Stack>
       <Typography sx={{mb:2,mt:2}}>Added Skills</Typography>
       <Stack direction="row" spacing={2}  useFlexGap sx={{flexWrap: 'wrap',justifyContent: 'space-between',}}>
        {
        resumeDetails?.skills?.map(item=>(<Box sx={{
        backgroundColor:  'rgb(102, 63, 63)',
        color: '#eee0dd',
        px: 3,
        py: 1.5,
        borderRadius: 2
      }}><Button onClick={()=>removeSkill(item)}>{item} X</Button></Box>))
      }
  
</Stack>
<Typography variant='h5' sx={{mt:3}}>Summary</Typography>
<Typography sx={{ color: '#808080' , mt:7 }}>
  Summary
</Typography>
<Typography  variant='body1'>Creative graphic designer with expertise in visual communication, branding, and digital design. Skilled in using modern design tools to create compelling visual content. </Typography>
<Divider sx={{mb:3, mt:1}}/>
<Button
  variant="contained"
  sx={{ 
    backgroundColor: '#A67B5B',
    color: 'white',
    '&:hover': {
      backgroundColor: '#8B6548'
    }
  }}
>
  Update CV
</Button>
  </Box>
</Modal>
    </div>
  )
}
