import prismaDb from "@/lib/pismaDb"


const DashboardPage = async (params) => {
  const store = await prismaDb.store.findFirst({
    where:{
      id: params.storeId,
    }
  })
  return (
    <>
    <h2>Store Name: <span className="font-bold">{store.name}</span></h2>
    <h2>Store Id: <span className="font-bold">{store.id}</span></h2>
    <div>Dashboard Page</div>
    </>
  )
}

export default DashboardPage