import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { api } from './../../config';
import CardLogics from '../shared/CardLogics';
import { Button, Flex, Dialog, Field, Input, Portal, Stack } from '@chakra-ui/react';
import AddDialog from '../shared/Dialog/AddDialog';
import Editdialog from '../shared/Dialog/Editdialog';

const Logics = () => {

    // Get
    let [category, setCategory] = useState([])

    async function get() {
        try {
            let { data } = await axios.get(api)
            setCategory(data.data)
            console.log(data.data);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        get()
    }, [])

    // Delete
    let [name, setName] = useState("")
    let [open, setOpen] = useState(false)

    async function Deleteuser(id) {
        try {
            await axios.delete(`${api}?id=${id}`)
            get()
        } catch (error) {
            console.error(error);

        }
    }

    // Post

    async function Adduser() {
        try {
            await axios.post(api, { name })
            get()
            setOpen(false)
        } catch (error) {
            console.error(error);

        }
    }

    // Put
    let [nameEdit, setNameEdit] = useState("")
    let [idx, setIdx] = useState(null)
    let [openEdit, setOpenEdit] = useState(false)

    function Edit (user)  {
        setOpenEdit(true),
        setIdx(user.id),
        setNameEdit(user.nameEdit)
    }

    async function Edituser() {
        try {
            await axios.put(api,{
                id:idx,
                name:nameEdit
            });
            get()
            setOpenEdit(false)
            setIdx(null)
            setName("")
        } catch (error) {
            console.error(error);
            
        }
    }

    return (
        <>

            <Button onClick={() => setOpen(true)} colorPalette={"blue"} >Add +</Button>

            <AddDialog open={open} setOpen={setOpen} name={name} setName={setName} Adduser={Adduser} />

            <Flex mt={7} wrap={"wrap"} justify={"space-between"} direction={{ lg: "row", base: "column" }} gap={5}>
                {
                    category.length > 0 ? (category.map((user) => (
                        <CardLogics key={user.id} text={user.name} onDletete={() => Deleteuser(user.id)} onEdit={() => Edit(user)} />
                    ))) : "No data"
                }
            </Flex>

            <Editdialog open={openEdit} setOpen={setOpenEdit} name={nameEdit} setName={setNameEdit} Adduser={Edituser} />
        </>
    )
}

export default Logics
