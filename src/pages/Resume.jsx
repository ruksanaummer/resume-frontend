import React from 'react'
import Paper from '@mui/material/Paper'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import DescriptionIcon from '@mui/icons-material/Description'
import SimCardDownloadIcon from '@mui/icons-material/SimCardDownload';
import { Link } from 'react-router-dom'

export default function Resume() {
  return (
    <div>
      <Typography variant='h4' align='center' sx={{mt:'20px' , mb:'20px'}}>
        Create an ATS Friendly Resume in Minutes With AI
      </Typography>
      <Box sx={{display:'flex', 
        flexwrap:'wrap' , 
        gap:10,
        my:15,
        justifyContent: 'center',
        '&>: not(style)':{ width: 450, height:300,},}}>

        <Paper elevation={3} sx={{   textAlign:'center' ,alignItems:'center'}}>
           <DescriptionIcon sx={{fontSize:60, mt: '50px'  }}></DescriptionIcon>
          <Typography sx={{fontWeight:'bold',fontSize:'25px'}}>Add Your Details </Typography>
          <Typography variant='body1'>Our AI will generate Skills & Summary</Typography>
          <Typography  sx={{fontWeight:'bold',fontSize:'20px'}}>Step 1</Typography>
          <h3></h3>
        </Paper>
        <Paper elevation={3}  sx={{   textAlign:'center' ,alignItems:'center'}} >
         <Link to={'resume/:id'}> <SimCardDownloadIcon sx={{fontSize:60, mt: '50px' , color: 'red' }}></SimCardDownloadIcon></Link>
          
          <Typography sx={{fontWeight:'bold',fontSize:'25px'}}>Download Your Resume</Typography>
          <Typography variant='body1'>Download CV as pdf and start applying </Typography>
          <Typography  sx={{fontWeight:'bold',fontSize:'20px'}}>Step 2</Typography>
        </Paper>
      
      </Box>

      <Link to={'/resume-details'}  style={{ textDecoration: 'none' }}>
      <Box sx={{display: 'flex' ,justifyContent: 'center'}}><Button  sx={{
      backgroundColor: 'brown',
      mb:'100px',
      color: 'white',
      '&:hover': {
        backgroundColor: '#5d2e0c'
      }
    }}>Let's Start</Button></Box>
      </Link>
    </div>
  )
}
