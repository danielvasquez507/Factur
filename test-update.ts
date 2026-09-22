import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function run() {
  const company = await prisma.company.findFirst()
  if (!company) { console.log("No company"); return }
  console.log("Before:", company.metadata)
  
  await prisma.company.update({
    where: { id: company.id },
    data: {
      metadata: { transportistas: ["Carlos", "Pedro"] }
    }
  })
  
  const updated = await prisma.company.findUnique({ where: { id: company.id } })
  console.log("After:", updated?.metadata)
}
run()
