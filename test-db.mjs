import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function test() {
  const c = await prisma.company.findFirst({ where: { name: 'Transporte Eliam' } })
  console.log(JSON.stringify(c.metadata, null, 2))
}
test()
