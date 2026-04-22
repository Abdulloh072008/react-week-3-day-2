import { Box, Button, Center, Image, Flex, Text, Input, Group } from '@chakra-ui/react'
import React from 'react'
import Card from '../shared/Card'
import Cards from '../ChakraComponents/Cards'
import ImgCard from '../ChakraComponents/ImgCard'
import rocet from '../../assets/img/RocketLaunch.png'
import Cards1 from '../shared/Cards1';
import Browse from '../ChakraComponents/Browse'
import eye from '../../assets/img/Eye.png'
import NFTsCard from '../ChakraComponents/NFTsCard'
import artitscard from '../../assets/img/Artist Card.png'
import primary1 from '../../assets/img/a6f43f9350c73503d13e1fe1a0e3277804ef1192.png'
import photo from '../../assets/img/Photo (9).png'
import Logics from './../Logics/Logics';

const Main = () => {
  return (
    <>
      <main>
        <section>
          <Flex maxWidth={1050} m={"auto"} w={"90%"} align={'center'} wrap={{ base: "wrap", md: "nowrap" }} justify={"space-between"} py={10}>
            <Flex direction={'column'} align={'start'} gap={5}>
              <Text fontSize={{ lg: 67, md: 28 }} w={{ lg: "470px", md: "330px" }} lineHeight={"120%"} fontWeight={600}>Discover digital art & Collect NFTs</Text>
              <Text fontSize={{ lg: 22, md: 16 }} w={{ lg: "470px", md: "330px" }} >NFT marketplace UI created with Anima for Figma. Collect, buy and sell art from more than 20k NFT artists.</Text>
              <Box display={{ md: "none" }}>
                <Cards />
              </Box>
              <Button bg={"#A259FF"} w={{ base: "full", md: 224 }} rounded={15} py={25} px={10} >Sign Up</Button>
              <Flex gap={7}>
                <Card text={"240k+"} sale={"Total Sale"} />
                <Card text={"100k+"} sale={"Auctions"} />
                <Card text={"240k+"} sale={"Artists"} />
              </Flex>
            </Flex>
            <Box display={{ base: "none", md: "block" }}>
              <Cards />
            </Box>
          </Flex>
        </section>

        <section>
          <Box maxWidth={1050} m={"auto"} w={"90%"} py={10}>
            <Box>
              <Text fontSize={{ lg: 38, base: 28 }} fontWeight={600}>Trending Collection</Text>
              <Text fontSize={22} mt={3}>Checkout our weekly updated trending collection.</Text>
            </Box>
            <Flex align={"center"} justify={"space-between"} overflow={"auto"} mt={10} gap={5}>
              <ImgCard />
            </Flex>
          </Box>
        </section>

        <section>
          <Box maxW={1050} m={"auto"} w={"90%"} py={10}>
            <Flex align={"end"} justify={"space-between"}>
              <Box>
                <Text fontSize={{ lg: 38, base: 28 }} fontWeight={600}>Top creators</Text>
                <Text fontSize={22} mt={3}>Checkout Top Rated Creators on the NFT Marketplace</Text>
              </Box>
              <Button display={{ md: "flex", base: "none" }} variant={'outline'} color={"#A259FF"} borderColor={"#A259FF"} w={{ base: "full", md: 224 }} rounded={15} py={25} px={10}> <span><Image src={rocet} /></span> View Rankings</Button>
            </Flex>

            <Flex wrap={"wrap"} justify={"space-between"} align={"center"} gap={5} mt={10}>
              <Cards1 />
              <Button display={{ md: "none", base: "flex" }} alignItems={"center"} variant={'outline'} color={"#A259FF"} borderColor={"#A259FF"} w={{ base: "full", md: 224 }} rounded={15} py={25} px={10}> <span><Image src={rocet} /></span> View Rankings</Button>
            </Flex>
          </Box>
        </section>

        <section>
          <Box maxW={1050} m={"auto"} w={"90%"} py={10}>
            <Box>
              <Text fontSize={{ lg: 38, base: 28 }} fontWeight={600}>Browse Categories</Text>
            </Box>

            <Flex wrap={"wrap"} justify={"space-between"} gap={5} mt={10}>
              <Browse />
            </Flex>
          </Box>
        </section>

        <section>
          <Box maxW={1200} m={"auto"} w={"90%"} py={10}>
            <Flex align={"end"} justify={"space-between"}>
              <Box>
                <Text fontSize={{ lg: 38, base: 28 }} fontWeight={600}>Discover More NFTs</Text>
                <Text fontSize={22} mt={3}>Explore new trending NFTs</Text>
              </Box>
              <Button display={{ md: "flex", base: "none" }} variant={'outline'} color={"#A259FF"} borderColor={"#A259FF"} w={{ base: "full", md: 180 }} rounded={15} py={25}> <span><Image src={eye} /></span> See All</Button>
            </Flex>

            <Flex justify={"space-between"} wrap={"wrap"} gap={5} mt={10}>
              <NFTsCard />
              <Button display={{ md: "none", base: "flex" }} variant={'outline'} color={"#A259FF"} borderColor={"#A259FF"} w={{ base: "full", md: 224 }} rounded={15} py={25} px={10}> <span><Image src={eye} /></span> See All</Button>
            </Flex>
          </Box>
        </section>

        <section className='bg-cover bg-center h-160 bg-no-repeat relative' style={{ backgroundImage: `url(${primary1})` }}>
          <Box maxW={1050} m={"auto"} w={"90%"} py={10}>
            <Flex direction={"column"} gap={3} position={"absolute"} bottom={10} align={"start"}>
              <Image src={artitscard} alt="" />
              <Box>
                <Text fontSize={{ lg: 50, base: 38 }}>Magic Mashrooms</Text>
                <Button mt={8} variant={'surface'} w={{ base: "full", md: 180 }} rounded={15} py={25}> <span><Image src={eye} /></span>See NFT</Button>
              </Box>
            </Flex>
          </Box>
        </section>

        <section >
          <Box maxW={1050} m={"auto"} w={"90%"} py={10}>
            <Logics />
          </Box>
        </section>

        <section>
          <Flex align={"center"}direction={{base:"column",md:"row"}} p={{lg:'14',md:5}} rounded={20} justify={"space-between"} bg={{md:"#3B3B3B"}} maxW={1050} m={"auto"} w={"90%"}>
            <Box>
              <Image w={{lg:425,md:300}}  src={photo} alt="" />
            </Box>
            <Flex direction={"column"} gap={5} py={6}>
              <Text fontSize={{lg:38,base:28}}>Join our weekly <br /> digest</Text>
              <Text fontSize={15}>Get exclusive promotions & updates <br /> straight to your inbox.</Text>
              <Group  attached w="full" maxW="sm">
                <Input py={6} w={{lg:300,base:"full"}} bg={'white'} color={"black"} flex="1" placeholder="Enter your email here" />
                <Button py={6} bg={"#A259FF"} w={{ md: 140 }} rounded={8}  >Subscribe</Button>
              </Group>
            </Flex>
          </Flex>
        </section>
      </main>
    </>
  )
}

export default Main
