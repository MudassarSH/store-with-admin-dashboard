"use client"
import { Copy, Server } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "./alert"
import { Badge } from "./badge"
import { Button } from "./button"
import toast from "react-hot-toast"

const textMap = {
    public: "Public",
    admin: "Admin"
}
const variantMath = {
    public: "secondary",
    admin: "destructive"
}

export const ApiAlert = ({title, description, variant="public"})=>{
    const onCopy = (description="")=>{
        navigator.clipboard.writeText(description)
        toast.success("Text copied to clipboard")
    }

    return (
        <Alert>
            <Server className="h-4 w-4"/>
            <AlertTitle className="flex items-center gap-2">
                {title}
                <Badge variant={variantMath[variant]}>
                    {textMap[variant]}
                </Badge>
            </AlertTitle>
            <AlertDescription className="mt-4 flex items-center justify-between">
                <code className="relative rounded bg-muted font-mono py-1 text-sm font-semibold px-2">
                    {description}
                </code>
                <Button onClick={()=>onCopy(description)} variant="secondary" size="sm">
                    <Copy className="h-4 w-4"/>
                </Button>
            </AlertDescription>
        </Alert>
    )
}