import { Button, Card, Flex, Image, Text } from "@chakra-ui/react"
import primary from "../../assets/img/Primary Photo Placeholder.png"
import frame22 from "../../assets/img/Frame 228.png"
import avatar3 from "../../assets/img/Avatar (3).png"

let card = [
  {
    img: primary,
    name: "DSGN Animals",
    text: "MrFox",
  },
  {
    img: primary,
    name: "DSGN Animals",
    text: "MrFox",
  },
  {
    img: primary,
    name: "DSGN Animals",
    text: "MrFox",
  },
]


const ImgCard = () => {
  return (
    <>
      {
        card.map((user,i) => (
          <Card.Root key={i} color={"white"} bg={"transparent"} border={"none"} minW={{base:330}} overflow="hidden" >
        <Image
          src={user.img}
          alt="Green double couch with wooden legs"
        />
        <Card.Body gap="3" px={0} py={4}>
          <Image w={"full"} src={frame22} />
          <Card.Description color={"white"} textStyle={22} fontWeight={600}>
            {user.name}
          </Card.Description>
          <Flex align={"center"} gap={2}>
            <Image src={avatar3} />
            <Text textStyle={16} fontWeight="medium" letterSpacing="tight">
              {user.text}
            </Text>
          </Flex>
        </Card.Body>
      </Card.Root>
        ))
      }
    </>

  )
}

export default ImgCard