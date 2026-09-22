import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function test() {
  const c = await prisma.contract.findMany({ select: { id: true, title: true, startDate: true } })
  console.log(c)
}
test()
