import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function fixDates() {
  const contracts = await prisma.contract.findMany()
  for (const c of contracts) {
    if (c.startDate && c.startDate.getUTCHours() === 0) {
      await prisma.contract.update({
        where: { id: c.id },
        data: { startDate: new Date(c.startDate.getTime() + 12 * 60 * 60 * 1000) }
      })
    }
    if (c.endDate && c.endDate.getUTCHours() === 0) {
      await prisma.contract.update({
        where: { id: c.id },
        data: { endDate: new Date(c.endDate.getTime() + 12 * 60 * 60 * 1000) }
      })
    }
  }

  const invoices = await prisma.invoice.findMany()
  for (const i of invoices) {
    if (i.issueDate && i.issueDate.getUTCHours() === 0) {
      await prisma.invoice.update({
        where: { id: i.id },
        data: { issueDate: new Date(i.issueDate.getTime() + 12 * 60 * 60 * 1000) }
      })
    }
    if (i.dueDate && i.dueDate.getUTCHours() === 0) {
      await prisma.invoice.update({
        where: { id: i.id },
        data: { dueDate: new Date(i.dueDate.getTime() + 12 * 60 * 60 * 1000) }
      })
    }
  }
  console.log("Fechas arregladas")
}
fixDates()
