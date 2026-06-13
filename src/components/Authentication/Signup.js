import { Button, Field, Input, InputGroup, VStack,  } from '@chakra-ui/react'
import React, { useState } from 'react'
import { toaster } from "../ui/toaster"
import axios from 'axios';
import { useHistory } from 'react-router-dom'

const Signup = () => {
     const [show, setShow] = useState(false);
    const [name, setName] = useState();
    const [email, setEmail] = useState();
    const [confirmpassword, setConfirmpassword] = useState();
    const [password, setPassword] = useState();
    const [pic, setPic] = useState();
    const handleClick = () => setShow(!show);
    const [loading, setLoading] = useState(false);
    const history = useHistory();
  

    const postDetails = (pics) => {
      setLoading(true);
      if(pics === undefined) {
          toaster.create({
          title: "Select an image",
          type: "warning",
          duration: 5000,
            })
          return;
      }

      if (pics.type === "image/jpeg" || pics.type === "image/png"){
        const data = new FormData();
        data.append("file", pics);
        data.append("upload_preset", "Chat-app");
        data.append("cloud_name", "dmgsckuym");
        fetch("https://api.cloudinary.com/v1_1/dmgsckuym/image/upload", {
          method: 'post', body: data,

        }). then((res) => res.json()).then(data => {
          setPic(data.url.toString());
          console.log(data.url.toString());
          setLoading(false);
        })
        .catch((err) => {
          console.log(err);
          setLoading(false);
        });
      } else {
        toaster.create({
        title: "Select an image",
        type: "warning",
        duration: 5000,
          });
        setLoading(false);
        return;
      }
    };

    const submitHandler = async() => {
        setLoading(true);
        if (!name || !email  || !password || !confirmpassword){
          toaster.create({
        title: "Fill all the fields",
        type: "warning",
        duration: 5000,
          });
          setLoading(false);
          return;
        }
        if (password !== confirmpassword){
           toaster.create({
        title: "Passwords do not match",
        type: "warning",
        duration: 5000,
          });
          return;
        }
      try {
        const config = {
          headers: {
            "Content-type": "application/json",
          },
        };
        const { data } = await axios.post("/api/user",
          { name, email, password },
          config);
             toaster.create({
        title: "Registration success",
        type: "success",
        duration: 5000,
          });
            localStorage.setItem('userInfo', JSON.stringify(data));
            setLoading(false);
            history.push("/chats");
        } catch (error) {
          toaster.create({
        title: "Error occured!",
        description: error.response.data.message,
        type: "warning",
        duration: 5000,
          });
          setLoading(false);
        }
    };


  return (
    <VStack spacing = '5px' color="black">
        <Field.Root id="first-name" isRequired>
            <Field.Label>
                Name
            </Field.Label>
            <Input placeholder = "Enter your name" onChange={(e) => setName(e.target.value) } />
           </Field.Root>

           <Field.Root id="email" isRequired> 
            <Field.Label> Email </Field.Label>
            <Input placeholder = "Enter your email" onChange={(e) => setEmail(e.target.value) } />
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
    onChange={(e) => setPassword(e.target.value)}
  />
              </InputGroup>
           </Field.Root>

           <Field.Root id="password" isRequired>
              <Field.Label> Confirm Password </Field.Label>
              <InputGroup size="md"
                endElement={
    <Button h="1.75rem" size="sm" onClick={handleClick}>
      {show ? "Hide" : "Show"}
    </Button>
  }>
  <Input
    type={show ? "text" : "password"}
    placeholder="Confirm password"
    onChange={(e) => setConfirmpassword(e.target.value)}
  />
              </InputGroup>
           </Field.Root>

           <Field.Root id="pic">
            <Field.Label> Upload your picture</Field.Label>
            <Input type = "file" p={1.5} accept="image/*" onChange={(e) => postDetails(e.target.files[0])}/> 
           </Field.Root>
       
       <Button colorScheme="blue" width="100%" style={{marginTop:15}} onClick={submitHandler} isLoading={loading}> Sign Up </Button>

    </VStack>
  )
}

export default Signup
