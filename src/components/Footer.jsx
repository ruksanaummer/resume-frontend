import React from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography'

export default function Footer() {
  return (
    <div>
      {/* SECTION 4 - FOOTER */}


<Box sx={{
  width: '100%',
  backgroundColor: 'black',
  color: 'white',
  py: 6,
  px: 4
}}>
<Stack
  direction="row"
 
  sx={{
     justifyContent:'space-between',
  alignItems:'flex-start',
    width: '100%',
    px: 1
  }}
>
  
    {/* LEFT SIDE - ABOUT */}

    <Box sx={{ width: '550px' }}>

      <Typography
        variant="h5"
        sx={{ fontWeight: 'bold', mb: 2 }}
      >
        AI rBuilder
      </Typography>

      <Typography sx={{
        fontWeight: 'bold',
        textAlign: 'justify',
        lineHeight: 1.5
      }}>
        An AI rBuilder suggest job-specific keywords, professional
        summaries, and skill recommendations to make the resume
        more effective and ATS (Applicant Tracking System)
        friendly. The main goal of the AI Powered Resume Builder
        is to simplify the resume creation process and help job
        seekers build professional, well-structured resumes in a
        few minutes.
      </Typography>

    </Box>

    
   {/* RIGHT SIDE - CONTACT */}

<Box sx={{
  width: '350px',
  ml: 'auto'
}}>

  <Typography
    variant="h5"
    sx={{ fontWeight: 'bold', mb: 2 }}
  >
    Contact Us
  </Typography>

  <Typography sx={{ mb: 2 }}>
    ✉ resumebuilder@gmail.com
  </Typography>

  <Typography sx={{ mb: 2 }}>
    ☎ 9087654321
  </Typography>

  <Typography
    variant="h6"
    sx={{ fontWeight: 'bold', mb: 2 }}
  >
    Connect With Us
  </Typography>

  <Stack direction="row" spacing={2}>
    <Typography sx={{ fontSize: '22px' }}>◎</Typography>
    <Typography sx={{ fontSize: '22px' }}>f</Typography>
    <Typography sx={{ fontSize: '22px' }}>◉</Typography>
  </Stack>

</Box>

  </Stack>

</Box>







    </div>
  )
}
