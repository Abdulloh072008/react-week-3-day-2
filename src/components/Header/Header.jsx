import React from 'react'
import hero from "../../assets/img/logo.png"
import { Avatar, Box, Button, Flex, Image, Text } from '@chakra-ui/react'
import Drawerburger from '../ChakraComponents/Drawerburger'

const Header = () => {
    return (
        <>
            <header>
                <Box maxWidth={"1050px"} m={"auto"} w={"90%"} display={"flex"} alignItems={"center"} justifyContent={"space-between"} py={5}>
                    <Box>
                        <Image src={hero} alt="" />
                    </Box>
                    <Box display={{lg:"flex",base:"none"}} alignItems={"center"} gap={16}>
                        <Box display={"flex"} alignItems={"center"} gap={8}>
                            <Text>Marketplace</Text>
                            <Text>Rankings</Text>
                            <Text>Connect a wallet</Text>
                        </Box>
                        <Box>
                            <Button bg={"#A259FF"} rounded={15} py={15} px={10} >Sign Up</Button>
                        </Box>
                    </Box>
                    <Drawerburger />
                </Box>
            </header>
        </>
    )
}

export default Header
