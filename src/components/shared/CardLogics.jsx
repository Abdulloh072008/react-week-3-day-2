import { Button, Card, Flex, Heading, Stack } from "@chakra-ui/react"
import { FaExchangeAlt } from "react-icons/fa"


const CardLogics = ({text,onDletete,onEdit}) => {
  return (
      <Card.Root w={{lg:330}} size="sm">
        <Card.Header>
          <Heading size="md">{text}</Heading>
          <Flex gap={3}>
            <Button onClick={onDletete} colorPalette={"red"}>Delete</Button>
            <Button onClick={onEdit} colorPalette={"blue"}>Edit</Button>
          </Flex>
        </Card.Header>
      </Card.Root>
  )
}

export default CardLogics
