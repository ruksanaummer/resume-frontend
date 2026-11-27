import React from 'react'

import Typography from '@mui/material/Typography';
import TextField	from '@mui/material/TextField';
import Container from '@mui/material/Container'
import SearchIcon from '@mui/icons-material/Search'
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { Link } from 'react-router-dom';
import { deleteResumeAPI, displayResumeAPI } from '../services/apiServices';
import { useEffect,useState } from 'react';
import Button from '@mui/material/Button';



export default function Saved() {
 
  const [allResume,setAllResume]=useState([])
  
  const getAllResume=async()=>{
   try{
    const response=await displayResumeAPI()
    console.log(response);
    setAllResume(response.data)
   }catch(err){
    console.log(err);
    
   }
  }
const deleteResume=async(id)=>{
  try{
     const response=await deleteResumeAPI(id)
     console.log(response);
     if(response.status==200){
      alert("Delete Successfull")
     }
     getAllResume()
     
  }catch(err){
console.log(err);

  }
}


  useEffect(()=>{
    getAllResume()
  },[])

  return (
     <>
    <div>
     
        <Container>
          <Typography variant='h3' sx={{textAlign:'center', mt:'40px', mb:'10px'}}>
        All Saved Resumes
      </Typography>
       <Typography variant='p' sx={{textAlign:'center'}}>
        All Resumes submitted to the platform in one place, allowing administrators or recruiters to efficient 
      </Typography>
      <br/>
      <TextField placeholder='Enter Job Title' sx={{width:'100%', my:'10px', position:'relative'}} size="small" />
      
      <SearchIcon sx= {{position:'absolute' , right:'200px' , top:'215px'}}/>
      <Typography variants='h5' sx={{textAlign:'center'}}>
        Resume details
      </Typography>

<TableContainer sx={{mb:'100px'}} component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell align="right">Resume</TableCell>
            <TableCell align="right">Job Role</TableCell>
            <TableCell align="right">.....</TableCell>
          
          </TableRow>
        </TableHead>
           <TableBody>
          {
            allResume.length>0?
            allResume.map(item=>(   
            <TableRow key={item.id}
             
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
               
              </TableCell>
              <TableCell align="right"><Link to={`/resume/${item.id}`}>{item.name}</Link></TableCell>

              <TableCell align="right">{item.jobTitle}</TableCell>
            
              <TableCell align="right"><Button onClick={()=>deleteResume(item.id)} sx={{backgroundColor:'red',color:'white'}}>Delete</Button></TableCell>
            </TableRow> 
            )).reverse()
            :'No Data'
          }
        </TableBody>
       
      </Table>
    </TableContainer>


      </Container>
      
    </div>
    </>
  )
}
