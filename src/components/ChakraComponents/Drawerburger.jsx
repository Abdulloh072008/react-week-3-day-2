import { Button, CloseButton, Drawer, Image, Portal } from "@chakra-ui/react"
import burger from "../../assets/img/Burger Menu.png"


const Drawerburger = () => {
    return (
        <Drawer.Root>
            <Drawer.Trigger  asChild>
                <Image display={{lg:"none"}} src={burger} />
            </Drawer.Trigger>
            <Portal>
                <Drawer.Backdrop />
                <Drawer.Positioner>
                    <Drawer.Content bg={"#2B2B2B"}>
                        <Drawer.Header>
                            <Drawer.Title>Drawer Title</Drawer.Title>
                        </Drawer.Header>
                        <Drawer.Body>
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                                eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            </p>
                        </Drawer.Body>
                        <Drawer.Footer>
                            <Button variant="outline" color={"#A259FF"}  borderColor={"#A259FF"} >Cancel</Button>
                            <Button colorPalette={"blue"}>Save</Button>
                        </Drawer.Footer>
                        <Drawer.CloseTrigger color={"white"} bg={"transparent"} asChild>
                            <CloseButton size="sm" />
                        </Drawer.CloseTrigger>
                    </Drawer.Content>
                </Drawer.Positioner>
            </Portal>
        </Drawer.Root>
    )
}

export default Drawerburger
