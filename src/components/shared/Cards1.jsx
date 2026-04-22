import React from 'react'
import artist from "../../assets/img/Artist Avatar.png"
import artistP from "../../assets/img/Avatar Placeholder.png"
import artistP1 from "../../assets/img/Avatar Placeholder (1).png"
import artistP2 from "../../assets/img/Avatar Placeholder (2).png"
import { Box, Flex, Image, Text } from '@chakra-ui/react'

let cards = [
    {
        img: artist,
        text: "Keepitreal"
    },
    {
        img: artistP,
        text: "DigiLab"
    },
    {
        img: artistP1,
        text: "GravityOne"
    },
    {
        img: artistP2,
        text: "Juanie"
    },
    {
        img: artistP1,
        text: "BlueWhale"
    },
    {
        img: artistP2,
        text: "mr fox"
    },
    {
        img: artist,
        text: "Shroomie"
    },
    {
        img: artistP,
        text: "robotica"
    },
]

const Cards = () => {
    return (
        <>
            {
                cards.map((user,i) => (
                    <Flex key={i} align={"center"} pl={{lg:0 ,base:5}} direction={{ lg: 'column', base: "row" }} gap={5} w={{ lg: 240,base:"full",md:330 }} py={18} rounded={15} justify={{lg:"center"}} textAlign={{lg:"center"}} bg={"#3B3B3B"}>
                        <Box>
                            <Image w={{lg:110 , base:"60px"}} src={user.img} alt="" />
                        </Box>
                        <Box>
                            <Text fontSize={22} fontWeight={600}>{user.text}</Text>
                            <Text fontSize={16} mt={1}><span className='text-[gray]'>Total Sales: </span>
                                34.53 ETH</Text>
                        </Box>
                    </Flex>
                ))
            }
        </>
    )
}

export default Cards
