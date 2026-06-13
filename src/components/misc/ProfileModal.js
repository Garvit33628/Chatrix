
import { useState } from "react";
import {
  Button,
  IconButton,
  Image,
  Text,
  Box,
} from "@chakra-ui/react";

import {
  DialogRoot,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogFooter,
  DialogCloseTrigger,
} from "../ui/dialog";

import { HiEye } from "react-icons/hi";

const ProfileModal = ({ user, children }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
     
      {children ? (
        <Box as="span" cursor="pointer" onClick={() => setOpen(true)}>
          {children}
        </Box>
      ) : (
        <IconButton 
          fontSize="36px"
          color="black"
          onClick={() => setOpen(true)}
          aria-label="Profile"
        >  <HiEye/> </IconButton>
      )}
    

     
      <DialogRoot   
      open={open}
      onOpenChange={(e) => setOpen(e.open)}>
        <DialogContent>
          <DialogHeader display="flex" justifyContent="center">
            {user?.name}
          </DialogHeader>

          <DialogCloseTrigger />

          <DialogBody
            display="flex"
            flexDirection="column"
            alignItems="center"
            gap={4}
          >
            <Image
              borderRadius="full"
              boxSize="150px"
              src={user?.pic || "https://i.pravatar.cc/150"}
              alt={user?.name}
               fallbackSrc="https://i.pravatar.cc/150"
            />

            <Text>
              Email: {user?.email}
            </Text>
          </DialogBody>

          <DialogFooter>
            <Button onClick={() => setOpen(false)} colorScheme="blue">
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </DialogRoot>
    </>
  );
};

export default ProfileModal
