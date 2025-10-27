import prismaDb from "@/lib/pismaDb"
import { CategoryForm } from "./components/category-form"
// import { auth } from "@clerk/nextjs/server";

const CategoryIdPage = async ({params}) => {
    // const { userId} = auth()
    const category = await prismaDb.category.findUnique({
        where : {
            id: params.categoryId
        }
    });
    const billboards = await prismaDb.billboard.findMany({
        where:{
            storeId: params.storeId,
        }
    })
  return (
    <div className="flex-col">
        <div className="flex-1 space-y-4 p-8 pt-6">
            <CategoryForm billboards={billboards} initialData={category}/>
        </div>
    </div>
  )
}

export default CategoryIdPage