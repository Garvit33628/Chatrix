import { ChatState } from '../../Context/ChatProvider';
import { Box, Button, Input, Spinner, IconButton, Field } from '@chakra-ui/react'
import React, { useState } from 'react'
import { HiEye } from 'react-icons/hi';
import { toaster } from '../ui/toaster';
import UserBadgeItem from '../UserAvatar/UserBadgeItem';
import axios from 'axios';
import UserListItem from '../UserAvatar/UserListItem';
import {
  DialogRoot,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogFooter,
  DialogCloseTrigger,
} from "../ui/dialog";


console.log({
  UserBadgeItem,
  UserListItem,
});

console.log({
  DialogRoot,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogFooter,
  DialogCloseTrigger,
});

const UpdateGroupChatModal = ({fetchAgain, setFetchAgain, fetchMessages}) => {
  const [open, setOpen] = useState(false);
    const [groupChatName, setgroupChatName] = useState();
    const [searchResult, setSearchResult] = useState();
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [renameLoading, setRenameLoading] = useState(false);

    const {selectedChat, setSelectedChat, user} = ChatState();
    console.log("update modal open:", open);

    const handleAddUser = async (user1) => {
        if (selectedChat.users.find((u) => u._id === user1._id)) {
            toaster.create({
                title: "user already in group",
                type: "error",
                duration: 5000,
                isClosable: true,
                position:"bottom",
            });
            return;
        }
        if (selectedChat.groupAdmin._id !== user._id){
            toaster.create({
                title:"only admins can add someone",
                type:"error",
                duration:5000,
                isClosable:true,
                position:"bottom",
            })
            return;
        }

        try {
            setLoading(true)
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            const {data} = await axios.put("/api/chat/groupadd",{
                chatId: selectedChat._id,
                userId: user1._id,
            }, config)

            setSelectedChat(data);
            setFetchAgain(!fetchAgain);
            setLoading(false);

        } catch (error) {
              toaster.create({
                title: "error occured!",
                description: error.response.data.message,
                type:"error",
                duration:5000,
                isClosable:true,
                position:"bottom",
            })
        }

    };

    const handleRemove = async (user1) => {
        if (selectedChat.groupAdmin._id !== user._id && user1._id !== user._id){
            toaster.create({
                title: "only admins can remove someone",
                type: "error",
                duration: 5000,
                isClosable:true,
                position: "bottom",
            });
            return;
        } 
        try {
            setLoading(true);
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const {data} = await axios.put('/api/chat/groupremove', {
                chatId: selectedChat._id,
                userId: user1._id,
            }, 
        config);

        user1._id === user._id ? setSelectedChat() : setSelectedChat(data);
        fetchMessages();
        setFetchAgain(!fetchAgain);
        setLoading(false);

        } catch (error) {
            toaster.create({
                title: "error occured!",
                type:"error",
                description: error.response.data.message,
                duration: 5000,
                isClosable: true,
                position: "bottom",
            })
            setLoading(false);
        }
    };

    const handleRename = async () => {
        if(!groupChatName) return

        try {
            setRenameLoading(true)
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            const {data} = await axios.put('/api/chat/rename', {
                chatId: selectedChat._id,
                chatName: groupChatName,
            },
        config);
        setSelectedChat(data);
        setFetchAgain(!fetchAgain);
        setRenameLoading(false);
        } catch (error) {
            toaster.create({
                title:"error occured!",
                description:error.response.data.message,
                type:"error",
                duration:5000,
                isClosable:true,
                position:"bottom",
            })
            setRenameLoading(false);
        }
        setgroupChatName("");
    };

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
            console.log(data);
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

  return (
    <>
     <IconButton
  aria-label="edit"
  onClick={() => setOpen(true)}
> <HiEye /> </IconButton>


      {/* <Modal open={open} onClose={onClose} isCentered>
        <Modal overlay />
        <ModalContent>
            <ModalHeader fontSize = "35px"
            fontFamily = "Work sans"
            display="flex"
            justifyContent = "center"> {selectedChat.chatName} </ModalHeader>
            <ModalCloseButton/>
            <ModalBody>
              <Box width="100%" display="flex" flexWrap="wrap" pb={3}>
                {selectedChat.users.map(u => (
                    <UserBadgeItem
                    key={u._id}
                    user={u}
                    handleFunction={() => handleRemove(u)}/>
                ))}

              </Box>
                <FormControl display="flex">
                    <Input 
                    placeholder = "Chat Name"
                    mb={3}
                    value={groupChatName}
                    onChange={(e) => setgroupChatName(e.target.value)}/>
                    <Button
                    variant="solid"
                    colorScheme="teal"
                    ml={1}
                    isLoading={renameLoading}
                    onClick={handleRename}> Update</Button>
                </FormControl>
                <FormControl>
                    <Input
                    placeholder = "add user to group"
                    mb={1}
                    onChange={(e) => handleSearch(e.target.value)} />
                </FormControl>
                {loading ? (
                    <Spinner size="lg" />
                ) : (
                    searchResult?.map((user) => (
                        <UserListItem
                        key={user._id}
                        user={user}
                        handleFunction={() => handleAddUser(user)} />
                    ))
                )}
            </ModalBody>

            <ModalFooter>
                <Button onClick={() => handleRemove(user)} colorScheme="blue" > Leave Group </Button>
            </ModalFooter>
        </ModalContent>
      </Modal> */}

      <DialogRoot open={open} onOpenChange={(e) => setOpen(e.open)}>
  <DialogContent>
    <DialogHeader
      fontSize="35px"
      fontFamily="Work sans"
      display="flex"
      justifyContent="center"
    >
      {selectedChat?.chatName}
    </DialogHeader>

    <DialogCloseTrigger />

    <DialogBody>
      <Box
        width="100%"
        display="flex"
        flexWrap="wrap"
        pb={3}
      >
        {selectedChat?.users?.map((u) => (
          <UserBadgeItem
            key={u._id}
            user={u}
            handleFunction={() => handleRemove(u)}
          />
        ))}
      </Box>

      <Field.Root>
        <Input
          placeholder="Chat Name"
          mb={3}
          value={groupChatName}
          onChange={(e) =>
            setgroupChatName(e.target.value)
          }
        />
      </Field.Root>

      <Box display="flex" gap={2}>
        <Button
          colorPalette="teal"
          loading={renameLoading}
          onClick={handleRename}
        >
          Update
        </Button>
      </Box>

      <Field.Root mt={3}>
        <Input
          placeholder="Add user to group"
          mb={1}
          onChange={(e) =>
            handleSearch(e.target.value)
          }
        />
      </Field.Root>

      {loading ? (
        <Spinner size="lg" />
      ) : (
        searchResult?.map((user) => (
          <UserListItem
            key={user._id}
            user={user}
            handleFunction={() =>
              handleAddUser(user)
            }
          />
        ))
      )}
    </DialogBody>

    <DialogFooter>
      <Button
        colorPalette="red"
        onClick={() => handleRemove(user)}
      >
        Leave Group
      </Button>
    </DialogFooter>
  </DialogContent>
</DialogRoot>
    </>
  )
}

export default UpdateGroupChatModal
