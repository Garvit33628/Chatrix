import { Box, Button, Input, useDisclosure, Field} from '@chakra-ui/react'
import React, { useState } from 'react'
import {
  DialogRoot,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogFooter,
  DialogCloseTrigger,
} from "../ui/dialog";
import { toaster } from '../ui/toaster';
import { ChatState } from '../../Context/ChatProvider';
import axios from 'axios';
import UserListItem from '../UserAvatar/UserListItem';
import UserBadgeItem from '../UserAvatar/UserBadgeItem';

const GroupChatModal = ({children}) => {
    const { open, onOpen, onClose} = useDisclosure();
    const [groupChatName, setGroupChatName] = useState();
    const [selectedUsers, setSelectedUsers] = useState([]);
    const [search, setSearch] = useState(" ");
    const [searchResult, setSearchResult] = useState([]);
    const [loading, setLoading] = useState(false);
    console.log(useDisclosure());
    const {user,chats,setChats}= ChatState();
    const handleSearch = async (query) => {
        setSearch(query)
        if(!query){
            return;
        }
        try {
            setLoading(true);
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            const {data} = await axios.get(`/api/user?search=${search}`, config);
           
            setLoading(false);
            setSearchResult(data);
        } catch (error) {
            toaster.create({
                title: "error occured!",
                description: "failed to load search results",
                status: "error",
                duration: 5000,
                isClosable: true,
                position: "bottom-left",
            });
            setLoading(false);
        }
    };
    const handleSubmit = async () => {
        if(!groupChatName || !selectedUsers){
            toaster.create({
                title:"fill all the fields",
                status:"warning",
                duration: 5000,
                isClosable:true,
                position:"top",
            });
            return;
        }
        try {
            const config = {
                headers:{
                    Authorization: `Bearer ${user.token}`,
                },
            };

            const {data} = await axios.post('/api/chat/group', {
                name: groupChatName,
                users:JSON.stringify(selectedUsers.map((u) => u._id)),
            }, config)

            setChats([data, ...chats]);
            onClose();
            toaster.create({
                title:"new group chat created",
                status:"success",
                duration:5000,
                isClosable: true,
                position:"bottom",
            })
        } catch (error) {
            toaster.create({
                title:"failed to create chat",
                description: error.response.data,
                status:"error",
                duration: 5000,
                isClosable: true,
                position:"bottom",
            });
        }
    };
     const handleDelete = (delUser) => {
        setSelectedUsers(selectedUsers.filter((user) => user._id !== delUser._id))
     };
     const handleGroup= (userToAdd) => {
        if(selectedUsers.includes(userToAdd)){
            toaster.create({
                title: "user already added",
                status: "warning",
                duration: 5000,
                isClosable: true,
                position: "top",
            });
            return;
        }

        setSelectedUsers([...selectedUsers, userToAdd])
     };


  return (
    <>
      <span onClick={() => {
        console.log("open clicked");
        
        onOpen()}}> {children} </span>
    
      <DialogRoot
  open={open}
  onOpenChange={(e) => {
    if (!e.open) onClose();
  }}
>
              <DialogContent>
                <DialogHeader fontSize="35px"
                display="flex"
                fontFamily="Work sans"
                justifyContent="center">
                 Create Group Chat
                </DialogHeader>
      
                <DialogCloseTrigger />
      
                <DialogBody 
                display="flex"
                flexDir="column"
                alignItems="center">
                    <Field.Root>
  <Field.Label>Chat Name</Field.Label>
  <Input
    placeholder="Enter chat name"
    onChange={(e) => setGroupChatName(e.target.value)}
  />
</Field.Root>

<Field.Root mt={3}>
  <Field.Label>Add Users</Field.Label>
  <Input
    placeholder="Search users by name"
    onChange={(e) => handleSearch(e.target.value)}
  />
</Field.Root>
                <Box width="100%"
                display="flex"
                flexWrap="wrap">
                   {selectedUsers.map(u => (
                       <UserBadgeItem key={u._id}
                       user={u}
                       handleFunction={() => handleDelete(u)} />
                   ))}
                   {loading ? <div> loading </div> : (
                    searchResult?.slice(0,4).map(user => (
                        <UserListItem key={user._id}
                        user = {user} 
                        handleFunction={()=>handleGroup(user)}/>
                    ))
                   )}
                   </Box>
                </DialogBody>
      
                <DialogFooter>
                  <Button colorScheme="blue" onClick={handleSubmit}>
                    Create Chat
                  </Button>
                </DialogFooter>
              </DialogContent>
            </DialogRoot>
    </>
  )
}

export default GroupChatModal
