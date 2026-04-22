import React from 'react'
import { Button, Flex, Dialog, Field, Input, Portal, Stack } from '@chakra-ui/react';
import { useRef } from "react"


const Editdialog = (props) => {
    let { open, setOpen, name, setName, Adduser } = props
    const ref = useRef(null)
    return (
        <Dialog.Root open={open} onOpenChange={(e) => setOpen(e.open)} initialFocusEl={() => ref.current}>
            <Portal>
                <Dialog.Backdrop />
                <Dialog.Positioner>
                    <Dialog.Content bg={"#2B2B2B"}>
                        <Dialog.Header>
                            <Dialog.Title>Edit user</Dialog.Title>
                        </Dialog.Header>
                        <Dialog.Body pb="4">
                            <Stack gap="4">
                                <Field.Root>
                                    <Field.Label>First Name</Field.Label>
                                    <Input value={name} onChange={({ target }) => setName(target.value)} placeholder="First Name" />
                                </Field.Root>
                            </Stack>
                        </Dialog.Body>
                        <Dialog.Footer>
                            <Dialog.ActionTrigger asChild>
                                <Button colorPalette={"red"} variant="outline">Cancel</Button>
                            </Dialog.ActionTrigger>
                            <Button colorPalette={"green"} onClick={Adduser}>Save</Button>
                        </Dialog.Footer>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    )
}

export default Editdialog
