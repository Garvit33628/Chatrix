
import { Badge, Box, Button, Drawer, Input, Spinner, Text, useDisclosure} from '@chakra-ui/react';
import React, { useState } from 'react'
import { Tooltip } from '../ui/tooltip';
import { CiBellOn } from "react-icons/ci";
import { HiChevronDown } from 'react-icons/hi';
import { Avatar } from '../ui/avatar';
import { ChatState } from '../../Context/ChatProvider';
import { MenuContent, MenuItem, MenuRoot, MenuTrigger } from '../ui/menu';
import ProfileModal from './ProfileModal';
import { useHistory } from 'react-router-dom';
import { toaster } from '../ui/toaster';
import axios from 'axios';
import ChatLoading from '../ChatLoading';
import UserListItem from '../UserAvatar/UserListItem';
import { getSender } from '../../config/ChatLogics';


const SideDrawer = () => {
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingChat, setLoadingChat] = useState(false); 
  const { user, setSelectedChat, chats, setChats, notification, setNotification } = ChatState ();
  const history = useHistory();
  const {open, onOpen, onClose} = useDisclosure();
console.log("open:", open);
  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    history.push('/');
  };

  const handleSearch = async () => {
    if(!search){
      toaster.create({
        title: "please enter something in search",
        status: "warning",
        duration:5000,
        isClosable: true,
        position:"top-left",
      });
      return;
    }
    try {
      setLoading(true)
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      }

      const {data} = await axios.get(`/api/user?search=${search}`, config);

      setLoading(false);
      setSearchResult(data);
    } 
    catch (error) {
      toaster.create({
        title:"Error occured",
        description:"failed to load the search results",
        status:"error",
        duration: 5000,
        isClosable: true,
        position: "bottom-left",
      });
    }
  };

  const accessChat = async (userId) => {
    try {
      setLoadingChat(true);

      const config = {
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
      };

      const {data} = await axios.post('/api/chat', {userId}, config)
      setChats([data, ...chats]);

      if (!chats.find((c) => c._id === data._id))

      setSelectedChat(data);
      setLoadingChat(false);
      onClose();

    } catch (error) {
        toaster.create({
        title:"Error fetching the chat",
        description:error.message,
        status:"error",
        duration: 5000,
        isClosable: true,
        position: "bottom-left",
      });
    }
  };

  return (
    <Box
    display="flex"
    justifyContent = "space-between"
    alignItems="center"
    bg="white"
    w="100%"
    p="5px 10px 5px 10px"
    borderWidth="5px">
       <Tooltip label="search users to chat" 
       hasArrow placement = 'bottom-end'> 
        
        <Button variant = "plain" 
        onClick={onOpen}
        color="black"
        _hover={{
          bg:"transparent",
          color:"black",
        }}>  
          <i className="fa fa-search" aria-hidden="true" style={{ color: "black" }}></i>
          <Text display={{base:"none", md:"flex"}} px="4">
            Search User
          </Text>
          </Button> 
        </Tooltip>
        <Text fontSize="2xl" fontFamily="Work sans">
         Chatrix
        </Text>
        <Box display="flex" alignItems="center" gap={2}>
        <MenuRoot>
  <MenuTrigger asChild>
    <Button p={1} variant="ghost"
    color="black"
    _hover={{
          bg:"transparent",
          color:"black",
        }}>
          {/* <NotificationBadge 
          count={notification.length}
          effect={Effect.SCALE} /> */}

      <CiBellOn fontSize="2xl" />

       {notification.length > 0 && (
      <Badge
        position="absolute"
        top="-8px"
        right="-10px"
        colorPalette="red"
        borderRadius="full"
        minW="20px"
        h="20px"
        display="flex"
        alignItems="center"
        justifyContent="center"
        fontSize="xs"
      >
        {notification.length}
      </Badge>
    )}
    </Button>
  </MenuTrigger>

  <MenuContent>
    <MenuItem pl={2} value="notifications">
      {!notification.length && "no new messages"}
      {notification.map(notif => (
        <MenuItem key={notif._id} onClick={() => {
          setSelectedChat(notif.chat);
          setNotification(notification.filter((n) => n !== notif));
        }}>
          {notif.chat.isGroupChat? `New Message in ${notif.chat.chatName}`
          :`New Message from ${getSender(user, notif.chat.users)}`}
        </MenuItem>
      ))}
    </MenuItem>
  </MenuContent>
</MenuRoot>
<MenuRoot>
  <MenuTrigger asChild>
    <Button
      variant="ghost"
      bg="transparent"
     _hover={{ bg: "transparent",  }}
      _active={{ bg: "transparent", }}
      rightIcon={<HiChevronDown />}
    >
      <Avatar
        size="sm"
        cursor="pointer"
        name={user.name}
        src={user.pic}
      />
    </Button>
  </MenuTrigger>

  <ProfileModal user={user} >
  <MenuContent>
    <MenuItem value="profile">
      My Profile  
    </MenuItem>

    <MenuItem value="logout" onClick={logoutHandler}>
      Logout
    </MenuItem>
  </MenuContent>
  </ProfileModal>
</MenuRoot>
        </Box>
        {/* <Drawer placement='left' onClose={onClose} isOpen = {isOpen}>
          <DrawerOverlay />
          <DrawerContent>
            <DrawerHeader borderBottomWidth="1px"> Search Users </DrawerHeader>
           <DrawerBody>
            <Box display="flex" pb={2}>
              <Input
              placeholder = "Search by name or email"
              mr={2}
              value={search}
              onChange={(e) => setSearch(e.target.value)}/>
              <Button onClick={handleSearch}> Go </Button>
            </Box>
            {loading ? <ChatLoading />
             : (
              searchResult?.map(user=> {
                <UserListItem 
                key={user._id}
                user={user}
                handleFunction = {() => accessChat(user._id)}
                />

              })
             )}
          </DrawerBody>
          </DrawerContent>
         
        </Drawer> */}

      <Drawer.Root
      placement="start"
  open={open}
  onOpenChange={(e) => {
    if (e.open) {
      onOpen();
    } else {
      onClose();
    }
  }}
>
  <Drawer.Backdrop />

  <Drawer.Positioner>
    <Drawer.Content>
      <Drawer.Header>
        Search Users
      </Drawer.Header>

      <Drawer.Body>
        <Box display="flex" pb={2}>
          <Input
            placeholder="Search by name or email"
            mr={2}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <Button onClick={handleSearch}>
            Go
          </Button>
        </Box>

        {loading ? (
          <ChatLoading />
        ) : (
          searchResult?.map((user) => (
            <UserListItem
              key={user._id}
              user={user}
              handleFunction={() => accessChat(user._id)}
            />
          ))
        )}
        {loadingChat && <Spinner ml="auto" display="flex" />}
      </Drawer.Body>
    </Drawer.Content>
  </Drawer.Positioner>
</Drawer.Root>
    </Box>

    
  )
}

export default SideDrawer
