import { Box, Text } from '@chakra-ui/react'
import React from 'react'

const Card = ({ text, sale }) => {
    return (
        <>
            <Box>
                <Text fontSize={28}>{text}</Text>
                <Text>{sale}</Text>
            </Box>
        </>
    )
}

export default Card
