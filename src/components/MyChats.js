import axios from 'axios';
import { ChatState } from '../Context/ChatProvider';
import React, { useEffect, useState } from 'react'
import { toaster } from './ui/toaster';
import { Box, Button, Stack, Text } from '@chakra-ui/react';
import { HiPlus } from 'react-icons/hi';
import ChatLoading from './ChatLoading';
import { getSender } from '../config/ChatLogics';
import GroupChatModal from './misc/GroupChatModal';

const MyChats = ({ fetchAgain }) => {
   const [loggedUser, setLoggedUser] = useState( );
   const { user, selectedChat, setSelectedChat, chats, setChats } = ChatState ();
   useEffect(() => {
    const fetchChats = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const {data} = await axios.get("/api/chat", config);
      setChats(data);

    } catch (error) {
      toaster.create({
        title: "Error occured!",
        description: "failed to load chats",
        status: "error",
        duration: 5000,
        isClosable: true,
        position: "bottom-left",
      });
    }
     
    }
      
        setLoggedUser(JSON.parse(localStorage.getItem("userInfo")));
        fetchChats();
      }, [user, setChats, fetchAgain])

  
   return (
    <Box
    display={{ base:selectedChat ? "none" : "flex", md:"flex"}}
    flexDir = "column"
    alignItems="center"
    p={3}
    bg="black"
    w={{ base:"100%", md: "31%"}}
    borderRadius="lg"
    borderWidth="1px">
      <Box 
      pb={3}
      px={3}
      fontSize = {{ base:"28px", md:"30px"}}
      fontFamily = "Work sans"
      display="flex"
      width = "100%"
      justifyContent = "space-between"
      alignItems = "center">
        My Chats
        <GroupChatModal>
        <Button
        display="flex"
        fontSize = {{ base: "17px", md:"10px", lg:"17px"}}
        rightIcon = {<HiPlus />}>  New Group Chat </Button>
        </GroupChatModal>
      </Box>
      <Box
      display = "flex"
      flexDir="column"
      p={3}
      bg="#F8F8F8"
      width="100%"
      height="100%"
      borderRadius="lg"
      overflowY="hidden">
        {chats? (
          <Stack overflowY='scroll'>
          {chats.map((chat) => (
            <Box onClick={() => setSelectedChat(chat)}
            cursor="pointer"
            bg={selectedChat === chat ? "#38B2AC" : "#E8E8E8"}
            color ={selectedChat === chat ? "white" : "black"}
            px={3}
            py={2}
            borderRadius="lg"
            key={chat._id}>
              <Text>
                {!chat.isGroupChat ?
                  getSender(loggedUser, chat.users)
                : chat.chatName}
              </Text>
            </Box>
          ))}
          </Stack>
        ) : (
          <ChatLoading />
        )}
      </Box>
    </Box>
  )
}

export default MyChats
