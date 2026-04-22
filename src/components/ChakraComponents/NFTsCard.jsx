import { Box, Button, Card, Flex, Image, Text } from "@chakra-ui/react"
import image from "../../assets/img/Image Placeholder (1).png"
import image2 from "../../assets/img/Image Placeholder (2).png"
import image3 from "../../assets/img/Image Placeholder (3).png"
import avatara from "../../assets/img/Avatar (4).png"
import avatara2 from "../../assets/img/Avatar (2).png"
import avatara3 from "../../assets/img/Avatar (3).png"

let nfts = [
    {
        img: image,
        name: "Distant Galaxy",
        avatar: avatara
    },
    {
        img: image2,
        name: "Life On Edena",
        avatar: avatara2
    },
    {
        img: image3,
        name: "AstroFiction",
        avatar: avatara3
    },
]

const NFTsCard = () => {
    return (
        <>
            {
                nfts.map((user,i) => (
                    <Card.Root key={i} color={"white"} border={"none"} rounded={18} bg={"#3B3B3B"} w={{lg:380,md:330}} overflow="hidden">
                        <Image
                            src={user.img}
                            alt="Green double couch with wooden legs"
                        />
                        <Card.Body py={2} gap="2">
                            <Card.Title fontSize={22} fontWeight={600}>Distant Galaxy</Card.Title>
                            <Card.Description>
                                <Flex align={"center"} gap={2}>
                                    <Image src={user.avatar} />
                                    <Text fontSize={16} color={"white"} letterSpacing="tight">MoonDancer</Text>
                                </Flex>
                            </Card.Description>
                        </Card.Body>
                        <Card.Footer  mt={-1} gap="2">
                            <Box>
                                <Text lineHeight={"100%"} fontSize={12} color={"gray"} letterSpacing="tight" mt="2">Price</Text>
                                <Text lineHeight={"100%"} fontSize={16} letterSpacing="tight" mt="2">1.63 ETH</Text>
                            </Box>
                            <Box w={180} textAlign={"end"}>
                                <Text lineHeight={"100%"} fontSize={12} color={"gray"} letterSpacing="tight" mt="2">Highest Bid</Text>
                                <Text lineHeight={"100%"} fontSize={16} letterSpacing="tight" mt="2">0.33 wETH</Text>
                            </Box>
                        </Card.Footer>
                    </Card.Root>
                ))
            }
        </>
    )
}

export default NFTsCard
