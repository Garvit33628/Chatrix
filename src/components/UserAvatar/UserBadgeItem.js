import { Box } from '@chakra-ui/react'
import React from 'react'
import { LuCross } from 'react-icons/lu'

const UserBadgeItem = ({user, handleFunction}) => {
  return (
   <Box
   px={2}
   py={1}
   borderRadius="lg"
   m={1}
   variant="solid"
   fontSize={12}
   backgroundColor="purple"
   color="white"
   cursor="pointer"
   onClick={handleFunction}>

    {user.name}
    <LuCross p1={1} />
   </Box>
  )
}

export default UserBadgeItem
