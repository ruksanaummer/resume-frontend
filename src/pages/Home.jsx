import React from 'react'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router-dom'


export default function Home() {
  return (
    <>
    <section style={{backgroundImage:"url('/office.png')", width:'100%', height:'1000px', backgroundPosition:'center', backgroundAttachment:'fixed', backgroundSize:'cover', display:'flex', justifyContent:'center', alignItems:'center' }}>

      <Box sx= {{backgroundColor:'rgba(0,0,0,0.37)', color:'white' , padding:'60px', width:'60%', textAlign:'center'}}>
        <Typography variant='h3'>
          Designed To Get Hired.
          <br/>
          Your Skills, Your Story,
          <br/>
          Your  next Job - All In One.
          <br/>
        </Typography>
        <Link to={'/resume'}><Button variant='contained' color='warning'>Make Your Resume With AI</Button></Link>
      </Box>  
    </section>

  

{/* SECTION 2 - ABOUT AI rBUILDER */}

<Box sx={{ width: '100%', py: 6, px: 4 }}>

  <Typography
    variant="h3"
    sx={{
      textAlign: 'center',
      fontWeight: 'bold',
      mb: 5
    }}
  >
    What's AI rBuilder
  </Typography>
<Stack
  direction="row"
  spacing={6}
  sx={{
    alignItems: 'stretch',
    justifyContent: 'center',
    maxWidth: '1200px',
    mx: 'auto'
  }}
>
  
  
 

    {/* LEFT SIDE - CONTENT */}

    <Box sx={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }}>

      <Typography sx={{ mb: 2, textAlign: 'justify' }}>
        An AI rBuilder is a web application that helps users create
        professional resumes quickly and efficiently using artificial
        intelligence. Traditional resume creation can be time-consuming
        and difficult, especially for freshers who may not know the correct
        format or keywords required for modern recruitment systems.
      </Typography>

      <Typography sx={{ mb: 2, textAlign: 'justify' }}>
        The system can suggest job-specific keywords, professional
        summaries, and skill recommendations to make the resume more
        effective and ATS (Applicant Tracking System) friendly.
      </Typography>

      <Typography sx={{ mb: 2, textAlign: 'justify' }}>
        The main goal of the AI rBuilder is to simplify the resume creation
        process and help job seekers build professional, well-structured
        resumes in a few minutes. Users can edit content, preview their
        resume, and download it in formats such as PDF.
      </Typography>

      <Typography sx={{ textAlign: 'justify' }}>
        This type of system is especially useful for students & fresh
        graduates, who want to create high-quality resumes that increase
        their chances of getting shortlisted for job interviews.
      </Typography>

    </Box>

    {/* RIGHT SIDE - IMAGE */}

    <Box sx={{ flex: 1 }}>
      <Box
        component="img"
        src="https://img.freepik.com/premium-photo/candidate-handing-resume-cv-table-interviewer-entity_31965-144258.jpg?w=2000"
        sx={{
          width: '100%',
          height: '600px',
          objectFit: 'cover'
        }}
      />
    </Box>

  </Stack>
</Box>


{/* TESTIMONY BANNER IMAGE */}

<Box
  component="img"
  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902"
  alt="Team working together"
  sx={{
    width: '100%',
    height: '390px',
    objectFit: 'cover',
    display: 'block'
  }}
/>




<Box sx={{ width: '100%', py: 5, px: 4, mb:'100px', }}>

  <Typography
    variant="h3"
    sx={{
      textAlign: 'center',
      fontWeight: 'bold',
      mb: 6
    }}
  >
    Testimony
  </Typography>

  <Stack
    direction="row"
    spacing={6}
    sx={{
      
      alignItems:'center',
      justifyContent:'center',
      maxWidth: '1250px',
      mx: 'auto',
      px: 2
    }}
  >

    {/* LEFT SIDE - CONTENT */}

    <Box sx={{ flex: 1 }}>

      <Typography
        variant="h6"
        sx={{ fontWeight: 'bold', mb: 1 }}
      >
        Trusted by professionals worldwide.
      </Typography>

      <Typography sx={{ mb: 2, textAlign: 'justify' }}>
        At rBuilder, we don't just help you create résumés —
        we help you land the job. Whether you're a seasoned
        professional or just starting out, our tools are designed
        to get results.
      </Typography>

      <Typography sx={{ mb: 2, textAlign: 'justify' }}>
        In fact, users who used rBuilder reported getting hired
        an average of 48 days faster.
      </Typography>

      <Typography sx={{ textAlign: 'justify' }}>
        Join thousands of job-seekers who’ve fast-tracked their
        careers with a résumé that truly stands out.
      </Typography>

    </Box>

    {/* RIGHT SIDE - TESTIMONY IMAGES */}

    <Box sx={{
      flex: 1,
     
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 2
    }}>

      {[
        'https://randomuser.me/api/portraits/women/44.jpg',
        'https://randomuser.me/api/portraits/women/68.jpg',
        'https://randomuser.me/api/portraits/men/32.jpg',
        'https://randomuser.me/api/portraits/men/75.jpg',
        'https://randomuser.me/api/portraits/men/41.jpg',
        'https://randomuser.me/api/portraits/women/65.jpg',
        'https://randomuser.me/api/portraits/women/45.jpg',
        'https://randomuser.me/api/portraits/women/79.jpg',
        'https://randomuser.me/api/portraits/men/11.jpg',
        'https://randomuser.me/api/portraits/men/22.jpg',
        'https://randomuser.me/api/portraits/men/46.jpg',
        'https://randomuser.me/api/portraits/men/52.jpg'
      ].map((image, index) => (
        <Box
          key={index}
          component="img"
          src={image}
          alt="Testimony"
          sx={{
            
            width: '100%',
            height: '112px',
            objectFit: 'cover'
          }}
        />
      ))}

    </Box>

  </Stack>
</Box>









   </>
  );
}