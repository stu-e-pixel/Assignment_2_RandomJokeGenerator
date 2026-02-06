import { Box, Container } from '@mui/material'
import React from 'react'
import type { typedefined } from '../../TypeScript/Interface'

const Uidata:React.FC<typedefined> = ({ joke }) => {
  return (
    <Container
          maxWidth="sm"
          sx={{
            mt: 4,
            p: 3,
            borderRadius: 2,
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            backgroundColor: "#fafafa",
            textAlign: "center",
          }}
        >
          <Box
            sx={{
              fontSize: "16px",
              color: "#666",
            }}
          >
            {joke?.setup}
          </Box>
          <Box
            sx={{
              fontSize: "18px",
              fontWeight: 600,
              mb: 2,
            }}
          >
            {joke?.punchline}
          </Box>
          
        </Container>
  )
}

export default Uidata