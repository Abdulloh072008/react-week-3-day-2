import { Button, Card, Image, Text } from "@chakra-ui/react"
import icon from "../../assets/img/Category Icon.png"
import icon1 from "../../assets/img/Category Icon (1).png"
import icon2 from "../../assets/img/Category Icon (2).png"
import icon3 from "../../assets/img/Category Icon (3).png"
import icon4 from "../../assets/img/Category Icon (4).png"
import icon5 from "../../assets/img/Category Icon (5).png"
import icon6 from "../../assets/img/Category Icon (6).png"
import icon7 from "../../assets/img/Category Icon (7).png"

let browse = [
    {
        img: icon,
        Categories: "Art"
    },
    {
        img: icon1,
        Categories: "Collectibles"
    },
    {
        img: icon2,
        Categories: "Music"
    },
    {
        img: icon3,
        Categories: "Photography"
    },
    {
        img: icon4,
        Categories: "Video"
    },
    {
        img: icon5,
        Categories: "Utility"
    },
    {
        img: icon6,
        Categories: "Sport"
    },
    {
        img: icon7,
        Categories: "Virtual Worlds"
    },
]

const Browse = () => {
    return (
        <>
            {
                browse.map((user,i) => (
                    <Card.Root key={i} bg={"#3B3B3B"} border={"none"} rounded={15} w={{lg:240,md:150,base:160}} overflow="hidden">
                        <Image
                        src={user.img}
                            alt="Green double couch with wooden legs"
                        />
                        <Card.Body gap="2">
                            <Card.Description fontSize={22} fontWeight={600} color={"white"}>
                                {user.Categories}
                            </Card.Description>
                        </Card.Body>
                    </Card.Root>
                ))
            }
        </>
    )
}

export default Browse
