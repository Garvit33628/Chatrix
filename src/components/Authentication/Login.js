import { VStack, Field, Input, InputGroup, Button } from '@chakra-ui/react';
import React, { useState } from 'react';
import { toaster } from "../ui/toaster"
import axios from 'axios';
import { useHistory } from 'react-router-dom'

const Login = () => {

       const [show, setShow] = useState(false);
      
       const [email, setEmail] = useState();
       const [password, setPassword] = useState();
       const[loading, setLoading] = useState(false);
       const handleClick = () => setShow(!show);
       const history = useHistory();
   
       const submitHandler =async () => {
          setLoading(true);
          if (!email || !password){
             toaster.create({
                      title: "Fill all the fields",
                      type: "warning",
                      duration: 5000,
                        });
                        setLoading(false);
                        return;
          }
       

       //  console.log(email,password);
     try {
      const config={
          headers:{
            "Content-type":"application/json",
          },
        };
        const {data} = await axios.post(
          "/api/user/login",
          {email,password},
          config
        );

         //console.log(JSON.stringify (data));
           toaster.create({
                      title: "Login success",
                      type: "success",
                      duration: 5000,
                        });
                        localStorage.setItem("userInfo", JSON.stringify(data));
                        setLoading(false);
                        history.push("/chats");

     } catch (error) {
       toaster.create({
                      title: "Error occurred",
                      description: error.response.data.message,
                      type: "warning",
                      duration: 5000,
                        });
                        setLoading(false);
       }
       };
      
      
     return (
       <VStack spacing = '5px' color="black">
          
   
              <Field.Root id="email" isRequired> 
               <Field.Label> Email </Field.Label>
               <Input 
               value={email}
               placeholder = "Enter your email" 
               onChange={(e) => setEmail(e.target.value) } />
                 </Field.Root>
   
                 <Field.Root id="password" isRequired>
                 <Field.Label> Password </Field.Label>
                 <InputGroup
                   endElement={
       <Button h="1.75rem" size="sm" onClick={handleClick}>
         {show ? "Hide" : "Show"}
       </Button>
     }>
     <Input
       type={show ? "text" : "password"}
       placeholder="Enter your password"
       value = {password}
       onChange={(e) => setPassword(e.target.value)}
     />
                 </InputGroup>
              </Field.Root>
   
             
          
   
       </VStack>
     )
}

export default Login
