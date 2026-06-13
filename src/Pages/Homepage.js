import { Box, Container, TabsContent, TabsIndicator, TabsList, TabsRoot, TabsTrigger, Text } from '@chakra-ui/react';
import React, { useEffect } from 'react'
import Login from '../components/Authentication/Login';
import Signup from '../components/Authentication/Signup';
import { useHistory } from 'react-router-dom';

const Homepage = () => {
  const history = useHistory();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("userInfo"));

    if (user) history.push("/chats");
  }, [history]);
  
  return (
    <Container maxW='xl' centerContetnt>
      <Box
      d='flex' justifyContent="center" p={3} bg={'white'} w="100%" m="40px 0 15px 0" borderRadius="lg" borderWidth="1px"
      >
        <Text fontSize="4xl" fontFamily="Work sans" color="black" textAlign="center"> Chatrix </Text>

      </Box>
      <Box bg="white" w="100%" p={4} color='black' borderRadius = "lg" borderWidth="1px">
        <TabsRoot
      defaultValue="members"
      variant="plain"
      css={{
        "--tabs-indicator-bg": "colors.blue.subtle",
        "--tabs-indicator-shadow": "shadows.xs",
        "--tabs-trigger-radius": "radii.full",
      }}
    >
         <TabsList mb="1em" w="100%">
        <TabsTrigger w="50%"  justifyContent="center" value="Login" >Login</TabsTrigger>
        <TabsTrigger w="50%"  justifyContent="center" value="Sign Up" >Sign Up</TabsTrigger>
       
        <TabsIndicator />
      </TabsList>
      <TabsContent value="Login"> <Login/> </TabsContent>
      <TabsContent value="Sign Up"> <Signup/> </TabsContent>
     
    </TabsRoot> 
     </Box>
    </Container>
  )
};

export default Homepage;
