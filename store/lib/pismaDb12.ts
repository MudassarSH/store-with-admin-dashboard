import { PrismaClient } from "@prisma/client";

declare global {
    var prisma: PrismaClient | undefined
};

const prismaDb = globalThis.prisma || new PrismaClient();
if(process.env.NODE_ENV !== "production") globalThis.prisma = prismaDb;

export default prismaDb;


//4mRfVPCUkWRIpQUijaRj7w
//mkdir -p $env:appdata\postgresql\; Invoke-WebRequest -Uri https://cockroachlabs.cloud/clusters/9b625e2a-4b60-4f3b-b95d-46c22c68dab1/cert -OutFile $env:appdata\postgresql\root.crt
//postgresql://mudassar:4mRfVPCUkWRIpQUijaRj7w@ecommerce-admin-14101.7tt.aws-us-east-1.cockroachlabs.cloud:26257/defaultdb?sslmode=verify-full
