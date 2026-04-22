import { Box, Button, Card, Center, Flex, Image, Text } from "@chakra-ui/react"
import image from "../../assets/img/Image Placeholder.png"
import avatar from "../../assets/img/Avatar (2).png"


const Cards = () => {
    return (
        <Card.Root bg={"#3B3B3B"} border={"none"} rounded={15} maxW="sm" overflow="hidden">
            <Image
                src={image}
                alt="Green double couch with wooden legs"
            />
            <Card.Body gap="2">
                <Card.Description fontSize={22} color={"white"}>
                    Space Walking
                </Card.Description>
                <Flex align={"end"} gap={3} color={"white"}>
                    <Image src={avatar} />
                    <Text textStyle={"16"} fontWeight="medium" letterSpacing="tight" mt="2">
                        Animakid
                    </Text>
                </Flex>
            </Card.Body>
        </Card.Root>
    )
}

export default Cards